"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  addFrameNote,
  deleteFrame,
  deleteFrameNote,
  getFrameImages,
  getFrameNotes,
  getFrameTags,
  getRoleProfile,
  QUICK_NOTE_PRESETS,
  togglePulse,
  useDayReelState,
  type ReelFrame,
} from "@/lib/dayreel-store";

export function FrameDetailOverlay({
  frame,
  allFrames,
  onClose,
  onSelectFrame,
}: {
  frame: ReelFrame | null;
  allFrames: ReelFrame[];
  onClose: () => void;
  onSelectFrame: (next: ReelFrame) => void;
}) {
  const state = useDayReelState();
  const roleInfo = getRoleProfile(state, state.role);
  const reduce = useReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [noteError, setNoteError] = useState<string | null>(null);

  const images = frame ? getFrameImages(frame) : [];
  const notes = frame ? getFrameNotes(frame) : [];
  const safeImgIndex = images.length > 0 ? imageIndex % images.length : 0;

  const currentIdx = frame ? allFrames.findIndex((f) => f.id === frame.id) : -1;
  const prevFrame = currentIdx > 0 ? allFrames[currentIdx - 1] : null;
  const nextFrame =
    currentIdx >= 0 && currentIdx < allFrames.length - 1
      ? allFrames[currentIdx + 1]
      : null;

  useEffect(() => {
    if (!frame) return;
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyPaddingRight = body.style.paddingRight;

    // Hard scroll lock on both <html> and <body> (prevents wheel, touch & iOS bleed-through)
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (images.length > 1) {
        if (e.key === "ArrowRight") {
          setImageIndex((i) => (i + 1) % images.length);
        } else if (e.key === "ArrowLeft") {
          setImageIndex((i) => (i - 1 + images.length) % images.length);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;
      window.scrollTo({ top: scrollY, behavior: "instant" });
      window.removeEventListener("keydown", onKey);
    };
  }, [frame, images.length, onClose]);

  const handleCopyLink = async () => {
    if (!frame) return;
    try {
      const url = `${window.location.origin}/u/${frame.authorHandle}#${frame.id}`;
      await navigator.clipboard.writeText(url);
    } catch {
      // clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectAdjacent = (target: ReelFrame) => {
    setImageIndex(0);
    setNoteDraft("");
    setNoteError(null);
    onSelectFrame(target);
  };

  const handlePostNote = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!frame) return;
    const res = addFrameNote(frame.id, noteDraft);
    if (!res.ok) {
      setNoteError(res.error ?? "Write a short note before posting.");
      return;
    }
    setNoteDraft("");
    setNoteError(null);
  };

  const bodyParagraphs = (frame?.body || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <AnimatePresence>
      {frame && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={frame.title}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-[var(--dr-scrim)] backdrop-blur-md"
        >
          {/* Full-screen elevated portfolio case-study sheet */}
          <motion.div
            key={frame.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex min-h-[100dvh] w-full max-w-[1120px] flex-col bg-[var(--dr-surface)] text-[var(--dr-ink)] shadow-[var(--dr-shadow-frame)] sm:my-6 sm:min-h-[calc(100dvh-3rem)] sm:rounded-[28px] sm:border sm:border-[var(--dr-border)]"
          >
            {/* Sticky Top Bar with Back Button */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--dr-border)] bg-[var(--dr-nav-bg)] px-4 py-3 backdrop-blur-xl sm:rounded-t-[28px] sm:px-8 sm:py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[0.9375rem] font-semibold text-[var(--dr-ink)] transition-[transform,background-color] duration-150 active:scale-95 hover:bg-[var(--dr-surface-tint)]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
                Back
              </button>

              <div className="hidden items-center gap-3 text-[0.875rem] sm:flex">
                <div className="flex flex-wrap gap-1.5">
                  {getFrameTags(frame, roleInfo).map((tg) => (
                    <span
                      key={tg}
                      className="rounded-[4px] bg-[var(--dr-primary-soft)] px-2 py-0.5 text-[0.75rem] font-semibold text-[var(--dr-primary)]"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
                <span className="font-mono-num text-[var(--dr-ink-muted)]">
                  Day {frame.dayNumber}
                </span>
                <span className="text-[var(--dr-ink-muted)]">
                  {frame.timestamp}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy link to this frame"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] px-3.5 text-[0.875rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-surface-tint)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--dr-primary)]" />
                      <span className="hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Share</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => togglePulse(frame.id)}
                  aria-pressed={frame.pulsedByMe}
                  className={`inline-flex min-h-[44px] min-w-[56px] items-center justify-center gap-1.5 rounded-full border px-4 text-[0.9375rem] font-semibold transition-[transform,background-color,border-color,color] duration-150 active:scale-95 ${
                    frame.pulsedByMe
                      ? "border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] text-[var(--dr-pulse-text)]"
                      : "border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)]"
                  }`}
                >
                  <Sparkles className="h-4 w-4" strokeWidth={2} />
                  <span className="font-mono-num">{frame.pulses}</span>
                </button>
              </div>
            </div>

            {/* Body Content */}
            <div className="flex-1 px-5 py-7 sm:px-10 sm:py-10 lg:px-14">
              {/* Mobile Meta */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[0.8125rem] sm:hidden">
                {getFrameTags(frame, roleInfo).map((tg) => (
                  <span
                    key={tg}
                    className="rounded-[4px] bg-[var(--dr-primary-soft)] px-2 py-0.5 text-[0.72rem] font-semibold text-[var(--dr-primary)]"
                  >
                    {tg}
                  </span>
                ))}
                <span className="font-mono-num text-[var(--dr-ink-muted)]">
                  Day {frame.dayNumber}
                </span>
                <span className="text-[var(--dr-ink-muted)]">
                  {frame.timestamp}
                </span>
              </div>

              {/* Case Study Heading & Lead */}
              <header className="max-w-[780px]">
                <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
                  {frame.title}
                </h2>
                <p className="mt-4 text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-[1.55] text-[var(--dr-ink-secondary)]">
                  {frame.note}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-[0.9rem]">
                  <span className="font-medium text-[var(--dr-ink)]">
                    {frame.authorName}
                  </span>
                  <span className="font-mono-num text-[var(--dr-ink-muted)]">
                    @{frame.authorHandle}
                  </span>
                  {frame.externalUrl && (
                    <a
                      href={frame.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--dr-primary-soft)] px-4 font-semibold text-[var(--dr-primary)] hover:underline underline-offset-4"
                    >
                      Open live link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </header>

              {/* Interactive Multi-Image Gallery */}
              {images.length > 0 && (
                <section className="mt-8 space-y-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] sm:aspect-[16/10] sm:max-h-[64svh]">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={images[safeImgIndex]}
                        src={images[safeImgIndex]}
                        alt={`${frame.title} — image ${safeImgIndex + 1} of ${images.length}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </AnimatePresence>

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex((i) => (i - 1 + images.length) % images.length)
                          }
                          aria-label="Previous image"
                          className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] shadow-[var(--dr-shadow-float)]"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex((i) => (i + 1) % images.length)
                          }
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] shadow-[var(--dr-shadow-float)]"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                        <div className="font-mono-num absolute bottom-3 right-3 rounded-full bg-[var(--dr-ink)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--dr-canvas)] opacity-90">
                          {safeImgIndex + 1} / {images.length}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Clickable Thumbnail Strip */}
                  {images.length > 1 && (
                    <div className="flex flex-wrap gap-2.5">
                      {images.map((src, idx) => {
                        const active = idx === safeImgIndex;
                        return (
                          <button
                            key={`${src}-${idx}`}
                            type="button"
                            onClick={() => setImageIndex(idx)}
                            aria-label={`View image ${idx + 1}`}
                            className={`h-16 w-24 overflow-hidden rounded-xl border-2 transition-[transform,opacity,border-color] duration-150 ${
                              active
                                ? "border-[var(--dr-primary)] opacity-100"
                                : "border-transparent opacity-60 hover:opacity-95"
                            }`}
                          >
                            <img
                              src={src}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}

              {/* Story Write-Up & Highlights */}
              {(bodyParagraphs.length > 0 || (frame.highlights && frame.highlights.length > 0)) && (
                <section className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--dr-border)] pt-8 lg:grid-cols-12">
                  {bodyParagraphs.length > 0 && (
                    <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-[var(--dr-ink-secondary)] lg:col-span-8">
                      <h3 className="font-display text-[1.25rem] font-bold text-[var(--dr-ink)]">
                        Behind this frame
                      </h3>
                      {bodyParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}

                  {frame.highlights && frame.highlights.length > 0 && (
                    <aside className="rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] p-5 lg:col-span-4 lg:self-start">
                      <h3 className="font-display text-[1rem] font-bold text-[var(--dr-ink)]">
                        Key notes
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.5] text-[var(--dr-ink-secondary)]">
                        {frame.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--dr-primary)]"
                              strokeWidth={2.5}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </aside>
                  )}
                </section>
              )}

              {/* Calm Constructive Notes (Comments) Section */}
              <section
                id="frame-notes"
                aria-label="Notes on this frame"
                className="mt-10 border-t border-[var(--dr-border)] pt-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display flex items-center gap-2 text-[1.25rem] font-bold text-[var(--dr-ink)]">
                    <MessageSquare className="h-5 w-5 text-[var(--dr-primary)]" strokeWidth={2} />
                    <span>Notes</span>
                    <span className="font-mono-num text-[0.9375rem] font-medium text-[var(--dr-ink-muted)]">
                      ({notes.length})
                    </span>
                  </h3>
                  <span className="text-[0.8125rem] text-[var(--dr-ink-muted)]">
                    Short constructive thoughts · saved locally
                  </span>
                </div>

                {/* One-tap encouragement presets */}
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Quick note presets">
                  {QUICK_NOTE_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setNoteDraft((prev) =>
                          prev.trim() ? `${prev.trim()} — ${preset}` : preset
                        );
                        if (noteError) setNoteError(null);
                      }}
                      className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-3.5 text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)] transition-colors duration-150 hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Compose Note Form */}
                <form onSubmit={handlePostNote} className="mt-4 space-y-3">
                  <label htmlFor="frame-note-input" className="sr-only">
                    Leave a short note on this frame
                  </label>
                  <textarea
                    id="frame-note-input"
                    rows={2}
                    maxLength={280}
                    value={noteDraft}
                    onChange={(e) => {
                      setNoteDraft(e.target.value);
                      if (noteError) setNoteError(null);
                    }}
                    onKeyDown={(e) => {
                      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                        e.preventDefault();
                        handlePostNote();
                      }
                    }}
                    placeholder="Leave a quick thought, critique, or encouragement..."
                    className="w-full resize-none rounded-2xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 py-3 text-[0.9375rem] leading-[1.5] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                  />
                  {noteError && (
                    <p role="alert" className="text-[0.8125rem] font-medium text-[var(--dr-pulse-text)]">
                      {noteError}
                    </p>
                  )}
                  <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono-num text-right text-[0.75rem] text-[var(--dr-ink-muted)] sm:text-left">
                      {noteDraft.length} / 280
                    </span>
                    <button
                      type="submit"
                      disabled={!noteDraft.trim()}
                      className="dr-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-6 text-[0.9375rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
                    >
                      <Send className="h-4 w-4" strokeWidth={2} />
                      Post note
                    </button>
                  </div>
                </form>

                {/* Chronological Hairline Notes List (no vanity comment-likes) */}
                {notes.length === 0 ? (
                  <p className="mt-6 border-t border-[var(--dr-border)] pt-5 text-[0.9375rem] text-[var(--dr-ink-muted)]">
                    No notes yet. Leave a quick thought or encouragement.
                  </p>
                ) : (
                  <ul className="mt-6 divide-y divide-[var(--dr-border)] border-t border-[var(--dr-border)]">
                    {notes.map((n) => {
                      const initials = (n.authorName || "D")
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((p) => p[0]?.toUpperCase() ?? "")
                        .join("");
                      return (
                        <li
                          key={n.id}
                          className="flex items-start justify-between gap-3 py-4"
                        >
                          <div className="flex min-w-0 items-start gap-3">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-primary-soft)] font-display text-[0.75rem] font-extrabold text-[var(--dr-primary)]">
                              {initials}
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[0.8125rem]">
                                <span className="font-semibold text-[var(--dr-ink)]">
                                  {n.authorName}
                                </span>
                                <span className="font-mono-num text-[var(--dr-ink-muted)]">
                                  @{n.authorHandle}
                                </span>
                                <span className="text-[var(--dr-ink-muted)]">
                                  · {n.timestamp}
                                </span>
                              </div>
                              <p className="mt-1 text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                                {n.text}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteFrameNote(frame.id, n.id)}
                            aria-label={`Delete note from ${n.authorName}`}
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--dr-ink-muted)] transition-colors duration-150 hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              {frame.isUserCreated && (
                <div className="mt-8 border-t border-[var(--dr-border)] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      deleteFrame(frame.id);
                      onClose();
                    }}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] px-5 text-[0.875rem] font-semibold text-[var(--dr-pulse-text)] sm:w-auto"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete this post
                  </button>
                </div>
              )}
            </div>

            {/* Previous / Next Frame Navigation Footer */}
            {(prevFrame || nextFrame) && (
              <div className="grid grid-cols-1 gap-3 border-t border-[var(--dr-border)] px-5 py-5 sm:grid-cols-2 sm:px-10 lg:px-14">
                {prevFrame ? (
                  <button
                    type="button"
                    onClick={() => handleSelectAdjacent(prevFrame)}
                    className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-4 py-3 text-left transition-colors hover:border-[var(--dr-border-strong)]"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--dr-ink-muted)]" />
                    <div className="min-w-0">
                      <div className="text-[0.75rem] text-[var(--dr-ink-muted)]">
                        Newer frame
                      </div>
                      <div className="font-display truncate text-[0.9375rem] font-bold">
                        {prevFrame.title}
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextFrame && (
                  <button
                    type="button"
                    onClick={() => handleSelectAdjacent(nextFrame)}
                    className="flex min-h-[64px] items-center justify-end gap-3 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-4 py-3 text-right transition-colors hover:border-[var(--dr-border-strong)]"
                  >
                    <div className="min-w-0">
                      <div className="text-[0.75rem] text-[var(--dr-ink-muted)]">
                        Older frame
                      </div>
                      <div className="font-display truncate text-[0.9375rem] font-bold">
                        {nextFrame.title}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--dr-ink-muted)]" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
