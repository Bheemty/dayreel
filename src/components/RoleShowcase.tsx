"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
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
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        {/* Left — Open Role Index List (Read.cv style directory, zero pill clutter) */}
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
            Tailored for every tech role
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
            Select a role to see how prompts, tags, and Friday recaps adapt — or create your own during onboarding.
          </p>

          <div
            role="tablist"
            aria-label="Preview DayReel for different tech roles"
            className="mt-7 divide-y divide-[var(--dr-border)] border-y border-[var(--dr-border)]"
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
                  className={`flex min-h-[46px] w-full items-center justify-between py-2.5 text-left text-[0.9375rem] transition-colors ${
                    isSelected
                      ? "font-bold text-[var(--dr-primary)]"
                      : "font-medium text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                  }`}
                >
                  <span>{role.label}</span>
                  {isSelected && <ArrowRight className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right — Calm Editorial Role Preview Sheet */}
        <div className="lg:col-span-8 lg:pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduce ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--dr-border)] bg-[var(--dr-surface)]"
            >
              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--dr-border)] pb-4 text-[0.8125rem]">
                  <span className="font-semibold text-[var(--dr-primary)]">
                    {active.label}
                  </span>
                  <span className="font-mono-num text-[var(--dr-ink-muted)]">
                    Workspace preview
                  </span>
                </div>

                <h3 className="font-display mt-6 text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--dr-ink)]">
                  {active.dashboardHeading}?
                </h3>
                <p className="mt-2 max-w-[52ch] text-[1rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                  {active.dashboardSub}
                </p>

                <div className="mt-7 border-t border-[var(--dr-border)] pt-6">
                  <div className="font-mono-num text-[0.75rem] text-[var(--dr-ink-muted)]">
                    Sample log entry
                  </div>
                  <div className="mt-2 text-[1.0625rem] font-bold text-[var(--dr-ink)]">
                    {active.sampleTitle}
                  </div>
                  <p className="mt-1 text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                    {active.sampleNote}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {active.roleTags.map((tag) => (
                      <span
                        key={tag.id}
                        className={`rounded-[6px] px-2.5 py-1 text-[0.75rem] font-semibold ${
                          tag.id === active.sampleTag
                            ? "bg-[var(--dr-primary-soft)] text-[var(--dr-primary)]"
                            : "bg-[var(--dr-surface-tint)] text-[var(--dr-ink-secondary)]"
                        }`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Electric Cobalt Friday Recap Strip */}
              <div className="flex flex-col justify-between gap-6 bg-[var(--dr-primary)] p-6 text-[var(--dr-primary-ink)] sm:flex-row sm:items-end sm:p-8">
                <div className="max-w-[44ch]">
                  <div className="font-mono-num text-[0.75rem] opacity-80">
                    Example Friday recap
                  </div>
                  <p className="font-editorial mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] italic leading-[1.1]">
                    {active.recapLine}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-6">
                  <div>
                    <div className="font-mono-num text-[1.75rem] font-semibold leading-none">
                      <AnimatedCounter value={active.defaultGoal} suffix="d" />
                    </div>
                    <div className="mt-1 text-[0.75rem] opacity-80">weekly goal</div>
                  </div>
                  <Link
                    href={`/onboarding?role=${active.id}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--dr-primary-ink)] px-5 text-[0.875rem] font-semibold text-[var(--dr-primary)] transition-opacity hover:opacity-90"
                  >
                    Try flow
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
