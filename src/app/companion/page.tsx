import Link from "next/link";
import { Compass, Sparkles } from "lucide-react";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { CompanionChat } from "@/components/companion-chat";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function CompanionPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fcompanion");

  return (
    <div className="app-shell" id="companion-page">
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

        <div className="direction-page goals-page companion-page">
          <header className="direction-page-header">
            <p className="eyebrow page-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Companion
            </p>
            <h1>Think clearly before choosing a next step.</h1>
            <p>
              TIZOOMA can help explore a goal or challenge using context you choose
              to share. It cannot silently change your records.
            </p>
          </header>

          {user ? (
            <CompanionChat />
          ) : (
            <section className="goals-empty">
              <h2>Sign in to use the companion</h2>
              <p>
                Private conversations require a Supabase account session.
              </p>
              <Link className="button-secondary-small" href="/sign-in">
                Sign in
              </Link>
            </section>
          )}
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
