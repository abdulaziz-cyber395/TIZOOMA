import { Compass } from "lucide-react";
import Link from "next/link";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { DirectionEditor } from "@/components/direction-editor";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function DirectionPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fdirection");
  return (
    <div className="app-shell" id="direction-page">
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

        <div className="direction-page">
          <header className="direction-page-header">
            <p className="eyebrow page-eyebrow">Personal direction</p>
            <h1>What kind of life are you growing toward?</h1>
            <p>
              Your direction can change as you learn. These notes are here to help you
              make choices that feel honest to you.
            </p>
          </header>
          <DirectionEditor />
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
