import { BookOpen } from "lucide-react";
import Link from "next/link";
import { DevelopmentManager } from "@/components/development-manager";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DevelopmentPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fdevelopment");

  return (
    <div className="app-shell" id="development-page">
      <DesktopNavigation />
      <main className="main-content">
        <header className="topbar">
          <Link className="mobile-brand" href="/" aria-label="TIZOOMA home">
            <span className="brand-mark" aria-hidden="true"><BookOpen size={18} /></span>
            <span>TIZOOMA</span>
          </Link>
          <div className="topbar-actions"><ThemeToggle /></div>
        </header>
        <div className="direction-page">
          <header className="direction-page-header">
            <p className="eyebrow page-eyebrow"><BookOpen size={14} aria-hidden="true" /> Development</p>
            <h1>Learn through practice</h1>
            <p>Connect a capability to why it matters, then keep a light record of practice and what you learn.</p>
          </header>
          <DevelopmentManager />
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
}
