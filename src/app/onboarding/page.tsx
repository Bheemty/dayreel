"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, ShieldCheck, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  completeOnboarding,
  ROLE_MAP,
  ROLE_PROFILES,
  useDayReelState,
  type UserRoleId,
} from "@/lib/dayreel-store";

const GOALS = [
  { days: 3, label: "3 days", desc: "Calm starter pace" },
  { days: 5, label: "5 days", desc: "Workweek rhythm" },
  { days: 7, label: "7 days", desc: "Daily streak" },
];

const REMINDERS = ["9:00 AM", "2:00 PM", "6:00 PM", "9:00 PM"];

export default function OnboardingPage() {
  const router = useRouter();
  const state = useDayReelState();
  const reduce = useReducedMotion();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [role, setRole] = useState<UserRoleId>(state.role || "designer");
  const [displayName, setDisplayName] = useState(state.displayName || "");
  const [handle, setHandle] = useState(state.handle || "");
  const [weeklyGoal, setWeeklyGoal] = useState(state.weeklyGoal || 5);
  const [reminderTime, setReminderTime] = useState(state.reminderTime || "6:00 PM");
  const [firstFrameTitle, setFirstFrameTitle] = useState("");

  const roleProfile = ROLE_MAP[role];
  const progressPct = step === 4 ? 100 : (step / 3) * 100;

  const finish = (skipDrop = false) => {
    completeOnboarding({
      displayName: displayName.trim() || state.displayName || "Builder",
      handle: handle.trim() || state.handle || "builder",
      role,
      weeklyGoal,
      reminderTime,
      firstFrameTitle: skipDrop ? undefined : firstFrameTitle.trim(),
    });
    setStep(4);
    window.setTimeout(() => {
      router.push("/app");
    }, reduce ? 350 : 1200);
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[var(--dr-canvas)] px-5 py-6 text-[var(--dr-ink)] sm:px-8">
      {/* Header + Progress Bar */}
      <header className="mx-auto w-full max-w-[680px]">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5">
            <BrandMark size={28} framed />
            <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
              DayReel
            </span>
          </Link>
          {step < 4 && (
            <button
              type="button"
              onClick={() => finish(true)}
              className="dr-nav-link inline-flex min-h-[44px] items-center px-3 text-[0.9375rem] font-medium"
            >
              Skip to app
            </button>
          )}
        </div>

        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--dr-surface-tint)]">
          <motion.div
            initial={false}
            animate={{ scaleX: progressPct / 100 }}
            style={{ transformOrigin: "0% 50%" }}
            transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
            className="h-full w-full rounded-full bg-[var(--dr-primary)]"
          />
        </div>
        {step < 4 && (
          <p className="font-mono-num mt-2 text-[0.8125rem] text-[var(--dr-ink-muted)]">
            Step {step} of 3
          </p>
        )}
      </header>

      {/* Main Step Card */}
      <main className="mx-auto my-auto w-full max-w-[680px] py-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.section
              key="step-1"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-6"
            >
              <div>
                <h1 className="font-display text-[clamp(1.9rem,4.5vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
                  What kind of work are you building?
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  We will tailor your tags, prompts, and sample recap card to match your craft.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ROLE_PROFILES.map((item) => {
                  const active = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setRole(item.id);
                        setWeeklyGoal(item.defaultGoal);
                      }}
                      aria-pressed={active}
                      className={`flex min-h-[60px] items-center justify-between rounded-2xl border px-4 py-3 text-left transition-[transform,background-color,border-color] duration-150 active:scale-[0.98] ${
                        active
                          ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)] text-[var(--dr-ink)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)]"
                      }`}
                    >
                      <span className="font-display text-[1rem] font-bold">
                        {item.label}
                      </span>
                      {active && (
                        <Check className="h-4 w-4 shrink-0 text-[var(--dr-primary)]" strokeWidth={2.5} />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div>
                  <label htmlFor="ob-name" className="mb-1.5 block text-[0.875rem] font-medium">
                    Display name
                  </label>
                  <input
                    id="ob-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Taye Abolarin"
                    className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] focus:border-[var(--dr-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ob-handle" className="mb-1.5 block text-[0.875rem] font-medium">
                    Public reel handle
                  </label>
                  <div className="flex min-h-[48px] items-center rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 focus-within:border-[var(--dr-primary)]">
                    <span className="font-mono-num shrink-0 text-[0.875rem] text-[var(--dr-ink-muted)]">
                      dayreel.app/
                    </span>
                    <input
                      id="ob-handle"
                      type="text"
                      maxLength={24}
                      value={handle}
                      onChange={(e) =>
                        setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))
                      }
                      placeholder="you"
                      className="font-mono-num w-full bg-transparent text-[0.9375rem] text-[var(--dr-ink)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold"
              >
                Continue
              </button>
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="step-2"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-7"
            >
              <div>
                <h1 className="font-display text-[clamp(1.9rem,4.5vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
                  Pick a rhythm you can actually keep.
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  Consistency beats burnout. You can change your weekly goal anytime.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {GOALS.map((g) => {
                  const active = weeklyGoal === g.days;
                  return (
                    <button
                      key={g.days}
                      type="button"
                      onClick={() => setWeeklyGoal(g.days)}
                      aria-pressed={active}
                      className={`flex min-h-[96px] flex-col items-start justify-between rounded-2xl border p-4 text-left transition-[transform,background-color,border-color] duration-150 active:scale-[0.98] ${
                        active
                          ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-surface)] hover:border-[var(--dr-border-strong)]"
                      }`}
                    >
                      <span className="font-mono-num text-[1.5rem] font-semibold text-[var(--dr-ink)]">
                        {g.label}
                      </span>
                      <span className="text-[0.875rem] text-[var(--dr-ink-secondary)]">
                        {g.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <span className="mb-2.5 block text-[0.9375rem] font-medium text-[var(--dr-ink)]">
                  Preferred daily check-in time
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {REMINDERS.map((t) => {
                    const active = reminderTime === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setReminderTime(t)}
                        aria-pressed={active}
                        className={`font-mono-num min-h-[48px] rounded-full border text-[0.9375rem] font-semibold transition-colors duration-150 ${
                          active
                            ? "border-[var(--dr-ink)] bg-[var(--dr-ink)] text-[var(--dr-canvas)]"
                            : "border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)]"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--dr-primary)]" strokeWidth={2} />
                <p className="text-[0.9375rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
                  <strong className="font-semibold text-[var(--dr-ink)]">
                    Two streak freezes included:
                  </strong>{" "}
                  life gets busy. If you miss a day, a freeze protects your run so you never feel forced to quit.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold sm:order-2 sm:flex-1"
                >
                  Continue
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="dr-btn-secondary inline-flex min-h-[54px] w-full items-center justify-center gap-2 text-[0.96875rem] font-semibold sm:order-1 sm:w-auto sm:px-6"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              </div>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="step-3"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-6"
            >
              <div>
                <h1 className="font-display text-[clamp(1.9rem,4.5vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
                  Drop your first frame to light up Day 1.
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  One honest line about what you worked on or learned today as a{" "}
                  <strong className="font-semibold text-[var(--dr-ink)]">
                    {roleProfile.label}
                  </strong>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface)] p-5">
                <label htmlFor="ob-frame" className="mb-2 block text-[0.875rem] font-medium">
                  Today&apos;s win (one line)
                </label>
                <input
                  id="ob-frame"
                  type="text"
                  maxLength={140}
                  value={firstFrameTitle}
                  onChange={(e) => setFirstFrameTitle(e.target.value)}
                  placeholder={roleProfile.promptPlaceholder}
                  className="min-h-[52px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFirstFrameTitle(roleProfile.sampleTitle)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--dr-surface-tint)] px-3.5 text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[var(--dr-primary)]" />
                    Use example prompt
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => finish(false)}
                  className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold sm:order-2 sm:flex-1"
                >
                  {firstFrameTitle.trim() ? "Post Day 1 & open workspace" : "Open workspace"}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="dr-btn-secondary inline-flex min-h-[54px] w-full items-center justify-center gap-2 text-[0.96875rem] font-semibold sm:order-1 sm:w-auto sm:px-6"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              </div>
            </motion.section>
          )}

          {step === 4 && (
            <motion.section
              key="step-4"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-center py-12 text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]">
                <motion.svg
                  viewBox="0 0 24 24"
                  className="h-10 w-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <motion.path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
                  />
                </motion.svg>
              </div>
              <h1 className="font-display mt-6 text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-[-0.035em]">
                You&apos;re all set, {displayName || "builder"}.
              </h1>
              <p className="mt-2.5 text-[1.0625rem] text-[var(--dr-ink-secondary)]">
                Opening your {roleProfile.label.toLowerCase()} workspace with two streak freezes ready.
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
