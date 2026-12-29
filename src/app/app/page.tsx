"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  FolderOpen,
  ImagePlus,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FrameDetailOverlay } from "@/components/FrameDetailOverlay";
import {
  addFrame,
  computeBestStreak,
  computeCurrentStreak,
  deleteFrame,
  dismissChecklist,
  getFrameImages,
  getFrameNotes,
  markTodayComplete,
  ROLE_MAP,
  togglePulse,
  useDayReelState,
  useStreakFreeze,
  type Discipline,
  type ReelFrame,
} from "@/lib/dayreel-store";

export default function AppFeedPage() {
  const state = useDayReelState();
  const reduce = useReducedMotion();
  const roleInfo = ROLE_MAP[state.role] ?? ROLE_MAP.designer;

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [body, setBody] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [storyOpen, setStoryOpen] = useState(false);
  const [discipline, setDiscipline] = useState<Discipline>(roleInfo.sampleTag);
  const [imagesData, setImagesData] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const selectedFrame = selectedId
    ? state.frames.find((f) => f.id === selectedId) ?? null
    : null;

  const firstName = (state.displayName || "Builder").split(/\s+/)[0];
  const streak = computeCurrentStreak(state.streakDays);
  const best = computeBestStreak(state.streakDays);
  const weekDone = state.streakDays.slice(-7).filter(Boolean).length;
  const todayLogged = state.streakDays[state.streakDays.length - 1];
  const photoCount = state.frames.filter((f) => Boolean(f.image)).length;

  const hasUserDrop = state.frames.some((f) => f.isUserCreated);
  const checklistItems = [
    { label: "Pick your role & handle", done: state.onboarded, href: "/app/profile" },
    { label: "Drop your first frame", done: hasUserDrop, href: "#composer" },
    { label: "Share your public reel link", done: state.sharedLinkOnce, href: `/u/${state.handle}` },
  ];
  const checklistDoneCount = checklistItems.filter((i) => i.done).length;

  const radius = 32;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - Math.min(1, weekDone / state.weeklyGoal));

  const loadImageFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 6)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            const url = reader.result;
            setImagesData((prev) => [...prev, url].slice(0, 6));
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const submitDrop = () => {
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
      note,
      body: storyOpen ? body : undefined,
      externalUrl: storyOpen ? externalUrl : undefined,
      discipline,
      images: imagesData,
      tint: tintMap[discipline],
    });
    setTitle("");
    setNote("");
    setBody("");
    setExternalUrl("");
    setStoryOpen(false);
    setImagesData([]);
    if (fileRef.current) fileRef.current.value = "";
    setFeedback("Posted to your feed, library, and public portfolio.");
    window.setTimeout(() => setFeedback(null), 2600);
  };

  return (
    <AppShell>
      <main className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 [&>*]:min-w-0">
        {/* Left — Focused Composer & Chronological Feed */}
        <div className="space-y-7 lg:col-span-8">
          <div className="border-b border-[var(--dr-border)] pb-5">
            <h1 className="font-display text-[clamp(1.85rem,3.6vw,2.5rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--dr-ink)]">
              Hey {firstName}, ready for today&apos;s frame?
            </h1>
            <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
              {roleInfo.label} · Reminder at{" "}
              <span className="font-mono-num">{state.reminderTime}</span>
            </p>
          </div>

          {/* Instant Drop Composer */}
          <section
            id="composer"
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              loadImageFiles(e.dataTransfer.files);
            }}
            className={`rounded-[22px] border bg-[var(--dr-surface)] p-5 shadow-[var(--dr-shadow-float)] transition-[border-color] duration-150 sm:p-6 ${
              dragOver ? "border-[var(--dr-primary)]" : "border-[var(--dr-border)]"
            }`}
          >
            <div className="space-y-3">
              <label htmlFor="ws-title" className="sr-only">
                Frame title
              </label>
              <input
                id="ws-title"
                type="text"
                maxLength={140}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    submitDrop();
                  }
                }}
                placeholder={roleInfo.promptPlaceholder}
                className="font-display min-h-[50px] w-full rounded-xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-4 text-[1.0625rem] font-semibold text-[var(--dr-ink)] placeholder:font-normal placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
              />
              <label htmlFor="ws-note" className="sr-only">
                Short reflection note
              </label>
              <textarea
                id="ws-note"
                rows={2}
                maxLength={280}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    e.preventDefault();
                    submitDrop();
                  }
                }}
                placeholder="Short summary / sub-copy shown on your feed card..."
                className="w-full resize-none rounded-xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-4 py-3 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
              />

              {/* Optional Portfolio Story Mode Toggle */}
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => setStoryOpen((prev) => !prev)}
                  aria-expanded={storyOpen}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
                >
                  {storyOpen ? "Hide full story fields" : "+ Add full story & live link"}
                </button>
              </div>

              <AnimatePresence>
                {storyOpen && (
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] p-4"
                  >
                    <div>
                      <label htmlFor="ws-body" className="mb-1 block text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)]">
                        Full write-up (shown when opened as a portfolio case study)
                      </label>
                      <textarea
                        id="ws-body"
                        rows={4}
                        maxLength={2400}
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Walk through the problem, what you tried, and what shipped. Separate paragraphs with a blank line..."
                        className="w-full resize-y rounded-xl border border-[var(--dr-border)] bg-[var(--dr-surface)] px-4 py-3 text-[0.9375rem] leading-[1.6] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ws-link" className="mb-1 block text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)]">
                        External link (optional — live site, Figma, GitHub)
                      </label>
                      <input
                        id="ws-link"
                        type="url"
                        value={externalUrl}
                        onChange={(e) => setExternalUrl(e.target.value)}
                        placeholder="https://..."
                        className="min-h-[46px] w-full rounded-xl border border-[var(--dr-border)] bg-[var(--dr-surface)] px-4 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {imagesData.length > 0 && (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {imagesData.map((src, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={src}
                        alt={`Attached frame ${idx + 1}`}
                        className="h-20 w-28 rounded-xl border border-[var(--dr-border)] object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setImagesData((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove image ${idx + 1}`}
                        className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] shadow-sm"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {roleInfo.tags.map((d) => {
                    const active = discipline === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDiscipline(d)}
                        className={`min-h-[42px] rounded-full px-3.5 text-[0.8125rem] font-semibold transition-colors duration-150 ${
                          active
                            ? "bg-[var(--dr-ink)] text-[var(--dr-canvas)]"
                            : "bg-[var(--dr-surface-tint)] text-[var(--dr-ink-secondary)]"
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    id="ws-file"
                    onChange={(e) => loadImageFiles(e.target.files)}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={submitDrop}
                    disabled={!title.trim()}
                    className="dr-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 px-6 text-[0.9375rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:order-2 sm:w-auto"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.25} />
                    Post
                  </button>
                  <label
                    htmlFor="ws-file"
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 text-[0.9375rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-surface-tint)] sm:order-1 sm:w-auto"
                  >
                    <ImagePlus className="h-4 w-4" strokeWidth={1.75} />
                    {imagesData.length > 0 ? `Photos (${imagesData.length})` : "Photos"}
                  </label>
                </div>
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.p
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[0.875rem] font-medium text-[var(--dr-primary)]"
                  >
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Feed */}
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--dr-ink)]">
                Recent feed (<AnimatedCounter value={state.frames.length} />)
              </h2>
              <Link
                href="/app/library"
                className="text-[0.875rem] font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
              >
                Open library
              </Link>
            </div>

            <AnimatePresence mode="popLayout">
              {state.frames.slice(0, 6).map((frame) => {
                const gallery = getFrameImages(frame);
                return (
                <motion.article
                  layout
                  key={frame.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  className="dr-frame-card overflow-hidden rounded-[20px] border border-[var(--dr-border)] bg-[var(--dr-surface)]"
                >
                  {gallery[0] && (
                    <button
                      type="button"
                      onClick={() => setSelectedId(frame.id)}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-[var(--dr-surface-tint)] text-left"
                    >
                      <img
                        src={gallery[0]}
                        alt={frame.title}
                        className="dr-frame-img h-full w-full object-cover"
                      />
                      {gallery.length > 1 && (
                        <span className="font-mono-num absolute bottom-3 right-3 rounded-full bg-[var(--dr-ink)] px-2.5 py-1 text-[0.75rem] font-semibold text-[var(--dr-canvas)] opacity-90">
                          {gallery.length} photos
                        </span>
                      )}
                    </button>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                      <span className="font-semibold text-[var(--dr-primary)]">
                        {frame.discipline}
                      </span>
                      <span className="font-mono-num text-[var(--dr-ink-muted)]">
                        Day {frame.dayNumber}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-[1.1875rem] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--dr-ink)]">
                      <button
                        type="button"
                        onClick={() => setSelectedId(frame.id)}
                        className="text-left hover:underline underline-offset-4"
                      >
                        {frame.title}
                      </button>
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                      {frame.note}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--dr-border)] pt-3.5 text-[0.8125rem]">
                      <span className="text-[var(--dr-ink-muted)]">
                        {frame.timestamp}
                      </span>
                      <div className="flex items-center gap-2">
                        {frame.isUserCreated && (
                          <button
                            type="button"
                            onClick={() => deleteFrame(frame.id)}
                            aria-label="Delete frame"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--dr-ink-muted)] hover:bg-[var(--dr-pulse-soft)] hover:text-[var(--dr-pulse-text)]"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        )}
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
                          className={`inline-flex min-h-[44px] min-w-[52px] items-center justify-center gap-1.5 rounded-full border px-3.5 font-medium transition-colors duration-150 ${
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
                </motion.article>
                );
              })}
            </AnimatePresence>
          </section>
        </div>

        {/* Right Rail — Light, Uncluttered Summary + Navigation to Dedicated Pages */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-6">
            <div className="flex items-center gap-4">
              <div className="relative h-[82px] w-[82px] shrink-0">
                <svg viewBox="0 0 82 82" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="41" cy="41" r={radius} fill="none" stroke="var(--dr-surface-tint)" strokeWidth="7" />
                  <circle
                    cx="41"
                    cy="41"
                    r={radius}
                    fill="none"
                    stroke="var(--dr-primary)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[1.375rem] font-semibold text-[var(--dr-ink)]">
                    <AnimatedCounter value={streak} />
                  </span>
                </div>
              </div>
              <div>
                <div className="font-display text-[1.0625rem] font-bold text-[var(--dr-ink)]">
                  Current streak
                </div>
                <p className="mt-0.5 text-[0.875rem] text-[var(--dr-ink-secondary)]">
                  Best {best}d · {weekDone}/{state.weeklyGoal} goal
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={markTodayComplete}
                className="dr-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 text-[0.9375rem] font-semibold"
              >
                <Check className="h-4 w-4" strokeWidth={2.25} />
                {todayLogged ? "Checked in today" : "Check in today"}
              </button>
              <button
                type="button"
                onClick={useStreakFreeze}
                disabled={state.streakFreezes <= 0}
                className="dr-btn-secondary inline-flex min-h-[44px] w-full items-center justify-center gap-2 text-[0.875rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShieldCheck className="h-4 w-4 text-[var(--dr-primary)]" strokeWidth={2} />
                Streak freeze ({state.streakFreezes} left)
              </button>
            </div>
          </div>

          {!state.checklistDismissed && checklistDoneCount < 3 && (
            <div className="rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[1rem] font-bold text-[var(--dr-ink)]">
                  Setup ({checklistDoneCount}/3)
                </h2>
                <button
                  type="button"
                  onClick={dismissChecklist}
                  aria-label="Dismiss checklist"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--dr-ink-muted)] hover:bg-[var(--dr-surface-tint)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="mt-3 space-y-2 text-[0.9rem]">
                {checklistItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="flex min-h-[38px] items-center gap-2.5 hover:text-[var(--dr-primary)]"
                    >
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          item.done
                            ? "border-[var(--dr-primary)] bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]"
                            : "border-[var(--dr-border-strong)]"
                        }`}
                      >
                        {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span className={item.done ? "text-[var(--dr-ink-muted)] line-through" : ""}>
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Clean Shortcuts to Dedicated Workspace Pages */}
          <div className="rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-3">
            <Link
              href="/app/library"
              className="flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 text-[0.9375rem] font-medium hover:bg-[var(--dr-surface-tint)]"
            >
              <span className="flex items-center gap-2.5">
                <FolderOpen className="h-4 w-4 text-[var(--dr-primary)]" />
                Media library
              </span>
              <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-muted)]">
                {photoCount} photos
              </span>
            </Link>
            <Link
              href="/app/circle"
              className="flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 text-[0.9375rem] font-medium hover:bg-[var(--dr-surface-tint)]"
            >
              <span className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[var(--dr-primary)]" />
                Accountability circle
              </span>
              <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-muted)]">
                {state.circleMembers.length} people
              </span>
            </Link>
            <Link
              href="/app/recap"
              className="flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 text-[0.9375rem] font-medium hover:bg-[var(--dr-surface-tint)]"
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[var(--dr-primary)]" />
                Friday recap studio
              </span>
              <span className="text-[0.8125rem] text-[var(--dr-ink-muted)]">PNG</span>
            </Link>
          </div>
        </aside>
      </main>

      <FrameDetailOverlay
        frame={selectedFrame}
        allFrames={state.frames}
        onClose={() => setSelectedId(null)}
        onSelectFrame={(f) => setSelectedId(f.id)}
      />
    </AppShell>
  );
}
