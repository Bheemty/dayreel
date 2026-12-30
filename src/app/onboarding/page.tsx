"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  buildCustomRoleProfile,
  completeOnboarding,
  createCustomRole,
  getAllRoles,
  getRoleProfile,
  suggestRoles,
  useDayReelState,
  type UserRoleId,
} from "@/lib/dayreel-store";

const GOALS = [
  { days: 3, label: "3 days", desc: "Calm starter pace" },
  { days: 5, label: "5 days", desc: "Workweek rhythm" },
  { days: 7, label: "7 days", desc: "Daily streak" },
];

const REMINDERS = ["9:00 AM", "2:00 PM", "6:00 PM", "9:00 PM"];

function OnboardingContent() {
  const router = useRouter();
  const params = useSearchParams();
  const state = useDayReelState();
  const reduce = useReducedMotion();

  const allRoles = getAllRoles(state);
  const paramRole = params.get("role") as UserRoleId | null;
  const initialRole: UserRoleId =
    paramRole && allRoles.some((r) => r.id === paramRole)
      ? paramRole
      : state.role || "designer";

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [role, setRole] = useState<UserRoleId>(initialRole);
  const [addingCustom, setAddingCustom] = useState(false);
  const [customRoleName, setCustomRoleName] = useState("");
  const [roleSuggestOpen, setRoleSuggestOpen] = useState(false);
  const roleMatches = suggestRoles(customRoleName, 8);
  const [displayName, setDisplayName] = useState(state.displayName || "");
  const [handle, setHandle] = useState(state.handle || "");
  const [weeklyGoal, setWeeklyGoal] = useState(
    getRoleProfile(state, initialRole).defaultGoal || state.weeklyGoal || 5
  );
  const [reminderTime, setReminderTime] = useState(state.reminderTime || "6:00 PM");
  const [firstFrameTitle, setFirstFrameTitle] = useState("");

  const roleProfile = addingCustom && customRoleName.trim()
    ? buildCustomRoleProfile(customRoleName)
    : getRoleProfile(state, role);
  const progressPct = step === 4 ? 100 : (step / 3) * 100;

  const confirmCustomRole = () => {
    const clean = customRoleName.trim();
    if (!clean) return;
    const created = createCustomRole(clean);
    setRole(created.id);
    setWeeklyGoal(created.defaultGoal);
    setAddingCustom(false);
    setCustomRoleName("");
  };

  const handleContinueStep1 = () => {
    if (addingCustom && customRoleName.trim()) {
      const created = createCustomRole(customRoleName);
      setRole(created.id);
      setWeeklyGoal(created.defaultGoal);
      setAddingCustom(false);
    }
    setStep(2);
  };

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
    }, reduce ? 350 : 1050);
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[var(--dr-canvas)] px-5 py-6 text-[var(--dr-ink)] sm:px-8">
      {/* Header + Progress Bar */}
      <header className="mx-auto w-full max-w-[780px]">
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
              Skip to home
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
            Step {step} of 3 · {roleProfile.label}
          </p>
        )}
      </header>

      {/* Main Step Card */}
      <main className="mx-auto my-auto w-full max-w-[780px] py-8">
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
                  Pick your role in tech
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  Don&apos;t see your role? Add it below — we automatically tailor your dashboard, starters, tags, and recap card.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {allRoles.map((item) => {
                  const active = !addingCustom && role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAddingCustom(false);
                        setRole(item.id);
                        setWeeklyGoal(item.defaultGoal);
                      }}
                      aria-pressed={active}
                      className={`flex min-h-[68px] flex-col items-start justify-between rounded-2xl border px-4 py-3 text-left transition-[transform,background-color,border-color] duration-150 active:scale-[0.98] ${
                        active
                          ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)] text-[var(--dr-ink)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-display truncate text-[0.96875rem] font-bold text-[var(--dr-ink)]">
                          {item.label}
                        </span>
                        {active && (
                          <Check className="h-4 w-4 shrink-0 text-[var(--dr-primary)]" strokeWidth={2.5} />
                        )}
                      </div>
                      <span className="mt-0.5 text-[0.75rem] text-[var(--dr-ink-muted)]">
                        {item.isCustom ? "Custom role" : item.category}
                      </span>
                    </button>
                  );
                })}

                {/* Custom Role Trigger Tile */}
                <button
                  type="button"
                  onClick={() => setAddingCustom(true)}
                  aria-pressed={addingCustom}
                  className={`flex min-h-[68px] flex-col items-start justify-between rounded-2xl border border-dashed px-4 py-3 text-left transition-[transform,background-color,border-color] duration-150 active:scale-[0.98] ${
                    addingCustom
                      ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)] text-[var(--dr-ink)]"
                      : "border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-primary)] hover:text-[var(--dr-primary)]"
                  }`}
                >
                  <div className="flex w-full items-center gap-1.5 font-display text-[0.96875rem] font-bold text-[var(--dr-primary)]">
                    <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span>Enter your own role</span>
                  </div>
                  <span className="mt-0.5 text-[0.75rem] text-[var(--dr-ink-muted)]">
                    Tailored automatically
                  </span>
                </button>
              </div>

              {/* Inline Custom Role Input */}
              <AnimatePresence>
                {addingCustom && (
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-[var(--dr-primary)] bg-[var(--dr-surface)] p-4 sm:p-5"
                  >
                    <label
                      htmlFor="ob-custom-role"
                      className="mb-2 block text-[0.875rem] font-semibold text-[var(--dr-ink)]"
                    >
                      What role do you work in?
                    </label>
                    <div className="relative flex flex-col gap-2.5 sm:flex-row">
                      <div className="relative min-w-0 flex-1">
                        <input
                          id="ob-custom-role"
                          type="text"
                          autoFocus
                          maxLength={40}
                          value={customRoleName}
                          onFocus={() => setRoleSuggestOpen(true)}
                          onBlur={() => window.setTimeout(() => setRoleSuggestOpen(false), 150)}
                          onChange={(e) => {
                            setCustomRoleName(e.target.value);
                            setRoleSuggestOpen(true);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && customRoleName.trim()) {
                              e.preventDefault();
                              confirmCustomRole();
                            } else if (e.key === "Escape") {
                              setRoleSuggestOpen(false);
                            }
                          }}
                          placeholder="Type a role (e.g. photo, design, video, SRE)..."
                          className="min-h-[48px] w-full rounded-[8px] border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                        />
                        <AnimatePresence>
                          {roleSuggestOpen && (roleMatches.length > 0 || customRoleName.trim()) && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.14 }}
                              role="listbox"
                              aria-label="Suggested roles"
                              className="absolute left-0 right-0 z-30 mt-1.5 max-h-[240px] overflow-y-auto rounded-[10px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-1.5 shadow-[var(--dr-shadow-frame)]"
                            >
                              {roleMatches.map((suggestion) => (
                                <button
                                  key={suggestion}
                                  type="button"
                                  role="option"
                                  aria-selected={customRoleName.toLowerCase() === suggestion.toLowerCase()}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    const created = createCustomRole(suggestion);
                                    setRole(created.id);
                                    setWeeklyGoal(created.defaultGoal);
                                    setCustomRoleName("");
                                    setAddingCustom(false);
                                    setRoleSuggestOpen(false);
                                  }}
                                  className="flex min-h-[42px] w-full items-center justify-between rounded-[6px] px-3 text-left text-[0.875rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-primary-soft)] hover:text-[var(--dr-primary)]"
                                >
                                  <span>{suggestion}</span>
                                  <span className="text-[0.72rem] text-[var(--dr-ink-muted)]">
                                    Tailored tags
                                  </span>
                                </button>
                              ))}
                              {customRoleName.trim() &&
                                !roleMatches.some(
                                  (m) => m.toLowerCase() === customRoleName.trim().toLowerCase()
                                ) && (
                                  <button
                                    type="button"
                                    onMouseDown={(e) => {
                                      e.preventDefault();
                                      confirmCustomRole();
                                      setRoleSuggestOpen(false);
                                    }}
                                    className="mt-0.5 flex min-h-[42px] w-full items-center gap-1.5 rounded-[6px] border-t border-[var(--dr-border)] px-3 pt-1 text-left text-[0.875rem] font-semibold text-[var(--dr-primary)] hover:bg-[var(--dr-primary-soft)]"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                    Use &ldquo;{customRoleName.trim()}&rdquo;
                                  </button>
                                )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <button
                        type="button"
                        onClick={confirmCustomRole}
                        disabled={!customRoleName.trim()}
                        className="dr-btn-primary inline-flex min-h-[48px] w-full shrink-0 items-center justify-center px-6 text-[0.9375rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
                      >
                        Create role
                      </button>
                    </div>
                    {customRoleName.trim() && (
                      <div className="mt-3 space-y-2">
                        <p className="text-[0.8125rem] text-[var(--dr-ink-secondary)]">
                          Dashboard prompt preview:{" "}
                          <strong className="font-semibold text-[var(--dr-ink)]">
                            &ldquo;{buildCustomRoleProfile(customRoleName).dashboardHeading}?&rdquo;
                          </strong>
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {buildCustomRoleProfile(customRoleName).roleTags.slice(0, 6).map((t) => (
                            <span
                              key={t.label}
                              className="rounded-[6px] bg-[var(--dr-primary-soft)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--dr-primary)]"
                            >
                              {t.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <div>
                  <label htmlFor="ob-name" className="mb-1.5 block text-[0.875rem] font-medium">
                    Your name
                  </label>
                  <input
                    id="ob-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDisplayName(val);
                      if (!handle || handle === state.handle) {
                        setHandle(
                          val
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-|-$/g, "")
                            .slice(0, 20)
                        );
                      }
                    }}
                    placeholder="Taye Abolarin"
                    className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] focus:border-[var(--dr-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ob-handle" className="mb-1.5 block text-[0.875rem] font-medium">
                    Public reel link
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
                onClick={handleContinueStep1}
                className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold"
              >
                Continue as {roleProfile.shortLabel}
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
                  Pick a pace you can keep
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  Recommended for {roleProfile.label}:{" "}
                  <strong className="font-semibold text-[var(--dr-ink)]">
                    {roleProfile.defaultGoal} days a week
                  </strong>
                  . Change it anytime.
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
                  Daily reminder time (12-hour)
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
                    Two monthly streak freezes included:
                  </strong>{" "}
                  miss a busy day without losing momentum.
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
                  {roleProfile.dashboardHeading}?
                </h1>
                <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
                  One honest line to unlock your{" "}
                  <strong className="font-semibold text-[var(--dr-ink)]">
                    {roleProfile.label}
                  </strong>{" "}
                  dashboard — or skip and log later.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface)] p-5">
                <div className="mb-3 flex flex-wrap gap-2">
                  {roleProfile.quickStarters.map((starter) => (
                    <button
                      key={starter.label}
                      type="button"
                      onClick={() => setFirstFrameTitle(starter.title)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-3.5 text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--dr-primary)]" />
                      {starter.label}
                    </button>
                  ))}
                </div>

                <label htmlFor="ob-frame" className="sr-only">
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

                <button
                  type="button"
                  onClick={() => setFirstFrameTitle(roleProfile.sampleTitle)}
                  className="mt-3 text-[0.8125rem] font-medium text-[var(--dr-primary)] underline-offset-4 hover:underline"
                >
                  Use example: &ldquo;{roleProfile.sampleTitle}&rdquo;
                </button>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => finish(false)}
                  className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold sm:order-2 sm:flex-1"
                >
                  {firstFrameTitle.trim()
                    ? `Post ${roleProfile.noun} & open dashboard`
                    : `Open my ${roleProfile.shortLabel} dashboard`}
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
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  />
                </motion.svg>
              </div>
              <h1 className="font-display mt-6 text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-[-0.035em]">
                Ready for you, {displayName || "builder"}.
              </h1>
              <p className="mt-2.5 text-[1.0625rem] text-[var(--dr-ink-secondary)]">
                Opening your tailored {roleProfile.label} dashboard.
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-[var(--dr-canvas)]" />}>
      <OnboardingContent />
    </Suspense>
  );
}
