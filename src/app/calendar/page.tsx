import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HabitCalendar } from "@/components/habit-insights";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function CalendarPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fcalendar");
  return <div className="app-shell"><DesktopNavigation /><main className="main-content"><header className="topbar"><Link className="mobile-brand" href="/" aria-label="TIZOOMA home"><span className="brand-mark" aria-hidden="true"><CalendarDays size={18} /></span><span>TIZOOMA</span></Link><div className="topbar-actions"><span className="topbar-context">Calendar</span><ThemeToggle /></div></header><div className="page-content"><HabitCalendar /></div></main><MobileNavigation /></div>;
}
