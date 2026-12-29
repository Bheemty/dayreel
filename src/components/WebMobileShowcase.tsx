"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Monitor, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  computeCurrentStreak,
  ROLE_MAP,
  useDayReelState,
} from "@/lib/dayreel-store";

export function WebMobileShowcase() {
  const [platform, setPlatform] = useState<"web" | "mobile">("web");
  const state = useDayReelState();
  const reduce = useReducedMotion();

  const streak = computeCurrentStreak(state.streakDays);
  const roleInfo = ROLE_MAP[state.role] ?? ROLE_MAP.designer;
  const recent = state.frames.slice(0, 2);

  return (
    <section
      id="platforms"
      className="mx-auto w-full max-w-[1320px] scroll-mt-20 border-t border-[var(--dr-border)] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
            One habit on web and mobile
          </h2>
          <p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
            Drop frames fast from your phone between meetings, or review your full timeline and export recap cards on desktop.
          </p>
        </div>

        {/* Smooth Web / Mobile Switcher */}
        <div
          role="tablist"
          aria-label="Preview web or mobile experience"
          className="grid w-full grid-cols-2 items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 sm:inline-flex sm:w-auto"
        >
          {(
            [
              { id: "web", label: "Web studio", icon: Monitor },
              { id: "mobile", label: "Mobile app", icon: Smartphone },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = platform === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPlatform(id)}
                className={`relative inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-[0.875rem] font-semibold transition-colors duration-150 sm:w-auto ${
                  active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="platform-toggle-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--dr-primary)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" strokeWidth={2} />
                <span className="relative z-10 whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Morphing Platform Frame */}
      <div className="mt-10 flex justify-center">
        <AnimatePresence mode="wait">
          {platform === "web" ? (
            <motion.div
              key="view-web"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-[1060px] rounded-[24px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-5 shadow-[var(--dr-shadow-frame)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--dr-border)] pb-5">
                <div>
                  <span className="font-mono-num text-[0.8125rem] text-[var(--dr-primary)]">
                    dayreel.app/{state.handle}
                  </span>
                  <h3 className="font-display mt-1 text-[1.5rem] font-extrabold tracking-[-0.03em] text-[var(--dr-ink)]">
                    {state.displayName}
                  </h3>
                </div>
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-[1.75rem] font-semibold leading-none text-[var(--dr-ink)]">
                      <AnimatedCounter value={streak} />
                    </div>
                    <div className="mt-1 text-[0.75rem] text-[var(--dr-ink-muted)]">
                      day streak
                    </div>
                  </div>
                  <div>
                    <div className="text-[1.75rem] font-semibold leading-none text-[var(--dr-primary)]">
                      <AnimatedCounter value={state.streakFreezes} />
                    </div>
                    <div className="mt-1 text-[0.75rem] text-[var(--dr-ink-muted)]">
                      freezes left
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {recent.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-canvas)]"
                  >
                    {f.image && (
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--dr-surface-tint)]">
                        <img
                          src={f.image}
                          alt={f.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex items-center justify-between text-[0.75rem]">
                        <span className="font-semibold text-[var(--dr-primary)]">
                          {f.discipline}
                        </span>
                        <span className="font-mono-num text-[var(--dr-ink-muted)]">
                          Day {f.dayNumber}
                        </span>
                      </div>
                      <p className="font-display mt-1.5 text-[1rem] font-bold text-[var(--dr-ink)]">
                        {f.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="view-mobile"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-[360px] rounded-[36px] border-[6px] border-[var(--dr-ink)] bg-[var(--dr-surface)] p-5 shadow-[var(--dr-shadow-frame)]"
            >
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[var(--dr-border-strong)]" />
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display text-[1.1875rem] font-extrabold tracking-[-0.03em] text-[var(--dr-ink)]">
                    Today&apos;s frame
                  </div>
                  <div className="text-[0.8125rem] text-[var(--dr-ink-muted)]">
                    {roleInfo.label}
                  </div>
                </div>
                <div className="rounded-full bg-[var(--dr-primary-soft)] px-3 py-1 font-mono-num text-[0.875rem] font-semibold text-[var(--dr-primary)]">
                  <AnimatedCounter value={streak} suffix="d" />
                </div>
              </div>

              {recent[0]?.image && (
                <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--dr-surface-tint)]">
                  <img
                    src={recent[0].image}
                    alt={recent[0].title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="font-display mt-3 text-[1rem] font-bold leading-[1.25] text-[var(--dr-ink)]">
                {recent[0]?.title}
              </p>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[var(--dr-surface-tint)] p-3 text-[0.8125rem]">
                <span className="flex items-center gap-1.5 font-medium text-[var(--dr-ink)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--dr-primary)]" />
                  {state.streakFreezes} freezes ready
                </span>
                <span className="flex items-center gap-1 font-mono-num text-[var(--dr-pulse-text)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {recent[0]?.pulses ?? 1}
                </span>
              </div>

              <Link
                href="/app"
                className="dr-btn-primary mt-5 inline-flex min-h-[48px] w-full items-center justify-center text-[0.9375rem] font-semibold"
              >
                Open mobile workspace
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Three Animated Habit Loop Promises */}
      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--dr-border)] pt-10 sm:grid-cols-3">
        {[
          {
            num: 10,
            prefix: "< ",
            suffix: "s",
            title: "Drop a win fast",
            desc: "One line and an optional photo from your phone or desktop.",
          },
          {
            num: 2,
            prefix: "",
            suffix: "",
            title: "Monthly streak freezes",
            desc: "Built-in safety net so one hectic day never breaks your run.",
          },
          {
            num: 1,
            prefix: "",
            suffix: "",
            title: "Automatic Friday recap",
            desc: "Your week formats itself into a crisp 1080×1350 story PNG.",
          },
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col"
          >
            <div className="text-[2.25rem] font-semibold leading-none tracking-[-0.04em] text-[var(--dr-primary)]">
              <AnimatedCounter value={item.num} prefix={item.prefix} suffix={item.suffix} />
            </div>
            <h3 className="font-display mt-3 text-[1.125rem] font-bold text-[var(--dr-ink)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Installable PWA Callout */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--dr-primary)]" strokeWidth={2.5} />
          <p className="text-[0.9375rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
            <strong className="font-semibold text-[var(--dr-ink)]">
              Installable as a phone app:
            </strong>{" "}
            open DayReel in Safari or Chrome and tap Add to Home Screen for an instant mobile check-in icon.
          </p>
        </div>
        <Link
          href="/signup"
          className="dr-btn-primary inline-flex min-h-[48px] w-full shrink-0 items-center justify-center px-6 text-[0.9375rem] font-semibold sm:w-auto"
        >
          Create free account
        </Link>
      </div>
    </section>
  );
}
