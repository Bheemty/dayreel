"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ImagePlus, MessageSquare, Plus, Sparkles, Trash2 } from "lucide-react";
import { FrameDetailOverlay } from "@/components/FrameDetailOverlay";
import {
  addFrame,
  deleteFrame,
  DISCIPLINES,
  getFrameImages,
  getFrameNotes,
  getFrameTags,
  getRoleProfile,
  togglePulse,
  useDayReelState,
  type Discipline,
  type ReelFrame,
} from "@/lib/dayreel-store";

export function LivingReel() {
  const state = useDayReelState();
  const roleInfo = getRoleProfile(state, state.role);
  const reduce = useReducedMotion();

  const [filter, setFilter] = useState<"All" | Discipline>("All");
  const [title, setTitle] = useState("");
  const [discipline, setDiscipline] = useState<Discipline>("UI");
  const [previewImg, setPreviewImg] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);
  const [selectedFrame, setSelectedFrame] = useState<ReelFrame | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const visibleFrames =
    filter === "All"
      ? state.frames
      : state.frames.filter((f) => f.discipline === filter);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPreviewImg(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = title.trim();
    if (!cleaned) return;
    const tintMap: Record<Discipline, ReelFrame["tint"]> = {
      UI: "cobalt",
      Code: "slate",
      Sketch: "ivory",
      Ship: "coral",
      Study: "ivory",
      Data: "cobalt",
      Write: "ivory",
    };
    addFrame({
      title: cleaned,
      discipline,
      tags: [discipline],
      image: previewImg,
      tint: tintMap[discipline],
    });
    setTitle("");
    setPreviewImg(undefined);
    if (fileRef.current) fileRef.current.value = "";
    setFilter("All");
    setToast("Frame added to your living reel.");
  };

  const liveSelected = selectedFrame
    ? state.frames.find((f) => f.id === selectedFrame.id) ?? null
    : null;

  return (
    <section
      id="reel"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Theme-aware Living Reel — crisp ivory in light mode, matte obsidian in dark mode */}
      <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-[var(--dr-border)] pb-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[var(--dr-ink)]">
            The living reel
          </h2>
          <p className="mt-2.5 max-w-[52ch] text-[1rem] text-[var(--dr-ink-secondary)]">
            One chronological stream of designs, code drops, sketches, and shipped notes — click any frame for its full story and notes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter reel by discipline"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {(["All", ...DISCIPLINES] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`relative pb-2 text-[0.9rem] font-semibold transition-colors ${
                  active
                    ? "text-[var(--dr-ink)]"
                    : "text-[var(--dr-ink-muted)] hover:text-[var(--dr-ink)]"
                }`}
              >
                {tab}
                {active && (
                  <motion.span
                    layoutId="reel-filter-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--dr-primary)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
        {visibleFrames.map((frame) => {
          const gallery = getFrameImages(frame);
          return (
            <article key={frame.id} className="dr-frame-card flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedFrame(frame)}
                className="relative w-full overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] text-left focus-visible:outline-offset-[-2px]"
              >
                {gallery[0] ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={gallery[0]}
                      alt={frame.title}
                      loading="lazy"
                      decoding="async"
                      className="dr-frame-img h-full w-full object-cover"
                    />
                    {gallery.length > 1 && (
                      <span className="font-mono-num absolute bottom-3 right-3 rounded-[4px] bg-[var(--dr-ink)]/88 px-2 py-0.5 text-[0.72rem] font-semibold text-[var(--dr-canvas)]">
                        {gallery.length} photos
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[var(--dr-primary-soft)] p-6">
                    <span className="font-mono-num text-[0.8125rem] text-[var(--dr-primary)]">
                      Day {frame.dayNumber}
                    </span>
                    <p className="font-editorial text-[1.75rem] italic leading-[1.14] text-[var(--dr-ink)]">
                      {frame.title}
                    </p>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between gap-3 pt-3.5">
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
                  <h3 className="font-display mt-2 text-[1.125rem] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--dr-ink)]">
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(frame)}
                      className="text-left underline-offset-4 hover:underline"
                    >
                      {frame.title}
                    </button>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[0.9rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
                    {frame.note}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--dr-border)] pt-3 text-[0.8125rem]">
                  <span className="text-[var(--dr-ink-muted)]">{frame.timestamp}</span>
                  <div className="flex items-center gap-1.5">
                    {frame.isUserCreated && (
                      <button
                        type="button"
                        onClick={() => deleteFrame(frame.id)}
                        aria-label="Delete frame"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] text-[var(--dr-ink-muted)] hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(frame)}
                      aria-label={`Open ${getFrameNotes(frame).length} notes for ${frame.title}`}
                      className="inline-flex min-h-[38px] min-w-[44px] items-center justify-center gap-1.5 rounded-[6px] border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-2.5 text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span className="font-mono-num">{getFrameNotes(frame).length}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePulse(frame.id)}
                      aria-pressed={frame.pulsedByMe}
                      aria-label={`${frame.pulsedByMe ? "Remove pulse from" : "Send pulse to"} ${frame.title}`}
                      className={`inline-flex min-h-[38px] min-w-[48px] items-center justify-center gap-1.5 rounded-[6px] border px-2.5 font-medium transition-colors ${
                        frame.pulsedByMe
                          ? "border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] text-[var(--dr-pulse-text)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-canvas)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)]"
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span className="font-mono-num">{frame.pulses}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Slim Inline Quick Drop Strip */}
      <div
        id="drop-bar"
        className="mt-16 scroll-mt-24 border-t border-[var(--dr-border)] pt-10"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-[1.375rem] font-bold tracking-[-0.025em] text-[var(--dr-ink)]">
            Add a frame to test the reel
          </h3>
          <span className="text-[0.875rem] text-[var(--dr-ink-muted)]">
            Saves locally to your browser
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="quick-drop-input" className="sr-only">
              What did you finish today?
            </label>
            <input
              id="quick-drop-input"
              type="text"
              maxLength={140}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What did you build or learn today? One honest line..."
              className="min-h-[48px] min-w-0 flex-1 rounded-[8px] border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
            />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="sr-only"
              id="quick-drop-file"
            />
            <label
              htmlFor="quick-drop-file"
              className="dr-btn-secondary inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 px-4 text-[0.875rem] font-medium sm:w-auto"
            >
              <ImagePlus className="h-4 w-4" />
              {previewImg ? "Photo ready" : "Attach photo"}
            </label>
            <button
              type="submit"
              disabled={!title.trim()}
              className="dr-btn-primary inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 px-6 text-[0.9375rem] font-semibold disabled:opacity-45 sm:w-auto"
            >
              <Plus className="h-4 w-4" strokeWidth={2.25} />
              Drop frame
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DISCIPLINES.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setDiscipline(tag)}
                className={`rounded-[6px] border px-3 py-1.5 text-[0.8125rem] font-medium transition-colors ${
                  discipline === tag
                    ? "border-[var(--dr-primary)] bg-[var(--dr-primary-soft)] text-[var(--dr-primary)]"
                    : "border-[var(--dr-border)] bg-transparent text-[var(--dr-ink-muted)] hover:text-[var(--dr-ink)]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {toast && (
              <motion.p
                role="status"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[0.875rem] font-medium text-[var(--dr-primary)]"
              >
                {toast}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>

      <FrameDetailOverlay
        frame={liveSelected}
        allFrames={visibleFrames}
        onClose={() => setSelectedFrame(null)}
        onSelectFrame={(f) => setSelectedFrame(f)}
      />
    </section>
  );
}
