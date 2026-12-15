import Link from "next/link";
import { Compass, Puzzle } from "lucide-react";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { ChallengesManager } from "@/components/challenges-manager";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function ChallengesPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fchallenges");
  return (
    <div className="app-shell" id="challenges-page">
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
              <Puzzle size={14} aria-hidden="true" />
              Challenges
            </p>
            <h1>What would you like to work through?</h1>
            <p>
              Examine the situation, separate what is fixed from what is within reach,
              and choose a considered response.
            </p>
          </header>
          <ChallengesManager />
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
