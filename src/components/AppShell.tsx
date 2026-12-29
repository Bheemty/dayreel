"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ExternalLink,
  Flame,
  FolderOpen,
  Home,
  LogOut,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ROLE_MAP, signOutAccount, useDayReelState } from "@/lib/dayreel-store";

const WORKSPACE_TABS = [
  { href: "/app", label: "Home", icon: Home, exact: true },
  { href: "/app/library", label: "Library", icon: FolderOpen, exact: false },
  { href: "/app/recap", label: "Recap", icon: Sparkles, exact: false },
  { href: "/app/circle", label: "Circle", icon: Users, exact: false },
  { href: "/app/profile", label: "Profile", icon: User, exact: false },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const state = useDayReelState();
  const roleInfo = ROLE_MAP[state.role] ?? ROLE_MAP.designer;
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = (state.displayName || "D")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const isTabActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname?.startsWith(href) ?? false;
  };

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleSignOut = () => {
    signOutAccount();
    setMenuOpen(false);
    router.push("/login");
  };

  return (
    <div className="min-h-[100svh] bg-[var(--dr-canvas)] pb-24 text-[var(--dr-ink)] lg:pb-16">
      {/* Dedicated Workspace Header — NO marketing landing links & NO duplicate Workspace button */}
      <header
        className={`sticky top-0 z-[70] transition-[background-color,border-color] duration-200 ${
          menuOpen
            ? "border-b border-transparent bg-transparent"
            : "border-b border-[var(--dr-border)] bg-[var(--dr-nav-bg)] backdrop-blur-xl"
        }`}
      >
        <nav
          aria-label="Workspace navigation"
          className="mx-auto flex h-[66px] max-w-[1280px] items-center justify-between px-4 sm:px-8"
        >
          <Link
            href="/app"
            onClick={() => setMenuOpen(false)}
            className={`relative z-[60] flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 text-[var(--dr-ink)] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
              menuOpen ? "pointer-events-none translate-x-3 opacity-0 lg:pointer-events-auto lg:translate-x-0 lg:opacity-100" : "translate-x-0 opacity-100"
            }`}
          >
            <BrandMark size={28} framed />
            <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
              DayReel
            </span>
          </Link>

          {/* Desktop Dedicated Workspace Tabs */}
          <div className="hidden items-center gap-1 rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 lg:flex">
            {WORKSPACE_TABS.map(({ href, label, exact }) => {
              const active = isTabActive(href, exact);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full px-4 text-[0.875rem] font-semibold transition-colors duration-150 ${
                    active
                      ? "text-[var(--dr-primary-ink)]"
                      : "text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="workspace-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--dr-primary)]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:block">
              <ThemeToggle variant="icon" />
            </div>

            <Link
              href={`/u/${state.handle}`}
              className="hidden min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] px-4 text-[0.875rem] font-medium text-[var(--dr-ink)] transition-colors duration-150 hover:bg-[var(--dr-surface-tint)] lg:inline-flex"
            >
              Public reel
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>

            <Link
              href="/app/profile"
              aria-label="Open profile settings"
              className="hidden h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-primary-soft)] text-[0.8125rem] font-bold text-[var(--dr-primary)] lg:inline-flex lg:items-center lg:justify-center"
            >
              {state.avatarUrl ? (
                <img
                  src={state.avatarUrl}
                  alt={state.displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </Link>

            {/* Mobile 2-line hamburger -> X (theme toggle & website escape inside drawer) */}
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? "Close workspace menu" : "Open workspace menu"}
              aria-expanded={menuOpen}
              className="relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] lg:hidden"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <motion.span
                  initial={false}
                  animate={menuOpen ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.08 }
                      : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="absolute left-0 top-0 block h-[2px] w-5 origin-center rounded-full bg-current"
                />
                <motion.span
                  initial={false}
                  animate={menuOpen ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.08 }
                      : { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
                  }
                  className="absolute bottom-0 left-0 block h-[2px] w-5 origin-center rounded-full bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Right-Side Slide-In Glassy Workspace Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[55] lg:hidden">
            <motion.button
              type="button"
              aria-label="Close workspace menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[var(--dr-scrim)] backdrop-blur-[3px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Workspace menu"
              data-lenis-prevent
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={
                reduce
                  ? { duration: 0.14 }
                  : { duration: 0.32, ease: [0.32, 0.72, 0, 1] }
              }
              style={{ backgroundColor: "var(--dr-drawer-glass)" }}
              className="fixed bottom-0 right-0 top-0 z-[60] flex h-[100dvh] w-[min(calc(100vw-44px),400px)] flex-col justify-between overflow-x-hidden overflow-y-auto overscroll-contain border-l border-[var(--dr-border)] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[var(--dr-shadow-frame)] backdrop-blur-lg"
            >
              <div>
                {/* Drawer top bar: logo inside top-left, space on right for the animated X button */}
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
                  transition={
                    reduce
                      ? { duration: 0.12 }
                      : { duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="mb-5 flex h-[44px] items-center pr-14"
                >
                  <Link
                    href="/app"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--dr-ink)]"
                  >
                    <BrandMark size={28} framed />
                    <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
                      DayReel
                    </span>
                  </Link>
                </motion.div>

                {/* User mini header */}
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  transition={
                    reduce
                      ? { duration: 0.1 }
                      : { duration: 0.32, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="mb-5 flex items-center gap-3.5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-primary-soft)] font-display text-[1rem] font-extrabold text-[var(--dr-primary)]">
                    {state.avatarUrl ? (
                      <img src={state.avatarUrl} alt={state.displayName} className="h-full w-full object-cover" />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display truncate text-[1.125rem] font-bold text-[var(--dr-ink)]">
                      {state.displayName}
                    </div>
                    <div className="font-mono-num truncate text-[0.8125rem] text-[var(--dr-ink-muted)]">
                      @{state.handle} · {roleInfo.shortLabel}
                    </div>
                  </div>
                </motion.div>

                <div className="flex flex-col divide-y divide-[var(--dr-border)] border-y border-[var(--dr-border)]">
                  {WORKSPACE_TABS.map(({ href, label, exact }, idx) => {
                    const active = isTabActive(href, exact);
                    return (
                      <motion.div
                        key={href}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, x: 76 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40 }}
                        transition={
                          reduce
                            ? { duration: 0.1 }
                            : {
                                duration: 0.34,
                                delay: 0.14 + idx * 0.075,
                                ease: [0.22, 1, 0.36, 1],
                              }
                        }
                      >
                        <Link
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className={`font-display flex min-h-[56px] w-full items-center justify-between py-3 text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold tracking-[-0.04em] ${
                            active ? "text-[var(--dr-primary)]" : "text-[var(--dr-ink)]"
                          }`}
                        >
                          <span>{label}</span>
                          {active && (
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--dr-primary)]" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3.5">
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 64 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 32 }}
                  transition={
                    reduce
                      ? { duration: 0.1 }
                      : {
                          duration: 0.32,
                          delay: 0.14 + WORKSPACE_TABS.length * 0.075,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  <Link
                    href={`/u/${state.handle}`}
                    onClick={() => setMenuOpen(false)}
                    className="dr-btn-secondary inline-flex min-h-[50px] w-full items-center justify-center gap-2 text-[0.96875rem] font-semibold"
                  >
                    View public reel
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 52 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  transition={
                    reduce
                      ? { duration: 0.1 }
                      : {
                          duration: 0.3,
                          delay: 0.2 + WORKSPACE_TABS.length * 0.075,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="flex flex-col gap-1"
                >
                  <ThemeToggle variant="row" />
                  <div className="flex items-center justify-between px-0.5 text-[0.875rem]">
                    <Link
                      href="/"
                      onClick={() => setMenuOpen(false)}
                      className="dr-nav-link inline-flex min-h-[44px] items-center font-medium"
                    >
                      Visit website
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--dr-pulse-text)]"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-6 sm:px-8 lg:pt-10">
        {children}
      </div>

      {/* Mobile Bottom Thumb Bar (5 Focused Workspace Pages) */}
      <nav
        aria-label="Workspace mobile tabs"
        className="fixed bottom-0 left-0 right-0 z-40 flex h-[70px] items-center justify-around border-t border-[var(--dr-border)] bg-[var(--dr-surface)] px-1 pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {WORKSPACE_TABS.map(({ href, label, icon: Icon, exact }) => {
          const active = isTabActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[48px] min-w-[54px] flex-col items-center justify-center gap-0.5 text-[0.72rem] font-semibold transition-colors duration-150 ${
                active ? "text-[var(--dr-primary)]" : "text-[var(--dr-ink-muted)]"
              }`}
            >
              {label === "Recap" ? (
                <Flame className="h-5 w-5" strokeWidth={active ? 2.2 : 1.75} />
              ) : (
                <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.75} />
              )}
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
