import { CalendarDays, ChartNoAxesCombined, ListChecks } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HabitTracker } from "@/components/habit-tracker";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function TodayPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const name = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name.trim().split(/\s+/)[0] : "";
  return <div className="app-shell">
    <DesktopNavigation />
    <main className="main-content">
      <header className="topbar">
        <Link className="mobile-brand" href="/" aria-label="TIZOOMA home"><span className="brand-mark" aria-hidden="true"><ListChecks size={18} /></span><span>TIZOOMA</span></Link>
        <div className="topbar-actions"><span className="topbar-context">Today</span><ThemeToggle /></div>
      </header>
      <div className="page-content today-page">
        <header className="today-heading"><p className="eyebrow">{new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date())}</p><h1>{name ? `Good to see you, ${name}.` : "Today"}</h1><p>Make room for the practices you chose. A missed or quiet day is information, not a verdict.</p></header>
        <HabitTracker compact />
        <nav className="today-shortcuts" aria-label="Habit history and insights">
          <Link href="/habits"><ListChecks size={17} /> Manage habits</Link>
          <Link href="/calendar"><CalendarDays size={17} /> View calendar</Link>
          <Link href="/statistics"><ChartNoAxesCombined size={17} /> See statistics</Link>
        </nav>
      </div>
    </main>
    <MobileNavigation />
  </div>;
}
