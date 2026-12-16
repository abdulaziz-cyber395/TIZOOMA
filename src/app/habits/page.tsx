import { ListChecks } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HabitTracker } from "@/components/habit-tracker";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function HabitsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=%2Fhabits");
  return <div className="app-shell"><DesktopNavigation /><main className="main-content"><header className="topbar"><Link className="mobile-brand" href="/" aria-label="TIZOOMA home"><span className="brand-mark" aria-hidden="true"><ListChecks size={18} /></span><span>TIZOOMA</span></Link><div className="topbar-actions"><span className="topbar-context">My Habits</span><ThemeToggle /></div></header><div className="page-content"><HabitTracker /></div></main><MobileNavigation /></div>;
}
