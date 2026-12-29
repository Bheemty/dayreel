"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, RotateCcw, ShieldCheck } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  computeBestStreak,
  computeCurrentStreak,
  markTodayComplete,
  resetDayReelDemo,
  toggleStreakDay,
  useDayReelState,
  useStreakFreeze,
} from "@/lib/dayreel-store";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function StreakLab() {
  const state = useDayReelState();
  const reduce = useReducedMotion();

  const currentStreak = computeCurrentStreak(state.streakDays);
  const bestStreak = computeBestStreak(state.streakDays);
  const activeCount = state.streakDays.filter(Boolean).length;
  const lastSevenDone = state.streakDays.slice(-7).filter(Boolean).length;
  const todayLogged = state.streakDays[state.streakDays.length - 1];

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, lastSevenDone / 7);
  const targetOffset = circumference * (1 - progress);

  return (
    <section
      id="streak"
      className="mx-auto w-full max-w-[1320px] scroll-mt-20 border-t border-[var(--dr-border)] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
        {/* Left — Animated SVG Streak Ring */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col items-center lg:col-span-5 lg:items-start"
        >
          <h2 className="font-display text-center text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)] lg:text-left">
            Consistency you can actually see
          </h2>
          <p className="mt-4 max-w-[44ch] text-center text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)] lg:text-left">
            One small frame keeps your ring moving. Click any square on the six-week calendar to test how the streak responds.
          </p>

          <div className="mt-10 flex items-center gap-8">
            <div className="relative h-[204px] w-[204px] shrink-0">
              <svg
                viewBox="0 0 204 204"
                className="h-full w-full -rotate-90"
                role="img"
                aria-label={`${lastSevenDone} of 7 days logged this week`}
              >
                <circle
                  cx="102"
                  cy="102"
                  r={radius}
                  fill="none"
                  stroke="var(--dr-surface-tint)"
                  strokeWidth="14"
                />
                <motion.circle
                  cx="102"
                  cy="102"
                  r={radius}
                  fill="none"
                  stroke="var(--dr-primary)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={reduce ? { strokeDashoffset: targetOffset } : { strokeDashoffset: circumference }}
                  whileInView={{ strokeDashoffset: targetOffset }}
                  viewport={{ once: true, amount: "some" }}
                  animate={{ strokeDashoffset: targetOffset }}
                  transition={
                    reduce
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 105, damping: 22 }
                  }
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[3rem] font-semibold leading-none tracking-[-0.04em] text-[var(--dr-ink)]">
                  <AnimatedCounter value={currentStreak} />
                </span>
                <span className="mt-2 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                  day streak
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <div className="text-[1.625rem] font-semibold leading-none text-[var(--dr-ink)]">
                  <AnimatedCounter value={bestStreak} />
                </div>
                <div className="mt-1 text-[0.875rem] text-[var(--dr-ink-muted)]">
                  Best run
                </div>
              </div>
              <div>
                <div className="text-[1.625rem] font-semibold leading-none text-[var(--dr-ink)]">
                  <AnimatedCounter value={lastSevenDone} suffix="/7" />
                </div>
                <div className="mt-1 text-[0.875rem] text-[var(--dr-ink-muted)]">
                  This week
                </div>
              </div>
              <div>
                <div className="text-[1.625rem] font-semibold leading-none text-[var(--dr-ink)]">
                  <AnimatedCounter value={activeCount} suffix="/42" />
                </div>
                <div className="mt-1 text-[0.875rem] text-[var(--dr-ink-muted)]">
                  Six-week days
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex w-full max-w-[400px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center lg:self-start">
            <button
              type="button"
              onClick={markTodayComplete}
              className="dr-btn-primary inline-flex min-h-[50px] w-full items-center justify-center gap-2 px-6 text-[0.96875rem] font-semibold sm:w-auto"
            >
              <Check className="h-4 w-4" strokeWidth={2.25} />
              {todayLogged ? "Today logged" : "Mark today complete"}
            </button>
            <button
              type="button"
              onClick={useStreakFreeze}
              disabled={state.streakFreezes <= 0}
              className="dr-btn-secondary inline-flex min-h-[50px] w-full items-center justify-center gap-2 px-5 text-[0.9375rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--dr-primary)]" strokeWidth={2} />
              Use freeze ({state.streakFreezes})
            </button>
            <button
              type="button"
              onClick={resetDayReelDemo}
              className="dr-nav-link inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-3 text-[0.875rem] font-medium sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
              Reset sample
            </button>
          </div>
        </motion.div>

        {/* Right — Interactive 42-Day Contribution Grid */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.52, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-7"
        >
          <div className="rounded-[24px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-3.5 shadow-[var(--dr-shadow-float)] sm:p-8">
            <div className="mb-5 flex items-baseline justify-between gap-4 sm:mb-6">
              <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--dr-ink)]">
                Six-week check-in board
              </h3>
              <span className="shrink-0 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                Interactive
              </span>
            </div>

            <div className="mb-2 grid grid-cols-7 gap-1.5 text-center text-[0.75rem] font-medium text-[var(--dr-ink-muted)] sm:gap-3">
              {WEEKDAYS.map((day, idx) => (
                <span key={idx}>{day}</span>
              ))}
            </div>

            <div
              role="group"
              aria-label="Toggle any day in the six-week streak calendar"
              className="grid grid-cols-7 gap-1.5 sm:gap-3"
            >
              {state.streakDays.map((done, idx) => {
                const isToday = idx === state.streakDays.length - 1;
                const daysAgo = state.streakDays.length - 1 - idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleStreakDay(idx)}
                    aria-pressed={done}
                    aria-label={
                      isToday
                        ? `Today, ${done ? "logged" : "not logged"}`
                        : `${daysAgo} days ago, ${done ? "logged" : "not logged"}`
                    }
                    className={`group relative flex min-h-[44px] w-full items-center justify-center rounded-[12px] border text-[0.8125rem] font-medium transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] active:scale-92 sm:aspect-square ${
                      done
                        ? "border-[var(--dr-primary)] bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]"
                        : "border-[var(--dr-border)] bg-[var(--dr-surface-tint)] text-[var(--dr-ink-muted)]"
                    } ${isToday ? "ring-2 ring-[var(--dr-pulse)] ring-offset-2 ring-offset-[var(--dr-surface)]" : ""}`}
                  >
                    <span className="font-mono-num">{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--dr-border)] pt-4 text-[0.875rem] text-[var(--dr-ink-secondary)]">
              <span>
                {lastSevenDone >= 5
                  ? "Friday Recap card unlocked for this week."
                  : `Log ${5 - lastSevenDone} more ${5 - lastSevenDone === 1 ? "day" : "days"} to fill your weekly recap target.`}
              </span>
              <a
                href="#recap"
                className="inline-flex min-h-[44px] items-center font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
              >
                Open recap studio
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
