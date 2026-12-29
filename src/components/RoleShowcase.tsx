"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ROLE_PROFILES, type UserRoleId } from "@/lib/dayreel-store";

export function RoleShowcase() {
  const [selectedId, setSelectedId] = useState<UserRoleId>("designer");
  const reduce = useReducedMotion();

  const active =
    ROLE_PROFILES.find((r) => r.id === selectedId) ?? ROLE_PROFILES[0];

  return (
    <section
      id="roles"
      className="mx-auto w-full max-w-[1320px] scroll-mt-20 border-t border-[var(--dr-border)] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.46, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-[680px]"
      >
        <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
          Made for every craft, not just designers
        </h2>
        <p className="mt-3 max-w-[54ch] text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
          Switch disciplines to see how DayReel adapts its tags, weekly goal, and Friday recap card for the work you actually do.
        </p>
      </motion.div>

      {/* Auto-width fully rounded role pills */}
      <div
        role="tablist"
        aria-label="Preview DayReel for different roles"
        className="mt-8 flex flex-wrap gap-2"
      >
        {ROLE_PROFILES.map((role) => {
          const isSelected = role.id === selectedId;
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(role.id)}
              className={`relative inline-flex min-h-[44px] w-auto items-center justify-center rounded-full px-5 py-2 text-[0.875rem] font-semibold transition-colors duration-150 ${
                isSelected
                  ? "text-[var(--dr-primary-ink)]"
                  : "border border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="role-showcase-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[var(--dr-ink)]"
                />
              )}
              <span className="relative z-10 whitespace-nowrap">
                {role.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Live Role Preview Panel */}
      <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 [&>*]:min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col justify-between rounded-[24px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6 shadow-[var(--dr-shadow-float)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[0.875rem]">
                <span className="font-semibold text-[var(--dr-primary)]">
                  {active.label}
                </span>
                <span className="font-mono-num text-[var(--dr-ink-muted)]">
                  Sample check-in
                </span>
              </div>

              <h3 className="font-display mt-4 text-[clamp(1.45rem,2.6vw,2rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[var(--dr-ink)]">
                {active.sampleTitle}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.6] text-[var(--dr-ink-secondary)]">
                {active.sampleNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] font-semibold ${
                      tag === active.sampleTag
                        ? "bg-[var(--dr-primary-soft)] text-[var(--dr-primary)]"
                        : "bg-[var(--dr-surface-tint)] text-[var(--dr-ink-secondary)]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--dr-border)] pt-6 sm:flex-row sm:items-center">
              <p className="text-[0.9375rem] text-[var(--dr-ink-secondary)]">
                {active.tagline}
              </p>
              <Link
                href="/signup"
                className="dr-btn-primary inline-flex min-h-[48px] w-full shrink-0 items-center justify-center px-6 text-[0.9375rem] font-semibold sm:w-auto"
              >
                Start free
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Right Side — Recap Preview & Animated Suggested Goal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-meta`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col justify-between rounded-[24px] border border-[var(--dr-border)] bg-[var(--dr-primary)] p-6 text-[var(--dr-primary-ink)] shadow-[var(--dr-shadow-float)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="font-mono-num text-[0.8125rem] opacity-80">
                Example Friday recap
              </span>
              <p className="font-editorial mt-5 text-[clamp(2rem,3.6vw,2.65rem)] italic leading-[1.05]">
                {active.recapLine}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
              <div>
                <div className="text-[2.25rem] font-semibold leading-none">
                  <AnimatedCounter value={active.defaultGoal} suffix="d" />
                </div>
                <div className="mt-1.5 text-[0.8125rem] opacity-80">
                  Suggested weekly goal
                </div>
              </div>
              <div>
                <div className="text-[2.25rem] font-semibold leading-none">
                  <AnimatedCounter value={2} />
                </div>
                <div className="mt-1.5 text-[0.8125rem] opacity-80">
                  Monthly streak freezes
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
