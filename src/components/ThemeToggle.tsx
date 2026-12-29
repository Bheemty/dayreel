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
        className={`flex min-h-[54px] w-full items-center justify-between rounded-2xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-5 py-3 text-[1rem] font-semibold text-[var(--dr-ink)] transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${className}`}
      >
        <span className="flex items-center gap-3">
          {isDark ? (
            <Moon className="h-5 w-5 text-[var(--dr-primary)]" strokeWidth={1.9} />
          ) : (
            <Sun className="h-5 w-5 text-[var(--dr-pulse)]" strokeWidth={1.9} />
          )}
          <span>{isDark ? "Dark mode" : "Light mode"}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200 ${
            isDark
              ? "border-[var(--dr-primary)] bg-[var(--dr-primary)]"
              : "border-[var(--dr-border-strong)] bg-[var(--dr-surface-tint)]"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-200 ease-[var(--ease-out)] ${
              isDark
                ? "translate-x-6 bg-[var(--dr-primary-ink)]"
                : "translate-x-1 bg-[var(--dr-ink)]"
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
