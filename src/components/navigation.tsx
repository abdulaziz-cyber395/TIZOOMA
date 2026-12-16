"use client";

import { Activity, CalendarDays, ChartNoAxesCombined, House, ListChecks, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const items = [
  { label: "Today", href: "/", icon: House },
  { label: "My Habits", href: "/habits", icon: ListChecks },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Statistics", href: "/statistics", icon: ChartNoAxesCombined },
  { label: "Settings", href: "/settings", icon: Settings },
];

function NavigationItems({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  return <>
    {items.map(({ label, href, icon: Icon }) => {
      const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
      return <Link key={href} href={href} className={`${mobile ? "mobile-nav-item" : "nav-item"}${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
        <Icon aria-hidden="true" size={mobile ? 20 : 19} /><span>{label}</span>
      </Link>;
    })}
  </>;
}

async function signOut(router: ReturnType<typeof useRouter>) {
  const supabase = createSupabaseBrowserClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) return;
  router.replace("/sign-in");
  router.refresh();
}

export function DesktopNavigation() {
  const router = useRouter();
  return <aside className="desktop-sidebar" aria-label="Primary navigation">
    <Link className="brand" href="/" aria-label="TIZOOMA home"><span className="brand-mark" aria-hidden="true"><Activity size={19} strokeWidth={1.8} /></span><span>TIZOOMA</span></Link>
    <nav className="sidebar-nav"><NavigationItems /></nav>
    <button type="button" className="sidebar-owner" onClick={() => void signOut(router)}>
      <span className="owner-avatar" aria-hidden="true"><LogOut size={16} /></span><span><strong>Personal space</strong><span>Sign out</span></span>
    </button>
  </aside>;
}

export function MobileNavigation() {
  return <nav className="mobile-nav" aria-label="Primary navigation"><NavigationItems mobile /></nav>;
}
