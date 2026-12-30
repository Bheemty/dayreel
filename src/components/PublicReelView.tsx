"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Link2, MessageSquare, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FrameDetailOverlay } from "@/components/FrameDetailOverlay";
import {
  computeCurrentStreak,
  DISCIPLINES,
  getFrameImages,
  getFrameNotes,
  getFrameTags,
  getRoleProfile,
  markSharedLink,
  togglePulse,
  useDayReelState,
  type Discipline,
} from "@/lib/dayreel-store";

export function PublicReelView({ routeHandle }: { routeHandle: string }) {
  const state = useDayReelState();
  const roleInfo = getRoleProfile(state, state.role);
  const [filter, setFilter] = useState<"All" | Discipline>("All");
  const [copied, setCopied] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const streak = computeCurrentStreak(state.streakDays);
  const displayHandle = routeHandle || state.handle || "taye";
  const frames =
    filter === "All"
      ? state.frames
      : state.frames.filter((f) => f.discipline === filter);
  const selectedFrame = selectedId
    ? state.frames.find((f) => f.id === selectedId) ?? null
    : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // clipboard fallback ignored
    }
    markSharedLink();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--dr-canvas)] text-[var(--dr-ink)]">
      <Navbar variant="subpage" />

      <main className="mx-auto w-full max-w-[1260px] px-5 pb-20 pt-10 sm:px-8 lg:pt-14">
        <header className="flex flex-col items-start justify-between gap-6 border-b border-[var(--dr-border)] pb-10 md:flex-row md:items-end">
          <div className="flex max-w-[64ch] items-start gap-4 sm:gap-5">
            {state.avatarUrl ? (
              <img
                src={state.avatarUrl}
                alt={state.displayName}
                className="h-16 w-16 shrink-0 rounded-full border-2 border-[var(--dr-border-strong)] object-cover sm:h-20 sm:w-20"
              />
            ) : null}
            <div>
              <p className="font-mono-num text-[0.875rem] text-[var(--dr-primary)]">
                dayreel.app/{displayHandle}
              </p>
              <h1 className="font-display mt-2 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--dr-ink)]">
                {state.displayName}
              </h1>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                {state.bio}
              </p>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-4 md:w-auto">
            <div className="border-r border-[var(--dr-border)] pr-5">
              <div className="font-mono-num text-[1.75rem] font-semibold leading-none text-[var(--dr-ink)]">
                {streak}
              </div>
              <div className="mt-1 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                day streak
              </div>
            </div>
            <div className="pr-2">
              <div className="font-mono-num text-[1.75rem] font-semibold leading-none text-[var(--dr-ink)]">
                {state.frames.length}
              </div>
              <div className="mt-1 text-[0.8125rem] text-[var(--dr-ink-muted)]">
                frames
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="dr-btn-secondary inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 text-[0.9375rem] font-semibold sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--dr-primary)]" strokeWidth={2.25} />
                  Copied link
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" strokeWidth={1.85} />
                  Copy reel link
                </>
              )}
            </button>
          </div>
        </header>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div className="dr-rail-scroll flex flex-nowrap gap-6 overflow-x-auto border-b border-[var(--dr-border)]">
            {(["All", ...DISCIPLINES] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative shrink-0 whitespace-nowrap pb-3 text-[0.9375rem] font-semibold transition-colors duration-150 ${
                    active
                      ? "text-[var(--dr-ink)]"
                      : "text-[var(--dr-ink-muted)] hover:text-[var(--dr-ink)]"
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.span
                      layoutId="pub-filter-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[var(--dr-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <Link
            href="/app"
            className="inline-flex min-h-[44px] items-center text-[0.9375rem] font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
          >
            Add a new frame
          </Link>
        </div>

        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
          {frames.map((frame) => {
            const gallery = getFrameImages(frame);
            return (
              <article
                id={frame.id}
                key={frame.id}
                className="dr-frame-card flex flex-col overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(frame.id)}
                  className="relative w-full text-left"
                >
                  {gallery[0] ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--dr-surface-tint)]">
                      <img
                        src={gallery[0]}
                        alt={frame.title}
                        loading="lazy"
                        decoding="async"
                        className="dr-frame-img h-full w-full object-cover"
                      />
                      {gallery.length > 1 && (
                        <span className="font-mono-num absolute bottom-3 right-3 rounded-full bg-[var(--dr-ink)] px-2.5 py-1 text-[0.75rem] font-semibold text-[var(--dr-canvas)] opacity-90">
                          {gallery.length} photos
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[var(--dr-primary-soft)] p-6">
                      <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-secondary)]">
                        Day {frame.dayNumber}
                      </span>
                      <p className="font-editorial text-[1.75rem] italic leading-[1.15] text-[var(--dr-ink)]">
                        {frame.title}
                      </p>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                      <div className="flex flex-wrap gap-1.5">
                        {getFrameTags(frame, roleInfo).map((tg) => (
                          <span
                            key={tg}
                            className="rounded-[4px] bg-[var(--dr-primary-soft)] px-2 py-0.5 text-[0.72rem] font-semibold text-[var(--dr-primary)]"
                          >
                            {tg}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">
                        Day {frame.dayNumber}
                      </span>
                    </div>
                    <h2 className="font-display mt-2 text-[1.0625rem] font-bold leading-[1.3] text-[var(--dr-ink)]">
                      <button
                        type="button"
                        onClick={() => setSelectedId(frame.id)}
                        className="text-left hover:underline underline-offset-4"
                      >
                        {frame.title}
                      </button>
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-[0.875rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
                      {frame.note}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--dr-border)] pt-3 text-[0.8125rem]">
                    <span className="text-[var(--dr-ink-muted)]">{frame.timestamp}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedId(frame.id)}
                        aria-label={`Open ${getFrameNotes(frame).length} notes for ${frame.title}`}
                        className="inline-flex min-h-[44px] min-w-[48px] items-center justify-center gap-1.5 rounded-full border border-[var(--dr-border)] px-3 text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.9} />
                        <span className="font-mono-num">{getFrameNotes(frame).length}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePulse(frame.id)}
                        aria-pressed={frame.pulsedByMe}
                        className={`inline-flex min-h-[44px] min-w-[52px] items-center justify-center gap-1.5 rounded-full border px-3.5 font-medium ${
                          frame.pulsedByMe
                            ? "border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] text-[var(--dr-pulse-text)]"
                            : "border-[var(--dr-border)] text-[var(--dr-ink-secondary)]"
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" strokeWidth={1.9} />
                        <span className="font-mono-num">{frame.pulses}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <FrameDetailOverlay
        frame={selectedFrame}
        allFrames={frames}
        onClose={() => setSelectedId(null)}
        onSelectFrame={(f) => setSelectedId(f.id)}
      />
    </div>
  );
}
