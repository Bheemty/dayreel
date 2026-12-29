"use client";

import { useSyncExternalStore } from "react";

export type Discipline = "UI" | "Code" | "Sketch" | "Ship" | "Study" | "Data" | "Write";

export type UserRoleId =
  | "designer"
  | "developer"
  | "analyst"
  | "writer"
  | "founder"
  | "student"
  | "maker";

export interface RoleProfile {
  id: UserRoleId;
  label: string;
  shortLabel: string;
  tagline: string;
  promptPlaceholder: string;
  sampleTitle: string;
  sampleNote: string;
  sampleTag: Discipline;
  recapLine: string;
  defaultGoal: number;
  tags: Discipline[];
}

export const ROLE_PROFILES: RoleProfile[] = [
  {
    id: "designer",
    label: "Product Designer",
    shortLabel: "Designers",
    tagline: "Keep daily UI explorations, wireframes, and critiques in one living reel.",
    promptPlaceholder: "Refined checkout states or sketched a flow...",
    sampleTitle: "Refined warm ivory contrast ramp for onboarding",
    sampleNote: "Tested five ink weights in natural daylight and locked the accessible secondary text token.",
    sampleTag: "UI",
    recapLine: "A crisp week of interface craft.",
    defaultGoal: 5,
    tags: ["UI", "Sketch", "Ship", "Code", "Study"],
  },
  {
    id: "developer",
    label: "Software Developer",
    shortLabel: "Developers",
    tagline: "Turn quiet commits, architecture fixes, and shipped PRs into visible proof.",
    promptPlaceholder: "Merged a PR, squashed a bug, or benchmarked...",
    sampleTitle: "Cut API cold-start latency by caching config reads",
    sampleNote: "Replaced repeated database lookups with an in-memory TTL store and added regression tests.",
    sampleTag: "Code",
    recapLine: "Steady commits, zero drama.",
    defaultGoal: 5,
    tags: ["Code", "Ship", "Study", "Data", "Write"],
  },
  {
    id: "analyst",
    label: "Data Analyst",
    shortLabel: "Analysts",
    tagline: "Log SQL discoveries, cohort charts, and dashboard drops without writing memos.",
    promptPlaceholder: "Mapped a funnel drop-off or shipped a chart...",
    sampleTitle: "Identified Week 2 retention lift in cohort report",
    sampleNote: "Segmented onboarding completers by role and uncovered a clearer activation pattern.",
    sampleTag: "Data",
    recapLine: "Turning raw rows into clarity.",
    defaultGoal: 4,
    tags: ["Data", "Study", "Write", "Ship", "Code"],
  },
  {
    id: "writer",
    label: "Writer & PM",
    shortLabel: "Writers & PMs",
    tagline: "Capture daily drafts, specs, user notes, and editorial threads as you think.",
    promptPlaceholder: "Drafted a section, ran an interview, or scoped...",
    sampleTitle: "Outlined Q1 activation spec from five user calls",
    sampleNote: "Trimmed three redundant setup fields and moved the first win ahead of account settings.",
    sampleTag: "Write",
    recapLine: "Pages drafted, decisions clarified.",
    defaultGoal: 5,
    tags: ["Write", "Study", "Ship", "Data", "Sketch"],
  },
  {
    id: "founder",
    label: "Founder & Builder",
    shortLabel: "Founders",
    tagline: "Share real momentum with early users, mentors, and future teammates.",
    promptPlaceholder: "Talked to a customer, launched an update, or...",
    sampleTitle: "Walked three early testers through the mobile flow",
    sampleNote: "Logged two friction spots on small screens and queued the nav drawer polish right away.",
    sampleTag: "Ship",
    recapLine: "Shipping daily in the open.",
    defaultGoal: 6,
    tags: ["Ship", "Write", "UI", "Code", "Data"],
  },
  {
    id: "student",
    label: "Student & Learner",
    shortLabel: "Students",
    tagline: "Build proof of your 30-day sprint while mastering design, code, or analytics.",
    promptPlaceholder: "Finished a chapter, built a lab, or solved...",
    sampleTitle: "Completed first responsive CSS grid case study",
    sampleNote: "Documented mobile breakpoint decisions so future recruiters can see how I reason.",
    sampleTag: "Study",
    recapLine: "One focused session at a time.",
    defaultGoal: 5,
    tags: ["Study", "Code", "UI", "Data", "Write"],
  },
  {
    id: "maker",
    label: "Creator & Maker",
    shortLabel: "Everyday makers",
    tagline: "Photography, music loops, journaling, fitness, or any daily craft worth keeping.",
    promptPlaceholder: "Captured a photo, mixed a loop, or practiced...",
    sampleTitle: "Evening light study on handmade ceramic vessels",
    sampleNote: "Shot ten frames near the studio window before sunset and kept the calmest composition.",
    sampleTag: "Sketch",
    recapLine: "Showing up for the craft.",
    defaultGoal: 4,
    tags: ["Sketch", "Study", "Ship", "Write", "UI"],
  },
];

