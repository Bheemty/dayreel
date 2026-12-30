"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, Check, ExternalLink, LogOut, Trash2, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import {
  DAYREEL_PLANS,
  deleteAccount,
  getAllRoles,
  getRoleProfile,
  REMINDER_OPTIONS_12H,
  setDayReelPlan,
  signOutAccount,
  updateProfile,
  useDayReelState,
  type DayReelPlan,
  type UserRoleId,
} from "@/lib/dayreel-store";

export default function ProfilePage() {
  const router = useRouter();
  const state = useDayReelState();
  const allRoles = getAllRoles(state);
  const fileRef = useRef<HTMLInputElement>(null);

  const [displayName, setDisplayName] = useState(state.displayName);
  const [handle, setHandle] = useState(state.handle);
  const [bio, setBio] = useState(state.bio);
  const [role, setRole] = useState<UserRoleId>(state.role);
  const [weeklyGoal, setWeeklyGoal] = useState(state.weeklyGoal);
  const [reminderTime, setReminderTime] = useState(state.reminderTime);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const initials = (displayName || "D")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateProfile({ avatarUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const roleChanged = role !== state.role;
    const nextRoleInfo = getRoleProfile(state, role);
    updateProfile({
      displayName: displayName.trim() || state.displayName,
      handle,
      bio: roleChanged && bio === state.bio && nextRoleInfo ? nextRoleInfo.tagline : bio,
      role,
      weeklyGoal: roleChanged && nextRoleInfo ? nextRoleInfo.defaultGoal : weeklyGoal,
      reminderTime,
    });
    if (roleChanged && nextRoleInfo) {
      setBio(nextRoleInfo.tagline);
      setWeeklyGoal(nextRoleInfo.defaultGoal);
    }
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  const handleSignOut = () => {
    signOutAccount();
    router.push("/login");
  };

  const handleDelete = () => {
    deleteAccount();
    router.push("/");
  };

  return (
    <AppShell>
      <main className="mx-auto max-w-[920px] space-y-8">
        <header className="border-b border-[var(--dr-border)] pb-6">
          <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
            Profile & settings
          </h1>
          <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
            Update your photo, role, daily reminder time, circle, and account preferences.
          </p>
        </header>

        {/* Profile Photo Card */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--dr-border-strong)] bg-[var(--dr-primary-soft)] font-display text-[1.5rem] font-extrabold text-[var(--dr-primary)]">
              {state.avatarUrl ? (
                <img
                  src={state.avatarUrl}
                  alt={state.displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div>
              <h2 className="font-display text-[1.1875rem] font-bold">
                {state.displayName}
              </h2>
              <p className="font-mono-num text-[0.875rem] text-[var(--dr-ink-muted)]">
                dayreel.app/{state.handle}
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              id="avatar-upload"
              onChange={handleAvatarUpload}
              className="sr-only"
            />
            <label
              htmlFor="avatar-upload"
              className="dr-btn-secondary inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 px-5 text-[0.875rem] font-semibold"
            >
              <Camera className="h-4 w-4" />
              Upload photo
            </label>
            {state.avatarUrl && (
              <button
                type="button"
                onClick={() => {
                  updateProfile({ avatarUrl: undefined });
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full px-4 text-[0.875rem] font-medium text-[var(--dr-pulse-text)] hover:bg-[var(--dr-pulse-soft)]"
              >
                Remove
              </button>
            )}
          </div>
        </section>

        {/* Editable Details Form */}
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6"
        >
          <h2 className="font-display text-[1.25rem] font-bold">
            Personal details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-name" className="mb-1.5 block text-[0.875rem] font-medium">
                Display name
              </label>
              <input
                id="pf-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="pf-handle" className="mb-1.5 block text-[0.875rem] font-medium">
                Public handle
              </label>
              <div className="flex min-h-[48px] items-center rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus-within:border-[var(--dr-primary)]">
                <span className="font-mono-num shrink-0 text-[0.875rem] text-[var(--dr-ink-muted)]">
                  @
                </span>
                <input
                  id="pf-handle"
                  type="text"
                  maxLength={24}
                  value={handle}
                  onChange={(e) =>
                    setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))
                  }
                  className="font-mono-num w-full bg-transparent text-[0.9375rem] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="pf-bio" className="mb-1.5 block text-[0.875rem] font-medium">
              Short bio
            </label>
            <textarea
              id="pf-bio"
              rows={2}
              maxLength={200}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full resize-none rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 py-3 focus:border-[var(--dr-primary)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-role" className="mb-1.5 block text-[0.875rem] font-medium">
                Craft / Role
              </label>
              <select
                id="pf-role"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRoleId)}
                className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              >
                {allRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}{r.isCustom ? " (Custom)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="pf-goal" className="mb-1.5 block text-[0.875rem] font-medium">
                Weekly check-in goal
              </label>
              <select
                id="pf-goal"
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              >
                <option value={3}>3 days per week</option>
                <option value={4}>4 days per week</option>
                <option value={5}>5 days per week</option>
                <option value={6}>6 days per week</option>
                <option value={7}>Every day (7 days)</option>
              </select>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-[0.875rem] font-medium">
              Daily reminder time (12-hour)
            </span>
            <div className="flex flex-wrap gap-2">
              {REMINDER_OPTIONS_12H.map((t) => {
                const active = reminderTime === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setReminderTime(t)}
                    aria-pressed={active}
                    className={`font-mono-num min-h-[44px] rounded-full border px-4 text-[0.875rem] font-semibold transition-colors ${
                      active
                        ? "border-[var(--dr-ink)] bg-[var(--dr-ink)] text-[var(--dr-canvas)]"
                        : "border-[var(--dr-border)] bg-[var(--dr-canvas)] text-[var(--dr-ink-secondary)]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 border-t border-[var(--dr-border)] pt-5 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="dr-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-7 text-[0.9375rem] font-semibold"
            >
              {saved ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                  Dashboard updated
                </>
              ) : (
                "Save & update dashboard"
              )}
            </button>
            <Link
              href={`/u/${state.handle}`}
              className="dr-btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 px-6 text-[0.9375rem] font-semibold"
            >
              Preview public reel
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </form>

        {/* Circle Quick Card */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--dr-primary-soft)] text-[var(--dr-primary)]">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-[1.125rem] font-bold">
                Accountability circle ({state.circleMembers.length})
              </h2>
              <p className="text-[0.9375rem] text-[var(--dr-ink-secondary)]">
                Add or remove peers and copy your private invite link.
              </p>
            </div>
          </div>
          <Link
            href="/app/circle"
            className="dr-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center px-5 text-[0.875rem] font-semibold sm:w-auto"
          >
            Manage circle
          </Link>
        </section>

        {/* Subscription Plan Preview Card */}
        <section className="space-y-4 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-[1.1875rem] font-bold">
                Subscription plan
              </h2>
              <p className="mt-1 text-[0.875rem] text-[var(--dr-ink-secondary)]">
                Switch plans locally to preview Free limits versus Pro &amp; Circle features.
              </p>
            </div>
            <span className="font-mono-num rounded-full bg-[var(--dr-primary-soft)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--dr-primary)]">
              Current: {DAYREEL_PLANS[state.plan].name}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {(["free", "pro", "circle"] as DayReelPlan[]).map((key) => {
              const p = DAYREEL_PLANS[key];
              const active = state.plan === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDayReelPlan(key)}
                  aria-pressed={active}
                  className={`flex flex-col items-start justify-between gap-2.5 rounded-2xl border p-4 text-left transition-colors ${
                    active
                      ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)]"
                      : "border-[var(--dr-border)] bg-[var(--dr-canvas)] hover:border-[var(--dr-border-strong)]"
                  }`}
                >
                  <div>
                    <div className="font-display text-[1.0625rem] font-bold text-[var(--dr-ink)]">
                      {p.name}
                    </div>
                    <div className="font-mono-num mt-0.5 text-[0.9375rem] font-semibold text-[var(--dr-primary)]">
                      ₦{p.ngn.toLocaleString("en-NG")}/mo · ${p.usd}
                    </div>
                    <p className="mt-2 text-[0.8125rem] leading-[1.45] text-[var(--dr-ink-secondary)]">
                      {p.summary}
                    </p>
                  </div>
                  <span className="text-[0.75rem] font-semibold text-[var(--dr-primary)]">
                    {active ? "Active preview ✓" : "Preview tier"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Account & Website Escape Route */}
        <section className="space-y-4 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6">
          <h2 className="font-display text-[1.1875rem] font-bold">
            Account
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-medium text-[var(--dr-ink)]">
                DayReel marketing website
              </div>
              <p className="text-[0.875rem] text-[var(--dr-ink-secondary)]">
                Open the public overview page without signing out.
              </p>
            </div>
            <Link
              href="/"
              className="dr-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 text-[0.875rem] font-semibold"
            >
              Visit website
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--dr-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-medium text-[var(--dr-ink)]">
                Session
              </div>
              <p className="text-[0.875rem] text-[var(--dr-ink-secondary)]">
                {state.currentEmail || "Guest preview session"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="dr-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 text-[0.875rem] font-semibold"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--dr-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-medium text-[var(--dr-pulse-text)]">
                Delete account
              </div>
              <p className="text-[0.875rem] text-[var(--dr-ink-secondary)]">
                Clears your local profile, uploaded items, and streak progress.
              </p>
            </div>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] px-5 text-[0.875rem] font-semibold text-[var(--dr-pulse-text)]"
              >
                <Trash2 className="h-4 w-4" />
                Delete account
              </button>
            ) : (
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="dr-btn-secondary inline-flex min-h-[46px] items-center justify-center px-5 text-[0.875rem] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--dr-pulse)] px-5 text-[0.875rem] font-semibold text-[var(--dr-canvas)]"
                >
                  Confirm delete
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
