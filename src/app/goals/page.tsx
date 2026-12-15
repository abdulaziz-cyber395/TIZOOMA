import { Compass, Target } from "lucide-react";
import Link from "next/link";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { GoalsManager } from "@/components/goals-manager";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function GoalsPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fgoals");
  return (
    <div className="app-shell" id="goals-page">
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
              <Target size={14} aria-hidden="true" />
              Goals
            </p>
            <h1>What are you working toward?</h1>
            <p>
              Record the outcome, why it matters and one practical action that can move
              it forward.
            </p>
          </header>
          <GoalsManager />
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
