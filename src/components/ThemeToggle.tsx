"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const themeListeners = new Set<() => void>();

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getThemeServerSnapshot(): Theme {
  return "light";
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

export function ThemeToggle({
  variant = "icon",
  className = "",
}: {
  variant?: "icon" | "row";
  className?: string;
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const isDark = theme === "dark";

  const handleToggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("dayreel-theme", next);
    } catch {
      // ignore storage errors
    }
    for (const l of themeListeners) l();
  };

  if (variant === "row") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className={`group flex min-h-[44px] w-full items-center justify-between border-t border-[var(--dr-border)] px-0.5 pt-3 text-[0.875rem] font-medium text-[var(--dr-ink-secondary)] transition-colors duration-150 hover:text-[var(--dr-ink)] ${className}`}
      >
        <span className="flex items-center gap-2.5">
          {isDark ? (
            <Moon className="h-4 w-4 text-[var(--dr-ink-muted)]" strokeWidth={1.75} />
          ) : (
            <Sun className="h-4 w-4 text-[var(--dr-ink-muted)]" strokeWidth={1.75} />
          )}
          <span>{isDark ? "Dark theme" : "Light theme"}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 ${
            isDark
              ? "border-[var(--dr-primary)] bg-[var(--dr-primary)]"
              : "border-[var(--dr-border-strong)] bg-[var(--dr-surface-tint)]"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full transition-transform duration-200 ease-[var(--ease-out)] ${
              isDark
                ? "translate-x-[22px] bg-[var(--dr-primary-ink)]"
                : "translate-x-[3px] bg-[var(--dr-ink-secondary)]"
            }`}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink)] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] active:scale-95 ${className}`}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
      ) : (
        <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
      )}
    </button>
  );
}
