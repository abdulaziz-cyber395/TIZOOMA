import { Settings } from "lucide-react";
import Link from "next/link";
import { DataExport } from "@/components/data-export";
import { SignOutButton } from "@/components/sign-out-button";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fsettings");

  return (
    <div className="app-shell" id="settings-page">
      <DesktopNavigation />
      <main className="main-content">
        <header className="topbar">
          <Link className="mobile-brand" href="/" aria-label="TIZOOMA home">
            <span className="brand-mark" aria-hidden="true"><Settings size={18} /></span>
            <span>TIZOOMA</span>
          </Link>
          <div className="topbar-actions"><ThemeToggle /></div>
        </header>
        <div className="direction-page">
          <header className="direction-page-header">
            <p className="eyebrow page-eyebrow"><Settings size={14} aria-hidden="true" /> Settings</p>
            <h1>Your account and preferences</h1>
            <p>Control how TIZOOMA looks and keep your private habit history under your control.</p>
          </header>
          <section className="goal-editor-card settings-section" aria-labelledby="appearance-heading">
            <h2 id="appearance-heading">Appearance</h2>
            <p>Choose a theme that feels comfortable. Your preference stays on this device.</p>
            <ThemeToggle />
          </section>
          <section className="goal-editor-card settings-section" aria-labelledby="privacy-heading">
            <h2 id="privacy-heading">Privacy and storage</h2>
            <p>Your habits and activity are saved in your private account. TIZOOMA does not send your records to external AI services. Your habit schedule uses the timezone of this device when you create a habit.</p>
          </section>
          <section className="goal-editor-card settings-section" aria-labelledby="data-heading">
            <h2 id="data-heading">Your data</h2>
            <p>Download a JSON backup of your habits, completion history, pause periods, and any previously saved TIZOOMA records.</p>
            <DataExport />
          </section>
          <section className="goal-editor-card settings-section" aria-labelledby="account-heading">
            <h2 id="account-heading">Account</h2>
            <p>{user.email ? `Signed in as ${user.email}` : "You are signed in to your private TIZOOMA account."}</p>
            <SignOutButton />
          </section>
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