export const ROLE_MAP: Record<UserRoleId, RoleProfile> = ROLE_PROFILES.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<UserRoleId, RoleProfile>
);

export interface ReelNote {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: string;
  isMine?: boolean;
}

export const QUICK_NOTE_PRESETS = [
  "Clean hierarchy",
  "Ship this",
  "Smart tweak",
  "Love the rhythm",
];

export interface ReelFrame {
  id: string;
  dayNumber: number;
  title: string;
  note: string;
  body?: string;
  externalUrl?: string;
  highlights?: string[];
  discipline: Discipline;
  authorHandle: string;
  authorName: string;
  timestamp: string;
  image?: string;
  images?: string[];
  tint: "ivory" | "cobalt" | "coral" | "slate";
  pulses: number;
  pulsedByMe: boolean;
  notes?: ReelNote[];
  isUserCreated?: boolean;
  aspect: "portrait" | "square" | "landscape";
}

export function getFrameNotes(frame: ReelFrame): ReelNote[] {
  return Array.isArray(frame.notes) ? frame.notes : [];
}

export function getFrameImages(frame: ReelFrame): string[] {
  if (Array.isArray(frame.images) && frame.images.length > 0) {
    return frame.images.filter(Boolean);
  }
  return frame.image ? [frame.image] : [];
}

export interface CircleMember {
  handle: string;
  name: string;
  role: string;
  streak: number;
  checkedInToday: boolean;
  lastNote: string;
}

export interface LocalAccount {
  email: string;
  password: string;
  displayName: string;
  handle: string;
  role: UserRoleId;
  onboarded: boolean;
}

export interface DayReelState {
  handle: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
  role: UserRoleId;
  weeklyGoal: number;
  reminderTime: string;
  streakFreezes: number;
  isSignedIn: boolean;
  currentEmail: string;
  onboarded: boolean;
  sharedLinkOnce: boolean;
  checklistDismissed: boolean;
  circleMembers: CircleMember[];
  accounts: LocalAccount[];
  frames: ReelFrame[];
  streakDays: boolean[]; // 42 days, index 41 = today
  recapTitle: string;
  recapTheme: "ivory" | "obsidian" | "cobalt" | "coral";
  showWatermark: boolean;
}

export const DISCIPLINES: Discipline[] = ["UI", "Code", "Sketch", "Ship", "Study"];
export const ALL_DISCIPLINES: Discipline[] = [
  "UI",
  "Code",
  "Sketch",
  "Ship",
  "Study",
  "Data",
  "Write",
];

