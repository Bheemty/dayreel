"use client";

import { useState } from "react";
import { Check, Link2, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  addCircleMember,
  removeCircleMember,
  useDayReelState,
} from "@/lib/dayreel-store";

export default function CirclePage() {
  const state = useDayReelState();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addCircleMember({ name, handle, role });
    if (!res.ok) {
      setError(res.error ?? "Unable to add member.");
      return;
    }
    setError(null);
    setName("");
    setHandle("");
    setRole("");
  };

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/signup?circle=${state.handle}`
      );
    } catch {
      // clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const doneCount = state.circleMembers.filter((m) => m.checkedInToday).length;

  return (
    <AppShell>
      <main className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 [&>*]:min-w-0">
        <div className="space-y-6 lg:col-span-8">
          <header className="flex flex-col items-start justify-between gap-4 border-b border-[var(--dr-border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
                Accountability circle
              </h1>
              <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
                Keep a small group of teammates, designers, engineers, or peers shipping together.
              </p>
            </div>
            <button
              type="button"
              onClick={copyInvite}
              className="dr-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 text-[0.875rem] font-semibold sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--dr-primary)]" />
                  Invite link copied
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  Copy invite link
                </>
              )}
            </button>
          </header>

          <div className="grid grid-cols-2 gap-4 sm:max-w-[340px]">
            <div className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface)] p-4">
              <div className="text-[1.75rem] font-semibold leading-none">
                <AnimatedCounter value={state.circleMembers.length} />
              </div>
              <div className="mt-1 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                members
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface)] p-4">
              <div className="text-[1.75rem] font-semibold leading-none text-[var(--dr-primary)]">
                <AnimatedCounter value={doneCount} />
              </div>
              <div className="mt-1 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                checked in today
              </div>
            </div>
          </div>

          <ul className="divide-y divide-[var(--dr-border)] rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] px-5 sm:px-6">
            {state.circleMembers.length === 0 ? (
              <li className="py-12 text-center text-[0.9375rem] text-[var(--dr-ink-muted)]">
                Your circle is empty. Add someone on the right to stay accountable.
              </li>
            ) : (
              state.circleMembers.map((m) => {
                const initials = m.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((p) => p[0]?.toUpperCase() ?? "")
                  .join("");
                return (
                  <li
                    key={m.handle}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--dr-primary-soft)] font-display text-[0.9rem] font-extrabold text-[var(--dr-primary)]">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-[1rem] font-bold text-[var(--dr-ink)]">
                            {m.name}
                          </span>
                          <span className="font-mono-num text-[0.75rem] text-[var(--dr-ink-muted)]">
                            @{m.handle}
                          </span>
                        </div>
                        <p className="truncate text-[0.875rem] text-[var(--dr-ink-secondary)]">
                          {m.role} · {m.lastNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="text-right">
                        <div className="font-mono-num text-[0.9375rem] font-semibold text-[var(--dr-primary)]">
                          {m.streak}d
                        </div>
                        <div className="text-[0.75rem] text-[var(--dr-ink-muted)]">
                          {m.checkedInToday ? "Done" : "Pending"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCircleMember(m.handle)}
                        aria-label={`Remove ${m.name} from circle`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--dr-ink-muted)] hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })
            )}
          </ul>
        </div>

        {/* Add Member Form */}
        <aside className="lg:col-span-4">
          <form
            onSubmit={handleAdd}
            className="space-y-4 rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6"
          >
            <h2 className="font-display text-[1.1875rem] font-bold">
              Add a member
            </h2>
            <div>
              <label htmlFor="cm-name" className="mb-1.5 block text-[0.875rem] font-medium">
                Full name
              </label>
              <input
                id="cm-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Chidi Okonkwo"
                className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cm-handle" className="mb-1.5 block text-[0.875rem] font-medium">
                Handle
              </label>
              <input
                id="cm-handle"
                type="text"
                value={handle}
                onChange={(e) => {
                  setHandle(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. chidi"
                className="font-mono-num min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cm-role" className="mb-1.5 block text-[0.875rem] font-medium">
                Role (optional)
              </label>
              <input
                id="cm-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Developer, Designer, Analyst..."
                className="min-h-[48px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-[var(--dr-pulse-soft)] px-3.5 py-2.5 text-[0.875rem] font-medium text-[var(--dr-pulse-text)]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="dr-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 text-[0.9375rem] font-semibold"
            >
              <Plus className="h-4 w-4" strokeWidth={2.25} />
              Add to circle
            </button>
          </form>
        </aside>
      </main>
    </AppShell>
  );
}
