"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  ChevronDown,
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
  addCustomTag,
  addFrame,
  computeBestStreak,
  computeCurrentStreak,
  createCustomRole,
  deleteFrame,
  dismissChecklist,
  getAllRoles,
  getFrameImages,
  getFrameNotes,
  getFrameTags,
  getRoleProfile,
  getSuggestedTagsForRole,
  markTodayComplete,
  suggestRoles,
  switchRole,
  togglePulse,
  useDayReelState,
  useStreakFreeze,
  type Discipline,
  type ReelFrame,
  type RoleTagOption,
  type UserRoleId,
} from "@/lib/dayreel-store";

export default function AppFeedPage() {
  const state = useDayReelState();
  const reduce = useReducedMotion();
  const allRoles = getAllRoles(state);
  const roleInfo = getRoleProfile(state, state.role);
  const suggestedTags = getSuggestedTagsForRole(state, roleInfo);

  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [body, setBody] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [newRoleDraft, setNewRoleDraft] = useState("");
  const [roleSuggestOpen, setRoleSuggestOpen] = useState(false);
  const roleMatches = suggestRoles(newRoleDraft, 8);
  const [feedView, setFeedView] = useState<"mine" | "samples">("mine");
  const [selectedTag, setSelectedTag] = useState<Discipline>(roleInfo.sampleTag);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagQuery, setTagQuery] = useState("");
  const [tagMenuOpen, setTagMenuOpen] = useState(false);
  const [imagesData, setImagesData] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const activeTag: Discipline = roleInfo.roleTags.some((t) => t.id === selectedTag)
    ? selectedTag
    : roleInfo.sampleTag;
  const fallbackTagLabel =
    roleInfo.roleTags.find((t) => t.id === activeTag)?.label || activeTag;
  const effectiveTags =
    selectedTags.length > 0 ? selectedTags : [fallbackTagLabel];

  const filteredTagSuggestions = suggestedTags
    .filter((opt) => {
      const q = tagQuery.trim().toLowerCase();
      if (!q) return true;
      return opt.label.toLowerCase().includes(q) || opt.id.toLowerCase().includes(q);
    })
    .slice(0, 10);

  const toggleTagSelection = (label: string, id?: Discipline) => {
    const clean = label.trim();
    if (!clean) return;
    if (id) setSelectedTag(id);
    setSelectedTags((prev) => {
      const exists = prev.some((t) => t.toLowerCase() === clean.toLowerCase());
      if (exists) return prev.filter((t) => t.toLowerCase() !== clean.toLowerCase());
      return [...prev, clean].slice(0, 8);
    });
  };

  const pickTagOption = (opt: RoleTagOption) => {
    toggleTagSelection(opt.label, opt.id);
    setTagQuery("");
    setTagMenuOpen(false);
  };

  const commitCustomTag = (raw: string) => {
    const clean = addCustomTag(raw);
    if (!clean) return;
    setSelectedTags((prev) =>
      prev.some((t) => t.toLowerCase() === clean.toLowerCase())
        ? prev
        : [...prev, clean].slice(0, 8)
    );
    setTagQuery("");
    setTagMenuOpen(false);
  };

  const selectedFrame = selectedId
    ? state.frames.find((f) => f.id === selectedId) ?? null
    : null;

  const firstName = (state.displayName || "Builder").split(/\s+/)[0];
  const streak = computeCurrentStreak(state.streakDays);
  const best = computeBestStreak(state.streakDays);
  const weekDone = state.streakDays.slice(-7).filter(Boolean).length;
  const todayLogged = state.streakDays[state.streakDays.length - 1];
  const myFrames = state.frames.filter((f) => f.isUserCreated);
  const sampleFrames = state.frames.filter((f) => !f.isUserCreated);
  const visibleFrames = feedView === "mine" ? myFrames : sampleFrames;
  const photoCount = state.frames.filter((f) => Boolean(f.image)).length;

  const checklistItems = [
    { label: `Pick your role (${roleInfo.shortLabel})`, done: state.onboarded, href: "/app/profile" },
    { label: roleInfo.checklistStep2, done: myFrames.length > 0, href: "#composer" },
    { label: roleInfo.checklistStep3, done: state.sharedLinkOnce, href: `/u/${state.handle}` },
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
    setDetailsOpen(true);
  };

  const handleRoleSwitch = (nextRole: UserRoleId) => {
    const nextInfo = getRoleProfile(state, nextRole);
    switchRole(nextRole);
    setSelectedTag(nextInfo.sampleTag);
    setSelectedTags([]);
    setRoleMenuOpen(false);
    setFeedback(`Switched dashboard to ${nextInfo.label}.`);
    window.setTimeout(() => setFeedback(null), 2200);
  };

  const handleAddRoleInline = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newRoleDraft.trim();
    if (!clean) return;
    const created = createCustomRole(clean);
    switchRole(created.id);
    setSelectedTag(created.sampleTag);
    setSelectedTags([]);
    setNewRoleDraft("");
    setRoleSuggestOpen(false);
    setRoleMenuOpen(false);
    setFeedback(`Created & switched to ${created.label}.`);
    window.setTimeout(() => setFeedback(null), 2400);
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
      note: detailsOpen ? note : undefined,
      body: detailsOpen ? body : undefined,
      externalUrl: detailsOpen ? externalUrl : undefined,
      discipline: activeTag,
      tagLabel: effectiveTags[0],
      tags: effectiveTags,
      images: imagesData,
      tint: tintMap[activeTag],
    });
    setTitle("");
    setNote("");
    setBody("");
    setExternalUrl("");
    setSelectedTags([]);
    setTagQuery("");
    setDetailsOpen(false);
    setImagesData([]);
    setFeedView("mine");
    if (fileRef.current) fileRef.current.value = "";
    setFeedback(`Saved to your ${roleInfo.shortLabel} log and public reel.`);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  return (
    <AppShell>
      <main className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 [&>*]:min-w-0">
        {/* Left — Focused, Role-Tailored Home */}
        <div className="space-y-6 lg:col-span-8">
          <header className="relative border-b border-[var(--dr-border)] pb-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setRoleMenuOpen((p) => !p)}
                aria-expanded={roleMenuOpen}
                aria-haspopup="menu"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-primary-soft)] px-3.5 text-[0.8125rem] font-semibold text-[var(--dr-primary)] transition-colors hover:border-[var(--dr-primary)]"
              >
                <span>{roleInfo.label}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${roleMenuOpen ? "rotate-180" : ""}`} />
              </button>
              <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-muted)]">
                Reminder · {state.reminderTime}
              </span>
            </div>

            <h1 className="font-display mt-3 text-[clamp(1.85rem,3.6vw,2.5rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[var(--dr-ink)]">
              {roleInfo.dashboardHeading}, {firstName}?
            </h1>
            <p className="mt-1.5 text-[0.96875rem] text-[var(--dr-ink-secondary)]">
              {roleInfo.dashboardSub}
            </p>

            {/* Instant 1-Tap Role Switcher Dropdown + Inline Custom Role Creator */}
            <AnimatePresence>
              {roleMenuOpen && (
                <motion.div
                  role="menu"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="mt-3 space-y-2 rounded-2xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-2.5 shadow-[var(--dr-shadow-frame)]"
                >
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {allRoles.map((r) => {
                      const active = r.id === state.role;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handleRoleSwitch(r.id)}
                          className={`flex min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 text-left text-[0.8125rem] font-semibold transition-colors ${
                            active
                              ? "bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]"
                              : "text-[var(--dr-ink)] hover:bg-[var(--dr-surface-tint)]"
                          }`}
                        >
                          <span className="truncate">{r.label}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  <form
                    onSubmit={handleAddRoleInline}
                    className="relative flex flex-col gap-2 border-t border-[var(--dr-border)] pt-2 sm:flex-row"
                  >
                    <div className="relative min-w-0 flex-1">
                      <input
                        type="text"
                        maxLength={40}
                        value={newRoleDraft}
                        onFocus={() => setRoleSuggestOpen(true)}
                        onBlur={() => window.setTimeout(() => setRoleSuggestOpen(false), 140)}
                        onChange={(e) => {
                          setNewRoleDraft(e.target.value);
                          setRoleSuggestOpen(true);
                        }}
                        placeholder="Type any role (e.g. photo, graphic, video, SRE)..."
                        className="min-h-[42px] w-full rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-3.5 text-[0.875rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                      />
                      {roleSuggestOpen && roleMatches.length > 0 && (
                        <div className="absolute left-0 right-0 z-40 mt-1 max-h-[200px] overflow-y-auto rounded-[10px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-1 shadow-[var(--dr-shadow-frame)]">
                          {roleMatches.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                const created = createCustomRole(suggestion);
                                switchRole(created.id);
                                setSelectedTag(created.sampleTag);
                                setSelectedTags([]);
                                setNewRoleDraft("");
                                setRoleSuggestOpen(false);
                                setRoleMenuOpen(false);
                                setFeedback(`Switched dashboard to ${created.label}.`);
                                window.setTimeout(() => setFeedback(null), 2400);
                              }}
                              className="flex min-h-[38px] w-full items-center justify-between rounded-[6px] px-3 text-left text-[0.8125rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-primary-soft)] hover:text-[var(--dr-primary)]"
                            >
                              <span>{suggestion}</span>
                              <span className="text-[0.7rem] text-[var(--dr-ink-muted)]">Select</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={!newRoleDraft.trim()}
                      className="dr-btn-secondary inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 px-4 text-[0.8125rem] font-semibold disabled:opacity-45 sm:w-auto"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add role
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Ultra-Simple 10-Second Role Composer */}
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
            <div className="space-y-3.5">
              {/* Role-Specific One-Tap Starter Chips */}
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Quick starters">
                {roleInfo.quickStarters.map((starter) => (
                  <button
                    key={starter.label}
                    type="button"
                    onClick={() => {
                      setTitle(starter.title);
                      setSelectedTag(starter.tag);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-3.5 text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)] transition-colors hover:border-[var(--dr-border-strong)] hover:text-[var(--dr-ink)]"
                  >
                    <Plus className="h-3.5 w-3.5 text-[var(--dr-primary)]" />
                    {starter.label}
                  </button>
                ))}
              </div>

              <label htmlFor="ws-title" className="sr-only">
                Log today&apos;s {roleInfo.noun}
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
                className="min-h-[52px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-canvas)] px-4 text-[0.96875rem] font-medium text-[var(--dr-ink)] placeholder:font-normal placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
              />

              {/* Role-Specific Multi-Select Tags + Live Type-Ahead Search */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {suggestedTags.slice(0, 8).map((t) => {
                    const active = selectedTags.some(
                      (s) => s.toLowerCase() === t.label.toLowerCase()
                    );
                    return (
                      <button
                        key={t.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleTagSelection(t.label, t.id)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] px-3 text-[0.8125rem] font-semibold transition-colors duration-150 ${
                          active
                            ? "bg-[var(--dr-primary)] text-[var(--dr-primary-ink)]"
                            : "bg-[var(--dr-surface-tint)] text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                        }`}
                      >
                        <span>{t.label}</span>
                        {active && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                      </button>
                    );
                  })}

                  {/* Show extra selected tags outside the top 8 */}
                  {selectedTags
                    .filter(
                      (lbl) =>
                        !suggestedTags
                          .slice(0, 8)
                          .some((t) => t.label.toLowerCase() === lbl.toLowerCase())
                    )
                    .map((lbl) => (
                      <span
                        key={lbl}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[6px] bg-[var(--dr-primary)] px-3 text-[0.8125rem] font-semibold text-[var(--dr-primary-ink)]"
                      >
                        {lbl}
                        <button
                          type="button"
                          onClick={() => toggleTagSelection(lbl)}
                          aria-label={`Remove tag ${lbl}`}
                          className="opacity-80 hover:opacity-100"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                </div>
                {selectedTags.length > 0 && (
                  <p className="font-mono-num text-[0.75rem] text-[var(--dr-ink-muted)]">
                    {selectedTags.length} tag{selectedTags.length === 1 ? "" : "s"} selected — click more to multi-select
                  </p>
                )}

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  {/* Live Type-Ahead Tag Search / Custom Tag Creator */}
                  <div className="relative min-w-0 flex-1 sm:max-w-[300px]">
                    <input
                      type="text"
                      maxLength={26}
                      value={tagQuery}
                      onFocus={() => setTagMenuOpen(true)}
                      onBlur={() => window.setTimeout(() => setTagMenuOpen(false), 140)}
                      onChange={(e) => {
                        setTagQuery(e.target.value);
                        setTagMenuOpen(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && tagQuery.trim()) {
                          e.preventDefault();
                          const exact = filteredTagSuggestions.find(
                            (o) => o.label.toLowerCase() === tagQuery.trim().toLowerCase()
                          );
                          if (exact) pickTagOption(exact);
                          else commitCustomTag(tagQuery);
                        } else if (e.key === "Escape") {
                          setTagMenuOpen(false);
                        }
                      }}
                      placeholder="Type or pick another tag..."
                      aria-label="Search or add custom tag"
                      className="min-h-[42px] w-full rounded-full border border-[var(--dr-border)] bg-[var(--dr-canvas)] px-4 text-[0.875rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                    />
                    <AnimatePresence>
                      {tagMenuOpen &&
                        (filteredTagSuggestions.length > 0 || tagQuery.trim()) && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.12 }}
                            className="absolute left-0 right-0 z-30 mt-1.5 max-h-[220px] overflow-y-auto rounded-2xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-1.5 shadow-[var(--dr-shadow-frame)]"
                          >
                            {filteredTagSuggestions.map((opt) => (
                              <button
                                key={opt.label}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  pickTagOption(opt);
                                }}
                                className="flex min-h-[38px] w-full items-center justify-between rounded-xl px-3 text-left text-[0.8125rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-surface-tint)]"
                              >
                                <span>{opt.label}</span>
                                <span className="text-[0.72rem] text-[var(--dr-ink-muted)]">
                                  {opt.id}
                                </span>
                              </button>
                            ))}
                            {tagQuery.trim() &&
                              !suggestedTags.some(
                                (o) =>
                                  o.label.toLowerCase() ===
                                  tagQuery.trim().toLowerCase()
                              ) && (
                                <button
                                  type="button"
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    commitCustomTag(tagQuery);
                                  }}
                                  className="mt-0.5 flex min-h-[40px] w-full items-center gap-1.5 rounded-xl border-t border-[var(--dr-border)] px-3 pt-1 text-left text-[0.8125rem] font-semibold text-[var(--dr-primary)] hover:bg-[var(--dr-primary-soft)]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                  Add tag &ldquo;{tagQuery.trim()}&rdquo;
                                </button>
                              )}
                          </motion.div>
                        )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={submitDrop}
                    disabled={!title.trim()}
                    className="dr-btn-primary inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-1.5 px-6 text-[0.9375rem] font-semibold disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.25} />
                    Post {roleInfo.noun}
                  </button>
                </div>
              </div>

              {/* Quiet Optional Expand for Photo / Summary / Full Story / Link */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--dr-border)] pt-2.5">
                <button
                  type="button"
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  aria-expanded={detailsOpen}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-[0.875rem] font-medium text-[var(--dr-primary)] underline-offset-4 hover:underline"
                >
                  {detailsOpen ? "Hide extra details" : "+ Add photo, note, or link"}
                </button>
                <span className="text-[0.75rem] text-[var(--dr-ink-muted)]">
                  Optional · saves locally
                </span>
              </div>

              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3 rounded-2xl border border-[var(--dr-border)] bg-[var(--dr-canvas)] p-4"
                  >
                    <div>
                      <label htmlFor="ws-note" className="mb-1 block text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)]">
                        Short context
                      </label>
                      <textarea
                        id="ws-note"
                        rows={2}
                        maxLength={280}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={roleInfo.notePlaceholder}
                        className="w-full resize-none rounded-xl border border-[var(--dr-border)] bg-[var(--dr-surface)] px-4 py-2.5 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ws-body" className="mb-1 block text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)]">
                        Full write-up (optional case study view)
                      </label>
                      <textarea
                        id="ws-body"
                        rows={3}
                        maxLength={2400}
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Walk through the problem, decision, and result..."
                        className="w-full resize-y rounded-xl border border-[var(--dr-border)] bg-[var(--dr-surface)] px-4 py-2.5 text-[0.9375rem] text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ws-link" className="mb-1 block text-[0.8125rem] font-medium text-[var(--dr-ink-secondary)]">
                          Proof link (PR, Figma, Doc, Live URL)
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
                      <div className="flex flex-col justify-end">
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          multiple
                          id="ws-file"
                          onChange={(e) => loadImageFiles(e.target.files)}
                          className="sr-only"
                        />
                        <label
                          htmlFor="ws-file"
                          className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[0.9375rem] font-medium text-[var(--dr-ink)] hover:bg-[var(--dr-surface-tint)]"
                        >
                          <ImagePlus className="h-4 w-4" strokeWidth={1.75} />
                          {imagesData.length > 0 ? `Screenshots (${imagesData.length})` : "Attach screenshot"}
                        </label>
                      </div>
                    </div>
                    {imagesData.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {imagesData.map((src, idx) => (
                          <div key={idx} className="relative">
                            <img
                              src={src}
                              alt={`Attached screenshot ${idx + 1}`}
                              className="h-20 w-28 rounded-xl border border-[var(--dr-border)] object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setImagesData((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label={`Remove screenshot ${idx + 1}`}
                              className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] text-[var(--dr-ink)] shadow-sm"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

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

          {/* Clean Toggle Between My Logs & Sample Inspiration */}
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Filter dashboard feed"
                className="grid w-full grid-cols-2 items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 sm:inline-flex sm:w-auto"
              >
                {(
                  [
                    { id: "mine", label: `My logs (${myFrames.length})` },
                    { id: "samples", label: "Sample reel" },
                  ] as const
                ).map((tab) => {
                  const active = feedView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setFeedView(tab.id)}
                      className={`relative flex min-h-[40px] w-full items-center justify-center rounded-full px-4 text-[0.875rem] font-semibold transition-colors sm:w-auto ${
                        active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="dash-feed-tab"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[var(--dr-ink)]"
                        />
                      )}
                      <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/app/library"
                className="text-[0.875rem] font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
              >
                Open full library
              </Link>
            </div>

            {feedView === "mine" && myFrames.length === 0 ? (
              <div className="rounded-[22px] border border-dashed border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-6 sm:p-8">
                <span className="font-mono-num text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--dr-primary)]">
                  Example {roleInfo.label} entry
                </span>
                <h2 className="font-display mt-2 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--dr-ink)]">
                  {roleInfo.sampleTitle}
                </h2>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                  {roleInfo.sampleNote}
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setTitle(roleInfo.sampleTitle);
                      setNote(roleInfo.sampleNote);
                      setSelectedTag(roleInfo.sampleTag);
                      setDetailsOpen(true);
                    }}
                    className="dr-btn-primary inline-flex min-h-[46px] w-full items-center justify-center px-5 text-[0.9375rem] font-semibold sm:w-auto"
                  >
                    Use this starter
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeedView("samples")}
                    className="dr-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center px-5 text-[0.9375rem] font-semibold sm:w-auto"
                  >
                    Browse sample reel
                  </button>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {visibleFrames.slice(0, 6).map((frame) => {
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
                        <h3 className="font-display mt-2 text-[1.1875rem] font-bold leading-[1.25] tracking-[-0.02em] text-[var(--dr-ink)]">
                          <button
                            type="button"
                            onClick={() => setSelectedId(frame.id)}
                            className="text-left underline-offset-4 hover:underline"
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
                                aria-label="Delete log"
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
            )}
          </section>
        </div>

        {/* Right Rail — Calm, Focused Summary */}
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
                  Quick start ({checklistDoneCount}/3)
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

          {/* Simple Workspace Shortcuts */}
          <div className="rounded-[22px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-3">
            <Link
              href="/app/library"
              className="flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 text-[0.9375rem] font-medium hover:bg-[var(--dr-surface-tint)]"
            >
              <span className="flex items-center gap-2.5">
                <FolderOpen className="h-4 w-4 text-[var(--dr-primary)]" />
                Archive & library
              </span>
              <span className="font-mono-num text-[0.8125rem] text-[var(--dr-ink-muted)]">
                {photoCount} media
              </span>
            </Link>
            <Link
              href="/app/circle"
              className="flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 text-[0.9375rem] font-medium hover:bg-[var(--dr-surface-tint)]"
            >
              <span className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-[var(--dr-primary)]" />
                Team & peers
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
                Weekly recap card
              </span>
              <span className="text-[0.8125rem] text-[var(--dr-ink-muted)]">PNG</span>
            </Link>
          </div>
        </aside>
      </main>

      <FrameDetailOverlay
        frame={selectedFrame}
        allFrames={visibleFrames.length > 0 ? visibleFrames : state.frames}
        onClose={() => setSelectedId(null)}
        onSelectFrame={(f) => setSelectedId(f.id)}
      />
    </AppShell>
  );
}