// Seeded sample studio frames — transparently labeled as sample frames, zero fake user metrics or testimonials
const INITIAL_FRAMES: ReelFrame[] = [
  {
    id: "sample-1",
    dayNumber: 42,
    title: "Warm travertine swatch study for the morning theme",
    note: "Calibrated ivory and slate ink contrast before locking the final surface ramp. Avoiding pure white keeps long sessions easy on the eyes.",
    body: "Instead of starting from a stark white canvas, I gathered warm paper and matte cobalt swatches under morning window light to see how shadows behave without feeling sterile.\n\nFrom there, I paired a warm ivory canvas (#F6F3EC) with deep slate ink (#141820) and kept Electric Cobalt strictly for primary actions and active progress rings. Every text token was checked for comfortable daytime and evening readability before rolling it across components.",
    highlights: [
      "Zero pure #FFFFFF or #000000 across light and dark ramps",
      "Paired warm ivory surfaces with Electric Cobalt and Signal Coral",
      "Checked secondary text legibility before locking card styles",
    ],
    discipline: "UI",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "Today, 09:42",
    image: "/frames/frame-swatches.jpg",
    images: [
      "/frames/frame-swatches.jpg",
      "/frames/frame-ceramic.jpg",
      "/frames/frame-desk.jpg",
    ],
    tint: "ivory",
    pulses: 4,
    pulsedByMe: false,
    notes: [
      {
        id: "note-s1-1",
        authorName: "Amara O.",
        authorHandle: "amara",
        text: "That warm ivory base reads so much calmer than bright white.",
        timestamp: "2h ago",
      },
      {
        id: "note-s1-2",
        authorName: "Seyi A.",
        authorHandle: "seyi",
        text: "Smart tweak keeping cobalt strictly for actions and progress rings.",
        timestamp: "45m ago",
      },
    ],
    aspect: "square",
  },
  {
    id: "sample-2",
    dayNumber: 41,
    title: "Dot-grid layout explorations before opening Figma",
    note: "Sketched six timeline proportions on paper in ten minutes. Two survived and went straight into the prototype.",
    body: "Jumping straight into high-fidelity components usually locks you into the first average layout. Starting on dot-grid paper forced every frame to earn its space with rough rectangles first.\n\nThe winning sketch separated quick 10-second daily capture from deeper storytelling — letting a post stay minimal on the feed while unfolding into a full gallery when someone wants to inspect the process.",
    highlights: [
      "Six rapid thumb-zone layouts explored in under 10 minutes",
      "Separated daily capture flow from long-form reading view",
    ],
    discipline: "Sketch",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "Yesterday, 18:15",
    image: "/frames/frame-sketch.jpg",
    images: [
      "/frames/frame-sketch.jpg",
      "/frames/frame-prototype.jpg",
    ],
    tint: "ivory",
    pulses: 3,
    pulsedByMe: false,
    notes: [
      {
        id: "note-s2-1",
        authorName: "Damilola K.",
        authorHandle: "damilola",
        text: "Separating quick capture from the full case-study view is such a clean call.",
        timestamp: "Yesterday",
      },
    ],
    aspect: "square",
  },
  {
    id: "sample-3",
    dayNumber: 40,
    title: "Quiet morning desk reset and typography spec",
    note: "Paired Bricolage Grotesque with DM Sans and set Roboto Mono strictly for timestamps and streak counters.",
    body: "Typography carries almost all the mood in a content-first product. I wanted headlines to feel distinctly human and creative without tipping into gimmicky display fonts.\n\nBricolage Grotesque anchors titles with warm ink-traps, DM Sans stays calm for body notes, Instrument Serif handles standalone Friday Recap quotes, and Roboto Mono keeps streak figures aligned with tabular numerals.",
    highlights: [
      "Zero overlap with generic default SaaS font pairings",
      "Tabular numerals prevent streak counters from shifting width",
    ],
    discipline: "Study",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "2 days ago",
    image: "/frames/frame-desk.jpg",
    images: [
      "/frames/frame-desk.jpg",
      "/mockups/dayreel-07-notebook-mug.jpg",
    ],
    tint: "cobalt",
    pulses: 5,
    pulsedByMe: true,
    aspect: "square",
  },
  {
    id: "sample-4",
    dayNumber: 39,
    title: "Linen studio hoodie and tee embroidery test",
    note: "Checked the three-frame mark density at 28 mm chest width. Keeping zero lettering inside the symbol makes it read instantly.",
    body: "A logo mark has to survive real material, not just a crisp vector screen. I tested the standalone three-frame symbol embroidered on heavyweight slate-navy cotton alongside the full horizontal lockup printed on warm ivory.\n\nBecause there are no tiny letters trapped inside the rounded bars, the silhouette stays balanced at favicon scale and across folded fabric texture.",
    highlights: [
      "Standalone abstract mark for embroidery and app icons",
      "Balanced horizontal lockup for unbleached tees and totes",
    ],
    discipline: "Ship",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "3 days ago",
    image: "/mockups/dayreel-01-apparel.jpg",
    images: [
      "/mockups/dayreel-01-apparel.jpg",
      "/mockups/dayreel-02-tote.jpg",
      "/mockups/dayreel-03-cap-pouch.jpg",
    ],
    tint: "slate",
    pulses: 6,
    pulsedByMe: false,
    aspect: "landscape",
  },
  {
    id: "sample-5",
    dayNumber: 38,
    title: "Scroll aperture light study",
    note: "Observed how soft sunlight clips across curved plaster. Used the same calm deceleration curve for our drawer transitions.",
    body: "Physical light never snaps harshly from zero to one hundred. Watching morning sun arc across curved studio plaster reminded me why ease-out deceleration feels calm and confident in interfaces.\n\nApplied that same gentle settle across drawer slides, portfolio overlay opens, and hover scale responses — paired with instant fallbacks when reduced motion is enabled.",
    discipline: "Study",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "4 days ago",
    image: "/frames/frame-architecture.jpg",
    images: ["/frames/frame-architecture.jpg"],
    tint: "coral",
    pulses: 2,
    pulsedByMe: false,
    aspect: "portrait",
  },
  {
    id: "sample-6",
    dayNumber: 37,
    title: "Physical card deck and ceramic mug colorway",
    note: "Compared matte cobalt glaze against terracotta saucer warmth for the welcome kit direction.",
    body: "Testing physical references side-by-side keeps digital palettes grounded. Cobalt reads crisp and focused next to warm terracotta clay, which helped finalize the balance between our primary blue accent and coral pulse reactions.",
    discipline: "UI",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "5 days ago",
    image: "/frames/frame-ceramic.jpg",
    images: [
      "/frames/frame-ceramic.jpg",
      "/frames/frame-swatches.jpg",
    ],
    tint: "cobalt",
    pulses: 3,
    pulsedByMe: false,
    aspect: "square",
  },
  {
    id: "sample-7",
    dayNumber: 36,
    title: "Canvas tote print proof in natural daylight",
    note: "Adjusted ink saturation so the lockup absorbs naturally into unbleached cotton weave instead of sitting like a sticker.",
    body: "Lowered screen contrast slightly during compositing so the weave highlights and soft leaf shadows pass cleanly through the dark slate wordmark and cobalt icon bars.",
    discipline: "Ship",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "6 days ago",
    image: "/mockups/dayreel-02-tote.jpg",
    images: [
      "/mockups/dayreel-02-tote.jpg",
      "/mockups/dayreel-08-mailer-stickers.jpg",
    ],
    tint: "ivory",
    pulses: 4,
    pulsedByMe: false,
    aspect: "landscape",
  },
  {
    id: "sample-8",
    dayNumber: 35,
    title: "Phone and acrylic block depth prototype",
    note: "Tested card elevation shadows with physical tracing paper and a single cobalt block under morning window light.",
    body: "Rather than heavy drop shadows that muddy light mode, stacking a subtle hairline border with a soft diffused ambient shadow reproduces the quiet lift of tracing paper on warm stone.",
    discipline: "Code",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "1 week ago",
    image: "/frames/frame-prototype.jpg",
    images: ["/frames/frame-prototype.jpg"],
    tint: "slate",
    pulses: 2,
    pulsedByMe: false,
    aspect: "square",
  },
  {
    id: "sample-9",
    dayNumber: 34,
    title: "Blind-debossed build journal cover proof",
    note: "Paired the subtle pressed linen cover with a deep cobalt mug for the studio desk reference shot.",
    body: "The tactile build journal captures the spirit behind DayReel: quiet daily consistency over noisy social performance. Blind debossing lets the mark sit subtly inside the natural linen fibers.",
    discipline: "Ship",
    authorHandle: "taye",
    authorName: "Taye Abolarin",
    timestamp: "8 days ago",
    image: "/mockups/dayreel-07-notebook-mug.jpg",
    images: [
      "/mockups/dayreel-07-notebook-mug.jpg",
      "/mockups/dayreel-04-scarf.jpg",
    ],
    tint: "ivory",
    pulses: 5,
    pulsedByMe: false,
    aspect: "landscape",
  },
];

