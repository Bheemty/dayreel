"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Search, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FrameDetailOverlay } from "@/components/FrameDetailOverlay";
import {
  ALL_DISCIPLINES,
  deleteFrame,
  getFrameImages,
  getFrameTags,
  getRoleProfile,
  getRoleTagLabel,
  useDayReelState,
  type Discipline,
} from "@/lib/dayreel-store";

export default function LibraryPage() {
  const state = useDayReelState();
  const roleInfo = getRoleProfile(state, state.role);

  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "photos" | "notes">("all");
  const [tag, setTag] = useState<"All" | Discipline>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = state.frames.filter((f) => {
    if (kind === "photos" && !f.image) return false;
    if (kind === "notes" && f.image) return false;
    if (tag !== "All" && f.discipline !== tag) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        f.title.toLowerCase().includes(q) ||
        f.note.toLowerCase().includes(q) ||
        f.discipline.toLowerCase().includes(q) ||
        (f.tagLabel && f.tagLabel.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const liveSelected = selectedId
    ? state.frames.find((f) => f.id === selectedId) ?? null
    : null;

  return (
    <AppShell>
      <main className="space-y-7">
        <header className="flex flex-col items-start justify-between gap-4 border-b border-[var(--dr-border)] pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
              Library
            </h1>
            <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
              Searchable archive of your {roleInfo.label.toLowerCase()} logs, screenshots, and notes.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <div className="text-[1.75rem] font-semibold leading-none text-[var(--dr-ink)]">
                <AnimatedCounter value={filtered.length} />
              </div>
              <div className="mt-1 text-[0.75rem] text-[var(--dr-ink-muted)]">
                showing
              </div>
            </div>
            <div>
              <div className="text-[1.75rem] font-semibold leading-none text-[var(--dr-primary)]">
                <AnimatedCounter value={state.frames.filter((f) => Boolean(f.image)).length} />
              </div>
              <div className="mt-1 text-[0.75rem] text-[var(--dr-ink-muted)]">
                photos
              </div>
            </div>
          </div>
        </header>

        {/* Search & Filter Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-[420px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dr-ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, notes, or tags..."
              className="min-h-[48px] w-full rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] pl-11 pr-4 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
            />
          </div>

          <div className="grid w-full grid-cols-3 items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 sm:inline-flex sm:w-auto sm:self-start">
            {(
              [
                { id: "all", label: "All" },
                { id: "photos", label: "Photos" },
                { id: "notes", label: "Notes" },
              ] as const
            ).map((opt) => {
              const active = kind === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setKind(opt.id)}
                  className={`relative flex min-h-[40px] w-full items-center justify-center rounded-full px-4 text-[0.875rem] font-semibold transition-colors sm:w-auto ${
                    active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="library-kind-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--dr-ink)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rounded Role-Labeled Discipline Pills */}
        <div className="flex flex-wrap gap-2">
          {(["All", ...ALL_DISCIPLINES] as const).map((t) => {
            const active = tag === t;
            const display = t === "All" ? "All" : getRoleTagLabel(roleInfo, t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`min-h-[42px] rounded-full px-4 text-[0.875rem] font-semibold transition-colors ${
                  active
                    ? "bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]"
                    : "border border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                }`}
              >
                {display}
              </button>
            );
          })}
        </div>

        {/* Media Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-6 py-16 text-center">
            <p className="font-display text-[1.25rem] font-bold">
              Nothing matches your filter yet
            </p>
            <p className="mt-2 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
              Try clearing your search or drop a new frame from the Feed page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {filtered.map((frame) => {
              const gallery = getFrameImages(frame);
              return (
              <article
                key={frame.id}
                className="dr-frame-card flex flex-col overflow-hidden rounded-[20px] border border-[var(--dr-border)] bg-[var(--dr-surface)]"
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
                    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[var(--dr-primary-soft)] p-5">
                      <span className="font-mono-num text-[0.75rem] text-[var(--dr-ink-secondary)]">
                        Day {frame.dayNumber}
                      </span>
                      <p className="font-editorial text-[1.65rem] italic leading-[1.15] text-[var(--dr-ink)]">
                        {frame.title}
                      </p>
                    </div>
                  )}
                </button>
                <div className="flex items-center justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-1">
                      {getFrameTags(frame, roleInfo).map((tg) => (
                        <span
                          key={tg}
                          className="rounded-[4px] bg-[var(--dr-primary-soft)] px-1.5 py-0.5 text-[0.68rem] font-semibold text-[var(--dr-primary)]"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                    <h2 className="font-display truncate text-[0.96875rem] font-bold">
                      {frame.title}
                    </h2>
                  </div>
                  {frame.isUserCreated && (
                    <button
                      type="button"
                      onClick={() => deleteFrame(frame.id)}
                      aria-label="Delete item"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--dr-ink-muted)] hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </article>
              );
            })}
          </div>
        )}

        <FrameDetailOverlay
          frame={liveSelected}
          allFrames={filtered}
          onClose={() => setSelectedId(null)}
          onSelectFrame={(f) => setSelectedId(f.id)}
        />
      </main>
    </AppShell>
  );
}
