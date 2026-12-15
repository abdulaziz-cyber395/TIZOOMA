"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

function subscribeToMounted(callback: () => void) {
  window.addEventListener("tizooma:mounted", callback);
  return () => window.removeEventListener("tizooma:mounted", callback);
}

function getMountedSnapshot() {
  return true;
}

function getServerMountedSnapshot() {
  return false;
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMounted,
    getMountedSnapshot,
    getServerMountedSnapshot,
  );

  if (!mounted) {
    return (
      <>
        <div className="theme-toggle-shell" aria-hidden="true" />
        <div className="theme-toggle-mobile-shell" aria-hidden="true" />
      </>
    );
  }

  const activeTheme =
    theme === "light" || theme === "dark" || theme === "system" ? theme : "system";
  const nextTheme =
    activeTheme === "light" ? "dark" : activeTheme === "dark" ? "system" : "light";
  const activeIcon =
    activeTheme === "light" ? Sun : activeTheme === "dark" ? Moon : Monitor;
  const ActiveIcon = activeIcon;

  return (
    <>
      <fieldset className="theme-toggle" aria-label="Theme preference">
        {[
          { value: "light", label: "Light", icon: Sun },
          { value: "dark", label: "Dark", icon: Moon },
          { value: "system", label: "System", icon: Monitor },
        ].map((option) => {
          const Icon = option.icon;
          return (
            <label
              key={option.value}
              className={theme === option.value ? "theme-option is-active" : "theme-option"}
              title={option.label}
            >
              <input
                type="radio"
                name="theme"
                value={option.value}
                checked={theme === option.value}
                onChange={() => setTheme(option.value)}
              />
              <Icon aria-hidden="true" size={15} />
              <span>{option.label}</span>
            </label>
          );
        })}
      </fieldset>
      <button
        type="button"
        className="theme-toggle-mobile"
        aria-label={`Theme: ${activeTheme}. Switch to ${nextTheme}`}
        title={`Theme: ${activeTheme}`}
        onClick={() => setTheme(nextTheme)}
      >
        <ActiveIcon aria-hidden="true" size={17} />
      </button>
    </>
  );
}