// Deterministic 42-day sample pattern
const INITIAL_STREAK_DAYS: boolean[] = [
  true, true, false, true, true, true, true,
  true, true, true, false, true, true, true,
  false, true, true, true, true, true, true,
  true, false, true, true, true, true, true,
  true, true, true, true, true, true, true,
  true, true, true, true, true, true, true,
];

export const SAMPLE_CIRCLE: CircleMember[] = [
  {
    handle: "taye",
    name: "Taye Abolarin",
    role: "Product Designer",
    streak: 19,
    checkedInToday: true,
    lastNote: "Morning swatch ramp and hero frame study",
  },
  {
    handle: "amara",
    name: "Amara O.",
    role: "Data Analyst (sample)",
    streak: 12,
    checkedInToday: true,
    lastNote: "Shipped cohort retention SQL view",
  },
  {
    handle: "damilola",
    name: "Damilola K.",
    role: "Developer (sample)",
    streak: 9,
    checkedInToday: false,
    lastNote: "Cut mobile image bundle size",
  },
  {
    handle: "seyi",
    name: "Seyi A.",
    role: "Writer & PM (sample)",
    streak: 14,
    checkedInToday: true,
    lastNote: "Drafted weekly sprint summary",
  },
];

export const REMINDER_OPTIONS_12H = [
  "9:00 AM",
  "12:00 PM",
  "2:00 PM",
  "6:00 PM",
  "9:00 PM",
];

