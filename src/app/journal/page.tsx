import Link from "next/link";
import { Compass, NotebookPen } from "lucide-react";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { JournalManager } from "@/components/journal-manager";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function JournalPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fjournal");
  return (
    <div className="app-shell" id="journal-page">
      <DesktopNavigation />
      <main className="main-content">
        <header className="topbar">
          <Link className="mobile-brand" href="/" aria-label="TIZOOMA home">
            <span className="brand-mark" aria-hidden="true">
              <Compass size={18} />
            </span>
            <span>TIZOOMA</span>
          </Link>
          <div className="topbar-actions">
            <ThemeToggle />
          </div>
        </header>

        <div className="direction-page goals-page">
          <header className="direction-page-header">
            <p className="eyebrow page-eyebrow">
              <NotebookPen size={14} aria-hidden="true" />
              Journal
            </p>
            <h1>What&apos;s been on your mind lately?</h1>
            <p>
              Capture an experience, identify what matters and return to it when
              reflection is useful.
            </p>
          </header>
          <JournalManager />
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
