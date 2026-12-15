"use client";

import {
  Compass,
  Home,
  NotebookPen,
  Sparkles,
  Target,
  Mountain,
  Puzzle,
  BookOpen,
  Settings,
  MoreHorizontal,
  X,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const primaryItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Goals", href: "/goals", icon: Target },
  { label: "Journal", href: "/journal", icon: NotebookPen },
  { label: "Companion", href: "/companion", icon: Sparkles },
];

const secondaryItems = [
  { label: "My Direction", href: "/direction", icon: Compass },
  { label: "Challenges", href: "/challenges", icon: Puzzle },
  { label: "Development", href: "#development", icon: BookOpen },
  { label: "Settings", href: "#settings", icon: Settings },
];

export function DesktopNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) return;
    router.replace("/sign-in");
    router.refresh();
  }

  return (
    <aside className="desktop-sidebar" aria-label="Primary navigation">
      <Link className="brand" href="/" aria-label="TIZOOMA home">
        <span className="brand-mark" aria-hidden="true">
          <Mountain size={19} strokeWidth={1.8} />
        </span>
        <span>TIZOOMA</span>
      </Link>

      <nav className="sidebar-nav">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={pathname === item.href ? "nav-item is-active" : "nav-item"}
              aria-current={pathname === item.href ? "page" : undefined}
              title={item.label}
            >
              <Icon aria-hidden="true" size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <div className="nav-divider" />
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={item.label === "Settings" ? "nav-item nav-settings" : "nav-item"}
              title={item.label}
            >
              <Icon aria-hidden="true" size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button type="button" className="sidebar-owner" id="settings" onClick={signOut}>
        <div className="owner-avatar" aria-hidden="true">
          <Settings size={16} />
        </div>
        <div>
          <strong>Personal space</strong>
          <span>Sign out</span>
        </div>
      </button>
    </aside>
  );
}

export function MobileNavigation() {
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) return;
    setMoreOpen(false);
    router.replace("/sign-in");
    router.refresh();
  }

  return (
    <>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={pathname === item.href ? "mobile-nav-item is-active" : "mobile-nav-item"}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <Icon aria-hidden="true" size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          className="mobile-nav-item"
          aria-expanded={moreOpen}
          aria-controls="mobile-more"
          onClick={() => setMoreOpen((open) => !open)}
        >
          {moreOpen ? <X aria-hidden="true" size={20} /> : <MoreHorizontal aria-hidden="true" size={20} />}
          <span>{moreOpen ? "Close" : "More"}</span>
        </button>
      </nav>

      {moreOpen && (
        <div className="mobile-more" id="mobile-more">
          {secondaryItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMoreOpen(false)}
              >
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button type="button" className="mobile-sign-out" onClick={signOut}>
            <Settings aria-hidden="true" size={18} />
            <span>Sign out</span>
          </button>
        </div>
      )}
    </>
  );
}