export function formatReminderTime(raw: string): string {
  if (!raw) return "6:00 PM";
  if (/AM|PM/i.test(raw)) return raw;
  const match = /^(\d{1,2}):(\d{2})$/.exec(raw.trim());
  if (!match) return raw;
  const hour24 = Number(match[1]);
  const mins = match[2];
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${mins} ${suffix}`;
}

const INITIAL_STATE: DayReelState = {
  handle: "taye",
  displayName: "Taye Abolarin",
  bio: "Product designer collecting daily interface sketches, layout tests, and shipping notes.",
  avatarUrl: undefined,
  role: "designer",
  weeklyGoal: 5,
  reminderTime: "6:00 PM",
  streakFreezes: 2,
  isSignedIn: false,
  currentEmail: "",
  onboarded: false,
  sharedLinkOnce: false,
  checklistDismissed: false,
  circleMembers: SAMPLE_CIRCLE,
  accounts: [],
  frames: INITIAL_FRAMES,
  streakDays: INITIAL_STREAK_DAYS,
  recapTitle: "A quiet week of steady craft.",
  recapTheme: "ivory",
  showWatermark: true,
};

const STORAGE_KEY = "dayreel-studio-state-v2";

let cachedRaw: string | null = null;
let cachedState: DayReelState = INITIAL_STATE;
const listeners = new Set<() => void>();

function emitChange() {
  for (const l of listeners) l();
}

function getSnapshot(): DayReelState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = INITIAL_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<DayReelState>;
    cachedState = {
      ...INITIAL_STATE,
      ...parsed,
      reminderTime: formatReminderTime(parsed.reminderTime || INITIAL_STATE.reminderTime),
      circleMembers:
        Array.isArray(parsed.circleMembers) ? parsed.circleMembers : SAMPLE_CIRCLE,
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
      frames: Array.isArray(parsed.frames) && parsed.frames.length > 0 ? parsed.frames : INITIAL_FRAMES,
      streakDays:
        Array.isArray(parsed.streakDays) && parsed.streakDays.length === 42
          ? parsed.streakDays
          : INITIAL_STREAK_DAYS,
    };
    return cachedState;
  } catch {
    return cachedState;
  }
}

function getServerSnapshot(): DayReelState {
  return INITIAL_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRaw = null;
      emitChange();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function commitState(updater: (prev: DayReelState) => DayReelState) {
  if (typeof window === "undefined") return;
  const next = updater(getSnapshot());
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedState = next;
  } catch {
    cachedState = next;
  }
  emitChange();
}

export function useDayReelState(): DayReelState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function computeCurrentStreak(days: boolean[]): number {
  let count = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i]) count++;
    else break;
  }
  return count;
}

export function computeBestStreak(days: boolean[]): number {
  let best = 0;
  let running = 0;
  for (const d of days) {
    if (d) {
      running++;
      if (running > best) best = running;
    } else {
      running = 0;
    }
  }
  return best;
}

export function registerAccount(input: {
  displayName: string;
  email: string;
  password: string;
}): { ok: boolean; error?: string } {
  const email = input.email.trim().toLowerCase();
  const displayName = input.displayName.trim();
  if (!displayName) return { ok: false, error: "Add your name so friends recognize your reel." };
  if (!email || !email.includes("@")) return { ok: false, error: "Enter a valid email address." };
  if (input.password.length < 6) {
    return { ok: false, error: "Use at least 6 characters for your password." };
  }

  const state = getSnapshot();
  if (state.accounts.some((a) => a.email === email)) {
    return { ok: false, error: "That email already has an account. Log in instead." };
  }

  const slug =
    displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 20) || "builder";

  const newAccount: LocalAccount = {
    email,
    password: input.password,
    displayName,
    handle: slug,
    role: "designer",
    onboarded: false,
  };

  commitState((prev) => ({
    ...prev,
    isSignedIn: true,
    currentEmail: email,
    displayName,
    handle: slug,
    onboarded: false,
    streakFreezes: 2,
    accounts: [newAccount, ...prev.accounts],
  }));
  return { ok: true };
}

export function loginAccount(input: {
  email: string;
  password: string;
}): { ok: boolean; error?: string } {
  const email = input.email.trim().toLowerCase();
  const state = getSnapshot();
  const match = state.accounts.find((a) => a.email === email);
  if (!match) {
    return { ok: false, error: "No local account found for that email. Sign up first or try the demo." };
  }
  if (match.password !== input.password) {
    return { ok: false, error: "Password does not match this account." };
  }
  commitState((prev) => ({
    ...prev,
    isSignedIn: true,
    currentEmail: match.email,
    displayName: match.displayName,
    handle: match.handle,
    role: match.role,
    onboarded: match.onboarded,
  }));
  return { ok: true };
}

export function loginDemoAccount() {
  commitState((prev) => ({
    ...prev,
    isSignedIn: true,
    currentEmail: "taye@dayreel.app",
    displayName: prev.displayName || "Taye Abolarin",
    handle: prev.handle || "taye",
    onboarded: true,
  }));
}

export function signOutAccount() {
  commitState((prev) => ({
    ...prev,
    isSignedIn: false,
    currentEmail: "",
  }));
}

export function completeOnboarding(input: {
  displayName: string;
  handle: string;
  role: UserRoleId;
  weeklyGoal: number;
  reminderTime: string;
  firstFrameTitle?: string;
}) {
  const cleanHandle =
    input.handle
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "")
      .slice(0, 24) || "builder";
  const roleInfo = ROLE_MAP[input.role];
  commitState((prev) => {
    const nextAccounts = prev.accounts.map((a) =>
      a.email === prev.currentEmail
        ? { ...a, displayName: input.displayName.trim() || a.displayName, handle: cleanHandle, role: input.role, onboarded: true }
        : a
    );
    const nextFrames = [...prev.frames];
    const nextDays = [...prev.streakDays];
    if (input.firstFrameTitle?.trim()) {
      const maxDay = nextFrames.reduce((m, f) => Math.max(m, f.dayNumber), 42);
      nextFrames.unshift({
        id: `drop-${Date.now()}`,
        dayNumber: maxDay + 1,
        title: input.firstFrameTitle.trim(),
        note: "First frame logged during onboarding. Day 1 momentum unlocked.",
        discipline: roleInfo.sampleTag,
        authorHandle: cleanHandle,
        authorName: input.displayName.trim() || prev.displayName,
        timestamp: "Just now",
        tint: "cobalt",
        pulses: 1,
        pulsedByMe: true,
        isUserCreated: true,
        aspect: "square",
      });
      nextDays[nextDays.length - 1] = true;
    }
    return {
      ...prev,
      displayName: input.displayName.trim() || prev.displayName,
      handle: cleanHandle,
      role: input.role,
      bio: roleInfo.tagline,
      recapTitle: roleInfo.recapLine,
      weeklyGoal: input.weeklyGoal,
      reminderTime: input.reminderTime,
      onboarded: true,
      isSignedIn: true,
      streakFreezes: Math.max(prev.streakFreezes, 2),
      accounts: nextAccounts,
      frames: nextFrames,
      streakDays: nextDays,
    };
  });
}

export function useStreakFreeze() {
  commitState((prev) => {
    if (prev.streakFreezes <= 0) return prev;
    // Restore the most recent missed day in the 42-day board
    const nextDays = [...prev.streakDays];
    const missedIdx = nextDays.lastIndexOf(false);
    if (missedIdx !== -1) nextDays[missedIdx] = true;
    return {
      ...prev,
      streakFreezes: prev.streakFreezes - 1,
      streakDays: nextDays,
    };
  });
}

export function markSharedLink() {
  commitState((prev) => ({ ...prev, sharedLinkOnce: true }));
}

export function dismissChecklist() {
  commitState((prev) => ({ ...prev, checklistDismissed: true }));
}

export function updateProfile(
  patch: Partial<
    Pick<
      DayReelState,
      "displayName" | "handle" | "bio" | "role" | "weeklyGoal" | "reminderTime" | "avatarUrl"
    >
  >
) {
  commitState((prev) => {
    const cleanHandle =
      patch.handle !== undefined
        ? patch.handle
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, "")
            .slice(0, 24) || prev.handle
        : prev.handle;
    const nextAccounts = prev.accounts.map((a) =>
      a.email === prev.currentEmail
        ? {
            ...a,
            displayName: patch.displayName ?? a.displayName,
            handle: cleanHandle,
            role: patch.role ?? a.role,
          }
        : a
    );
    return {
      ...prev,
      ...patch,
      handle: cleanHandle,
      reminderTime:
        patch.reminderTime !== undefined
          ? formatReminderTime(patch.reminderTime)
          : prev.reminderTime,
      accounts: nextAccounts,
    };
  });
}

export function addCircleMember(input: {
  name: string;
  handle: string;
  role: string;
}): { ok: boolean; error?: string } {
  const name = input.name.trim();
  const handle = input.handle
    .trim()
    .toLowerCase()
    .replace(/^@+/, "")
    .replace(/[^a-z0-9-_]/g, "");
  if (!name) return { ok: false, error: "Enter a name for this person." };
  if (!handle) return { ok: false, error: "Enter a short handle (letters or numbers)." };
  const state = getSnapshot();
  if (state.circleMembers.some((m) => m.handle === handle)) {
    return { ok: false, error: `@${handle} is already in your circle.` };
  }
  const member: CircleMember = {
    handle,
    name,
    role: input.role.trim() || "Builder",
    streak: 1,
    checkedInToday: false,
    lastNote: "Joined your accountability circle",
  };
  commitState((prev) => ({
    ...prev,
    circleMembers: [...prev.circleMembers, member],
  }));
  return { ok: true };
}

export function removeCircleMember(handle: string) {
  commitState((prev) => ({
    ...prev,
    circleMembers: prev.circleMembers.filter((m) => m.handle !== handle),
  }));
}

export function deleteAccount() {
  commitState((prev) => {
    const remaining = prev.accounts.filter((a) => a.email !== prev.currentEmail);
    return {
      ...INITIAL_STATE,
      accounts: remaining,
      isSignedIn: false,
      currentEmail: "",
      onboarded: false,
    };
  });
}

export function addFrame(input: {
  title: string;
  note?: string;
  body?: string;
  externalUrl?: string;
  highlights?: string[];
  discipline: Discipline;
  image?: string;
  images?: string[];
  tint?: ReelFrame["tint"];
}): ReelFrame {
  const state = getSnapshot();
  const maxDay = state.frames.reduce((m, f) => Math.max(m, f.dayNumber), 42);
  const gallery =
    input.images && input.images.length > 0
      ? input.images
      : input.image
      ? [input.image]
      : [];
  const rawUrl = input.externalUrl?.trim();
  const safeUrl =
    rawUrl && !/^https?:\/\//i.test(rawUrl) ? `https://${rawUrl}` : rawUrl;
  const newFrame: ReelFrame = {
    id: `drop-${Date.now()}`,
    dayNumber: maxDay + 1,
    title: input.title.trim(),
    note:
      input.note?.trim() ||
      "Captured straight into the living reel. Progress beats perfection.",
    body: input.body?.trim() || undefined,
    externalUrl: safeUrl || undefined,
    highlights:
      input.highlights && input.highlights.length > 0
        ? input.highlights
        : undefined,
    discipline: input.discipline,
    authorHandle: state.handle,
    authorName: state.displayName,
    timestamp: "Just now",
    image: gallery[0],
    images: gallery.length > 0 ? gallery : undefined,
    tint: input.tint ?? "cobalt",
    pulses: 1,
    pulsedByMe: true,
    isUserCreated: true,
    aspect: "square",
  };
  commitState((prev) => {
    const nextDays = [...prev.streakDays];
    nextDays[nextDays.length - 1] = true;
    return {
      ...prev,
      frames: [newFrame, ...prev.frames],
      streakDays: nextDays,
    };
  });
  return newFrame;
}

