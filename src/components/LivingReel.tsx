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
  togglePulse,
  useDayReelState,
  type Discipline,
  type ReelFrame,
} from "@/lib/dayreel-store";

const TINT_BG: Record<ReelFrame["tint"], string> = {
  ivory: "var(--dr-surface-tint)",
  cobalt: "var(--dr-primary-soft)",
  coral: "var(--dr-pulse-soft)",
  slate: "var(--dr-border)",
};

export function LivingReel() {
  const state = useDayReelState();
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
      className="mx-auto w-full max-w-[1320px] scroll-mt-20 px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
    >
      {/* Inline Quick Drop Bar */}
      <motion.div
        id="drop-bar"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto mb-14 max-w-[820px] scroll-mt-24 border-y border-[var(--dr-border)] py-7 sm:mb-16 sm:py-8"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.03em] text-[var(--dr-ink)]">
            Drop a frame right now
          </h2>
          <span className="text-[0.875rem] text-[var(--dr-ink-muted)]">
            Saves locally to your reel and streak
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="quick-drop-input" className="sr-only">
              What did you build or learn today?
            </label>
            <input
              id="quick-drop-input"
              type="text"
              maxLength={140}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What did you finish today? One honest line..."
              className="min-h-[50px] min-w-0 flex-1 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-5 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] transition-[border-color] duration-150 focus:border-[var(--dr-primary)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!title.trim()}
              className="dr-btn-primary inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 px-6 text-[0.96875rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            >
              <Plus className="h-4 w-4" strokeWidth={2.25} />
              Drop frame
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="grid grid-cols-5 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2" role="group" aria-label="Discipline tag">
              {DISCIPLINES.map((tag) => {
                const active = discipline === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setDiscipline(tag)}
                    className={`min-h-[44px] rounded-full px-2 text-[0.8125rem] font-medium transition-[background-color,color,border-color,transform] duration-150 active:scale-95 sm:px-4 sm:text-[0.875rem] ${
                      active
                        ? "bg-[var(--dr-ink)] text-[var(--dr-canvas)]"
                        : "border border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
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
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 py-2 text-[0.875rem] font-medium text-[var(--dr-ink)] transition-colors duration-150 hover:bg-[var(--dr-surface-tint)] sm:w-auto"
              >
                <ImagePlus className="h-4 w-4" strokeWidth={1.75} />
                {previewImg ? "Change image" : "Attach photo"}
              </label>
              {previewImg && (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewImg(undefined);
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  aria-label="Remove attached photo"
                  className="min-h-[44px] w-full rounded-full px-4 text-[0.8125rem] font-medium text-[var(--dr-pulse-text)] underline-offset-4 hover:underline sm:w-auto"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {previewImg && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="flex items-center gap-3 pt-1"
              >
                <img
                  src={previewImg}
                  alt="Preview of image to attach"
                  className="h-14 w-14 rounded-xl border border-[var(--dr-border)] object-cover"
                />
                <span className="text-[0.875rem] text-[var(--dr-ink-secondary)]">
                  Ready to attach with your next frame.
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {toast && (
              <motion.p
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-[0.875rem] font-medium text-[var(--dr-primary)]"
              >
                {toast}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </motion.div>

      {/* Living Reel Header & Discipline Filter */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.46, ease: [0.23, 1, 0.32, 1] }}
        className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
            The living reel
          </h2>
          <p className="mt-3 max-w-[56ch] text-[1.0625rem] text-[var(--dr-ink-secondary)]">
            A calm chronological archive across UI, code, sketches, ships, and study notes. Sample frames stay shown until you log your own.
          </p>
        </div>

        {/* Fully rounded auto-width pills on mobile; unified rounded-full capsule track on sm+ */}
        <div
          role="tablist"
          aria-label="Filter reel by discipline"
          className="flex flex-wrap items-center gap-2 sm:rounded-full sm:border sm:border-[var(--dr-border)] sm:bg-[var(--dr-surface)] sm:p-1"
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
                className={`relative inline-flex min-h-[44px] w-auto items-center justify-center rounded-full px-5 py-2 text-[0.875rem] font-semibold transition-colors duration-150 ${
                  active
                    ? "text-[var(--dr-primary-ink)]"
                    : "border border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)] sm:border-transparent sm:bg-transparent"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="reel-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--dr-primary)]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{tab}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Asymmetric Contact-Sheet Grid (minmax(0, 1fr) safe) */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0"
      >
        <AnimatePresence mode="popLayout">
            {visibleFrames.map((frame, idx) => {
              const gallery = getFrameImages(frame);
              return (
            <motion.article
              layout
              key={frame.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.34,
                delay: Math.min(idx * 0.03, 0.18),
                ease: [0.23, 1, 0.32, 1],
              }}
              className="dr-frame-card group flex flex-col overflow-hidden rounded-[20px] border border-[var(--dr-border)] bg-[var(--dr-surface)] shadow-[var(--dr-shadow-float)]"
            >
              <button
                type="button"
                onClick={() => setSelectedFrame(frame)}
                className="relative w-full overflow-hidden text-left focus-visible:outline-offset-[-2px]"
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
                  <div
                    className="flex aspect-[4/3] w-full flex-col justify-between p-6"
                    style={{ backgroundColor: TINT_BG[frame.tint] }}
                  >
                    <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-secondary)]">
                      Day {frame.dayNumber}
                    </span>
                    <p className="font-editorial text-[1.85rem] italic leading-[1.15] text-[var(--dr-ink)]">
                      {frame.title}
                    </p>
                  </div>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                    <span className="font-medium text-[var(--dr-primary)]">
                      {frame.discipline}
                    </span>
                    <span className="font-mono-num text-[var(--dr-ink-muted)]">
                      Day {frame.dayNumber}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-[1.125rem] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--dr-ink)]">
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(frame)}
                      className="text-left hover:underline underline-offset-4"
                    >
                      {frame.title}
                    </button>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.9375rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
                    {frame.note}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--dr-border)] pt-3.5 text-[0.8125rem]">
                  <span className="text-[var(--dr-ink-muted)]">
                    {frame.timestamp}
                  </span>
                  <div className="flex items-center gap-2">
                    {frame.isUserCreated && (
                      <button
                        type="button"
                        onClick={() => deleteFrame(frame.id)}
                        aria-label="Delete frame"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--dr-ink-muted)] transition-colors duration-150 hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedFrame(frame)}
                      aria-label={`Open ${getFrameNotes(frame).length} notes for ${frame.title}`}
                      className="inline-flex min-h-[44px] min-w-[48px] items-center justify-center gap-1.5 rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] px-3 text-[var(--dr-ink-secondary)] transition-colors duration-150 hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span className="font-mono-num">{getFrameNotes(frame).length}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePulse(frame.id)}
                      aria-pressed={frame.pulsedByMe}
                      aria-label={`${frame.pulsedByMe ? "Remove pulse from" : "Send pulse to"} ${frame.title}`}
                      className={`inline-flex min-h-[44px] min-w-[52px] items-center justify-center gap-1.5 rounded-full border px-3.5 font-medium transition-[transform,background-color,border-color,color] duration-150 active:scale-95 ${
                        frame.pulsedByMe
                          ? "border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] text-[var(--dr-pulse-text)]"
                          : "border-[var(--dr-border)] bg-[var(--dr-surface)] text-[var(--dr-ink-secondary)] hover:border-[var(--dr-border-strong)]"
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span className="font-mono-num">{frame.pulses}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
              );
            })}
        </AnimatePresence>
      </motion.div>

      <FrameDetailOverlay
        frame={liveSelected}
        allFrames={visibleFrames}
        onClose={() => setSelectedFrame(null)}
        onSelectFrame={(f) => setSelectedFrame(f)}
      />
    </section>
  );
}
