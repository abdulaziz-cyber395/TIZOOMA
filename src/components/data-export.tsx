"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const exportTables = [
  "personal_direction",
  "goals",
  "goal_milestones",
  "challenges",
  "journal_entries",
  "weekly_reflections",
  "development_areas",
  "development_practice_sessions",
  "habits",
  "habit_pause_periods",
  "habit_sessions",
  "conversations",
  "companion_messages",
] as const;

export function DataExport() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function exportData() {
    setBusy(true);
    setMessage("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) {
        setMessage("Sign in again before exporting your data.");
        return;
      }

      const records = await Promise.all(exportTables.map(async (table) => {
        const { data, error } = await supabase.from(table).select("*").eq("owner_id", user.id);
        if (error) throw error;
        return [table, data ?? []] as const;
      }));
      const payload = {
        product: "TIZOOMA",
        exportedAt: new Date().toISOString(),
        data: Object.fromEntries(records),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `tizooma-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      setMessage("Your private data export is ready.");
    } catch {
      setMessage("Your export could not be prepared. Your records have not been changed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Button type="button" variant="secondary" onClick={exportData} disabled={busy}>
        <Download aria-hidden="true" size={16} />
        {busy ? "Preparing export…" : "Download data export"}
      </Button>
      <p className="settings-feedback" role="status" aria-live="polite">{message}</p>
    </div>
  );
}