export function deleteFrame(id: string) {
  commitState((prev) => ({
    ...prev,
    frames: prev.frames.filter((f) => f.id !== id),
  }));
}

export function togglePulse(id: string) {
  commitState((prev) => ({
    ...prev,
    frames: prev.frames.map((f) => {
      if (f.id !== id) return f;
      const nextPulsed = !f.pulsedByMe;
      return {
        ...f,
        pulsedByMe: nextPulsed,
        pulses: Math.max(0, f.pulses + (nextPulsed ? 1 : -1)),
      };
    }),
  }));
}

export function addFrameNote(
  frameId: string,
  rawText: string
): { ok: boolean; error?: string } {
  const text = rawText.trim().slice(0, 280);
  if (!text) return { ok: false, error: "Write a short note before posting." };
  const state = getSnapshot();
  const note: ReelNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorName: state.displayName || "Builder",
    authorHandle: state.handle || "you",
    text,
    timestamp: "Just now",
    isMine: true,
  };
  commitState((prev) => ({
    ...prev,
    frames: prev.frames.map((f) => {
      if (f.id !== frameId) return f;
      return { ...f, notes: [note, ...getFrameNotes(f)] };
    }),
  }));
  return { ok: true };
}

export function deleteFrameNote(frameId: string, noteId: string) {
  commitState((prev) => ({
    ...prev,
    frames: prev.frames.map((f) => {
      if (f.id !== frameId) return f;
      return { ...f, notes: getFrameNotes(f).filter((n) => n.id !== noteId) };
    }),
  }));
}

export function toggleStreakDay(index: number) {
  commitState((prev) => {
    if (index < 0 || index >= prev.streakDays.length) return prev;
    const nextDays = [...prev.streakDays];
    nextDays[index] = !nextDays[index];
    return { ...prev, streakDays: nextDays };
  });
}

export function markTodayComplete() {
  commitState((prev) => {
    const nextDays = [...prev.streakDays];
    nextDays[nextDays.length - 1] = true;
    return { ...prev, streakDays: nextDays };
  });
}

export function updateRecap(
  patch: Partial<
    Pick<
      DayReelState,
      "recapTitle" | "recapTheme" | "showWatermark" | "handle" | "displayName" | "bio" | "role"
    >
  >
) {
  commitState((prev) => ({ ...prev, ...patch }));
}

export function resetDayReelDemo() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  cachedRaw = null;
  cachedState = INITIAL_STATE;
  emitChange();
}
