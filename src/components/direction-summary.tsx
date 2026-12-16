"use client";

import { Compass } from "lucide-react";
import { useEffect, useState } from "react";
import { loadPersonalDirectionRemote } from "@/lib/supabase/persistence";

export function DirectionSummary() {
  const [vision, setVision] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void loadPersonalDirectionRemote().then((result) => {
      if (!active) return;
      if (result.ok) setVision(result.data?.vision ?? "");
      else setError(result.message);
      setLoading(false);
    }).catch(() => {
      if (active) {
        setError("Your direction could not be loaded.");
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  if (error) return <p className="form-feedback form-feedback-error" role="alert">{error}</p>;
  if (loading) return <p className="content-loading" role="status">Loading your direction…</p>;
  if (!vision) {
    return (
      <div className="direction-empty">
        <Compass aria-hidden="true" size={18} />
        <p>Your vision and guiding principles will appear here when you add them.</p>
      </div>
    );
  }

  return (
    <div className="direction-summary">
      <Compass aria-hidden="true" size={18} />
      <p>{vision}</p>
    </div>
  );
}
