"use client";

import { useSyncExternalStore } from "react";

export type Discipline = "UI" | "Code" | "Sketch" | "Ship" | "Study" | "Data" | "Write";

export type BuiltInRoleId =
  | "designer"
  | "frontend"
  | "developer"
  | "analyst"
  | "ai"
  | "devops"
  | "qa"
  | "security"
  | "pm"
  | "writer"
  | "founder"
  | "student"
  | "maker";

export type UserRoleId = BuiltInRoleId | (string & {});

export interface RoleTagOption {
  id: Discipline;
  label: string;
}

export interface RoleStarter {
  label: string;
  title: string;
  tag: Discipline;
}

export interface RoleProfile {
  id: UserRoleId;
  label: string;
  shortLabel: string;
  category: "Design" | "Engineering" | "Data & AI" | "Product & Growth" | "Learning";
  noun: string;
  dashboardHeading: string;
  dashboardSub: string;
  tagline: string;
  promptPlaceholder: string;
  notePlaceholder: string;
  sampleTitle: string;
  sampleNote: string;
  sampleTag: Discipline;
  recapLine: string;
  defaultGoal: number;
  tags: Discipline[];
  roleTags: RoleTagOption[];
  quickStarters: RoleStarter[];
  checklistStep2: string;
  checklistStep3: string;
  isCustom?: boolean;
}

export const ROLE_PROFILES: RoleProfile[] = [
  {
    id: "designer",
    label: "Product & UI/UX",
    shortLabel: "Designers",
    category: "Design",
    noun: "design drop",
    dashboardHeading: "What did you refine today",
    dashboardSub: "Log one flow, screen, or critique — keep it honest and fast.",
    tagline: "Keep daily UI explorations, wireframes, and critiques in one living reel.",
    promptPlaceholder: "What UI or flow did you refine?",
    notePlaceholder: "Short context on the problem or tweak (optional)...",
    sampleTitle: "Refined warm ivory contrast ramp for onboarding",
    sampleNote: "Tested five ink weights in natural daylight and locked the accessible secondary text token.",
    sampleTag: "UI",
    recapLine: "A crisp week of interface craft.",
    defaultGoal: 5,
    tags: ["UI", "Sketch", "Ship", "Code", "Study"],
    roleTags: [
      { id: "UI", label: "UI" },
      { id: "Sketch", label: "Flow" },
      { id: "Ship", label: "Handoff" },
      { id: "Code", label: "Prototype" },
      { id: "Study", label: "Critique" },
    ],
    quickStarters: [
      { label: "UI polish", title: "Tightened spacing and hierarchy on ", tag: "UI" },
      { label: "Flow sketch", title: "Mapped a cleaner user flow for ", tag: "Sketch" },
      { label: "Design critique", title: "Reviewed feedback and updated ", tag: "Study" },
    ],
    checklistStep2: "Post your first design drop",
    checklistStep3: "Share your portfolio reel link",
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    shortLabel: "Frontend",
    category: "Engineering",
    noun: "ship log",
    dashboardHeading: "What did you build today",
    dashboardSub: "Capture shipped components, UI fixes, or performance wins in 10 seconds.",
    tagline: "Turn daily components, animation tweaks, and mobile fixes into visible proof.",
    promptPlaceholder: "What component or fix shipped?",
    notePlaceholder: "Browser, device, or metric note (optional)...",
    sampleTitle: "Fixed mobile drawer scroll lock and cut LCP images by 80%",
    sampleNote: "Replaced oversized JPEGs with progressive 960px crops and locked background scroll cleanly.",
    sampleTag: "Code",
    recapLine: "Smooth interfaces, shipped daily.",
    defaultGoal: 5,
    tags: ["Code", "UI", "Ship", "Study", "Data"],
    roleTags: [
      { id: "Code", label: "Component" },
      { id: "UI", label: "Styling" },
      { id: "Ship", label: "Release" },
      { id: "Data", label: "Perf" },
      { id: "Study", label: "Debug" },
    ],
    quickStarters: [
      { label: "UI build", title: "Implemented responsive UI for ", tag: "Code" },
      { label: "Bug fix", title: "Squashed layout/state bug in ", tag: "Study" },
      { label: "Perf win", title: "Improved load speed or bundle size on ", tag: "Data" },
    ],
    checklistStep2: "Log your first UI or PR ship",
    checklistStep3: "Share your public dev reel",
  },
  {
    id: "developer",
    label: "Backend & Full-Stack",
    shortLabel: "Backend",
    category: "Engineering",
    noun: "commit log",
    dashboardHeading: "What shipped today",
    dashboardSub: "Turn quiet commits, API fixes, and architecture notes into clear proof.",
    tagline: "Document shipped PRs, database fixes, and systems work without writing long memos.",
    promptPlaceholder: "What PR, API, or fix shipped?",
    notePlaceholder: "Latency, PR scope, or lesson learned (optional)...",
    sampleTitle: "Cut API cold-start latency by caching config reads",
    sampleNote: "Replaced repeated database lookups with an in-memory TTL store and added regression tests.",
    sampleTag: "Code",
    recapLine: "Steady commits, zero drama.",
    defaultGoal: 5,
    tags: ["Code", "Data", "Sketch", "Ship", "Write"],
    roleTags: [
      { id: "Code", label: "API" },
      { id: "Data", label: "Database" },
      { id: "Sketch", label: "Architecture" },
      { id: "Ship", label: "Merged" },
      { id: "Write", label: "Docs" },
    ],
    quickStarters: [
      { label: "Merged PR", title: "Shipped PR covering ", tag: "Ship" },
      { label: "Query tune", title: "Sped up database query for ", tag: "Data" },
      { label: "System note", title: "Refactored service logic for ", tag: "Code" },
    ],
    checklistStep2: "Post your first commit log",
    checklistStep3: "Share your engineering reel link",
  },
  {
    id: "analyst",
    label: "Data & BI Analyst",
    shortLabel: "Data & BI",
    category: "Data & AI",
    noun: "insight",
    dashboardHeading: "What did you uncover today",
    dashboardSub: "Keep SQL wins, dashboard updates, and clear takeaways in one calm timeline.",
    tagline: "Log SQL discoveries, cohort charts, and dashboard drops without writing long decks.",
    promptPlaceholder: "What query or chart moved forward?",
    notePlaceholder: "Source table, timeframe, or business takeaway (optional)...",
    sampleTitle: "Identified Week 2 retention lift in cohort report",
    sampleNote: "Segmented onboarding completers by role and uncovered a clearer activation pattern.",
    sampleTag: "Data",
    recapLine: "Turning raw rows into clarity.",
    defaultGoal: 4,
    tags: ["Data", "Code", "UI", "Write", "Study"],
    roleTags: [
      { id: "Data", label: "SQL" },
      { id: "UI", label: "Dashboard" },
      { id: "Code", label: "Pipeline" },
      { id: "Write", label: "Report" },
      { id: "Study", label: "Insight" },
    ],
    quickStarters: [
      { label: "SQL win", title: "Built clean query to measure ", tag: "Data" },
      { label: "Dashboard", title: "Updated dashboard view for ", tag: "UI" },
      { label: "Key insight", title: "Spotted trend or drop-off in ", tag: "Study" },
    ],
    checklistStep2: "Save your first data insight",
    checklistStep3: "Share your analytics proof link",
  },
  {
    id: "ai",
    label: "AI & ML Engineer",
    shortLabel: "AI / ML",
    category: "Data & AI",
    noun: "experiment",
    dashboardHeading: "What did you test today",
    dashboardSub: "Record eval runs, prompt tuning, datasets, and model updates in one place.",
    tagline: "Track real experiments, evaluations, and model improvements instead of losing notes.",
    promptPlaceholder: "What eval, prompt, or data ran?",
    notePlaceholder: "Baseline vs new score or failure mode spotted (optional)...",
    sampleTitle: "Cut hallucinated tool calls with stricter schema validation",
    sampleNote: "Benchmarked 40 edge-case prompts and added a lightweight fallback check before execution.",
    sampleTag: "Code",
    recapLine: "Sharper evals, cleaner signals.",
    defaultGoal: 5,
    tags: ["Code", "Data", "Study", "Write", "Ship"],
    roleTags: [
      { id: "Code", label: "Model" },
      { id: "Data", label: "Dataset" },
      { id: "Study", label: "Eval" },
      { id: "Write", label: "Notes" },
      { id: "Ship", label: "Deployed" },
    ],
    quickStarters: [
      { label: "Eval run", title: "Evaluated model or prompt change on ", tag: "Study" },
      { label: "Data prep", title: "Cleaned or labeled dataset for ", tag: "Data" },
      { label: "Shipped flow", title: "Integrated AI workflow into ", tag: "Ship" },
    ],
    checklistStep2: "Log your first experiment",
    checklistStep3: "Share your AI build log",
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    shortLabel: "DevOps",
    category: "Engineering",
    noun: "ops log",
    dashboardHeading: "What did you stabilize today",
    dashboardSub: "Log deploys, CI improvements, infra tweaks, and incidents resolved.",
    tagline: "Make invisible reliability work visible to your team and future hiring managers.",
    promptPlaceholder: "What deploy, CI, or alert improved?",
    notePlaceholder: "Build time saved, region, or runbook note (optional)...",
    sampleTitle: "Trimmed CI deploy pipeline from 9 minutes down to 3",
    sampleNote: "Split lint and typecheck into parallel steps and enabled dependency caching.",
    sampleTag: "Ship",
    recapLine: "Quiet infra, reliable deploys.",
    defaultGoal: 4,
    tags: ["Code", "Ship", "Data", "Write", "Study"],
    roleTags: [
      { id: "Code", label: "Infra" },
      { id: "Ship", label: "Deploy" },
      { id: "Data", label: "Metrics" },
      { id: "Write", label: "Runbook" },
      { id: "Study", label: "Fix" },
    ],
    quickStarters: [
      { label: "CI / Deploy", title: "Improved build or deploy pipeline for ", tag: "Ship" },
      { label: "Infra change", title: "Configured or hardened infra for ", tag: "Code" },
      { label: "Runbook", title: "Documented recovery steps for ", tag: "Write" },
    ],
    checklistStep2: "Add your first ops log",
    checklistStep3: "Share your reliability log link",
  },
  {
    id: "qa",
    label: "QA & Test Engineer",
    shortLabel: "QA",
    category: "Engineering",
    noun: "test note",
    dashboardHeading: "What did you verify today",
    dashboardSub: "Capture bugs caught, automated specs written, and release checks signed off.",
    tagline: "Give real visibility to every regression prevented and test flow automated.",
    promptPlaceholder: "What bug or test did you cover?",
    notePlaceholder: "Device, browser, or severity note (optional)...",
    sampleTitle: "Caught duplicate submit bug during mobile slow-network pass",
    sampleNote: "Added Playwright regression coverage on 360px viewport before the release went out.",
    sampleTag: "Study",
    recapLine: "Catching issues before users do.",
    defaultGoal: 5,
    tags: ["Code", "Study", "Ship", "Data", "Write"],
    roleTags: [
      { id: "Code", label: "Automation" },
      { id: "Study", label: "Bug found" },
      { id: "Ship", label: "Sign-off" },
      { id: "Data", label: "Coverage" },
      { id: "Write", label: "Test plan" },
    ],
    quickStarters: [
      { label: "Bug caught", title: "Caught edge-case bug in ", tag: "Study" },
      { label: "Auto test", title: "Added automated test coverage for ", tag: "Code" },
      { label: "Release pass", title: "Completed QA sign-off for ", tag: "Ship" },
    ],
    checklistStep2: "Log your first test note",
    checklistStep3: "Share your QA proof link",
  },
  {
    id: "security",
    label: "Cybersecurity",
    shortLabel: "Security",
    category: "Engineering",
    noun: "security note",
    dashboardHeading: "What did you harden today",
    dashboardSub: "Track audits, patches, lab walkthroughs, and policy updates cleanly.",
    tagline: "Build a crisp, non-sensitive proof trail of audits, fixes, and security learning.",
    promptPlaceholder: "What audit, patch, or lab ran?",
    notePlaceholder: "Keep it high-level — zero secrets or live exploit details.",
    sampleTitle: "Tightened session cookie flags and rotated staging keys",
    sampleNote: "Audited auth endpoints for missing rate limits and documented the checklist for future PRs.",
    sampleTag: "Study",
    recapLine: "Safer systems, step by step.",
    defaultGoal: 4,
    tags: ["Study", "Ship", "Code", "Data", "Write"],
    roleTags: [
      { id: "Study", label: "Audit" },
      { id: "Ship", label: "Patch" },
      { id: "Code", label: "Script" },
      { id: "Data", label: "Alert" },
      { id: "Write", label: "Policy" },
    ],
    quickStarters: [
      { label: "Audit note", title: "Audited permissions or auth flow for ", tag: "Study" },
      { label: "Patched risk", title: "Resolved dependency or config risk in ", tag: "Ship" },
      { label: "Security lab", title: "Completed defensive lab focused on ", tag: "Code" },
    ],
    checklistStep2: "Save your first security note",
    checklistStep3: "Share your public track record",
  },
  {
    id: "pm",
    label: "Product Manager",
    shortLabel: "Product",
    category: "Product & Growth",
    noun: "decision log",
    dashboardHeading: "What moved forward today",
    dashboardSub: "Save user calls, key specs, roadmap calls, and metrics checks in seconds.",
    tagline: "Keep crisp proof of product thinking, user learnings, and decisions shipped.",
    promptPlaceholder: "What spec or user call mattered?",
    notePlaceholder: "Why it mattered or what changed next (optional)...",
    sampleTitle: "Cut onboarding setup from 6 inputs down to 3",
    sampleNote: "Five user calls showed people dropped off when asked for preferences before seeing their workspace.",
    sampleTag: "Write",
    recapLine: "Clearer bets, faster alignment.",
    defaultGoal: 5,
    tags: ["Write", "Study", "Data", "Sketch", "Ship"],
    roleTags: [
      { id: "Write", label: "Spec" },
      { id: "Study", label: "User call" },
      { id: "Data", label: "Metric" },
      { id: "Sketch", label: "Wireframe" },
      { id: "Ship", label: "Launch" },
    ],
    quickStarters: [
      { label: "User call", title: "Synthesized takeaway from user call on ", tag: "Study" },
      { label: "Spec update", title: "Scoped requirements or flow for ", tag: "Write" },
      { label: "Metric check", title: "Reviewed launch metric for ", tag: "Data" },
    ],
    checklistStep2: "Add your first decision log",
    checklistStep3: "Share your weekly product log",
  },
  {
    id: "writer",
    label: "Tech Writer & Content",
    shortLabel: "Writers",
    category: "Product & Growth",
    noun: "draft log",
    dashboardHeading: "What did you write today",
    dashboardSub: "Keep daily docs, guides, editorial drafts, and research notes in one stream.",
    tagline: "Capture daily drafts, technical docs, and editorial threads as you think.",
    promptPlaceholder: "What draft or doc moved forward?",
    notePlaceholder: "Audience, word count, or link note (optional)...",
    sampleTitle: "Rewrote quickstart docs so new users finish in 3 minutes",
    sampleNote: "Trimmed dense setup paragraphs into a clean three-step checklist with copyable commands.",
    sampleTag: "Write",
    recapLine: "Pages drafted, ideas clarified.",
    defaultGoal: 5,
    tags: ["Write", "Study", "Ship", "Data", "Sketch"],
    roleTags: [
      { id: "Write", label: "Draft" },
      { id: "Study", label: "Research" },
      { id: "Ship", label: "Published" },
      { id: "Data", label: "SEO / Data" },
      { id: "Sketch", label: "Outline" },
    ],
    quickStarters: [
      { label: "Drafted doc", title: "Drafted section or guide for ", tag: "Write" },
      { label: "Published", title: "Shipped article or doc update on ", tag: "Ship" },
      { label: "Outline", title: "Outlined structure and angle for ", tag: "Sketch" },
    ],
    checklistStep2: "Log your first draft win",
    checklistStep3: "Share your writing reel link",
  },
  {
    id: "founder",
    label: "Founder & Builder",
    shortLabel: "Founders",
    category: "Product & Growth",
    noun: "milestone",
    dashboardHeading: "What shipped today",
    dashboardSub: "Share real momentum with early users, mentors, and future teammates.",
    tagline: "Build honest public momentum across product, growth, and customer talks.",
    promptPlaceholder: "What milestone shipped today?",
    notePlaceholder: "What moved the needle today (optional)...",
    sampleTitle: "Walked three early testers through the mobile flow",
    sampleNote: "Logged two friction spots on small screens and queued the nav drawer polish right away.",
    sampleTag: "Ship",
    recapLine: "Shipping daily in the open.",
    defaultGoal: 6,
    tags: ["Ship", "Write", "UI", "Code", "Data"],
    roleTags: [
      { id: "Ship", label: "Launch" },
      { id: "Write", label: "Customer" },
      { id: "Data", label: "Growth" },
      { id: "UI", label: "Product" },
      { id: "Code", label: "Build" },
    ],
    quickStarters: [
      { label: "Shipped", title: "Shipped improvement to ", tag: "Ship" },
      { label: "User chat", title: "Learned from customer talk about ", tag: "Write" },
      { label: "Growth step", title: "Tested outreach or landing change for ", tag: "Data" },
    ],
    checklistStep2: "Post your first milestone",
    checklistStep3: "Share your build-in-public link",
  },
  {
    id: "student",
    label: "Student & Learner",
    shortLabel: "Students",
    category: "Learning",
    noun: "study log",
    dashboardHeading: "What did you learn today",
    dashboardSub: "Turn daily labs, tutorials, and practice reps into a portfolio recruiters trust.",
    tagline: "Build proof of your learning sprint across design, code, data, or product.",
    promptPlaceholder: "What lesson or lab finished?",
    notePlaceholder: "One takeaway you want future-you to remember (optional)...",
    sampleTitle: "Completed first responsive CSS grid case study",
    sampleNote: "Documented mobile breakpoint decisions so future recruiters can see how I reason.",
    sampleTag: "Study",
    recapLine: "One focused session at a time.",
    defaultGoal: 5,
    tags: ["Study", "Code", "UI", "Data", "Write"],
    roleTags: [
      { id: "Study", label: "Lesson" },
      { id: "Code", label: "Lab" },
      { id: "UI", label: "Practice" },
      { id: "Data", label: "Project" },
      { id: "Write", label: "Notes" },
    ],
    quickStarters: [
      { label: "Finished lesson", title: "Completed lesson or chapter on ", tag: "Study" },
      { label: "Built lab", title: "Built small practice project for ", tag: "Code" },
      { label: "Study note", title: "Wrote summary notes covering ", tag: "Write" },
    ],
    checklistStep2: "Post your first study log",
    checklistStep3: "Share your learning streak link",
  },
];

// Keep backward-compatible lookup including legacy "maker" ID
const LEGACY_MAKER_PROFILE: RoleProfile = {
  ...ROLE_PROFILES[0],
  id: "maker",
  label: "Creator & Maker",
  shortLabel: "Makers",
  category: "Learning",
  noun: "daily frame",
  dashboardHeading: "What did you make today",
  dashboardSub: "Photography, music loops, journaling, or any daily craft worth keeping.",
  tagline: "Capture daily creative practice without chasing vanity likes.",
  sampleTitle: "Evening light study on handmade ceramic vessels",
  sampleNote: "Shot ten frames near the studio window before sunset and kept the calmest composition.",
  sampleTag: "Sketch",
  recapLine: "Showing up for the craft.",
};

export const ROLE_MAP: Record<string, RoleProfile> = {
  ...ROLE_PROFILES.reduce((acc, r) => {
    acc[r.id] = r;
    return acc;
  }, {} as Record<string, RoleProfile>),
  maker: LEGACY_MAKER_PROFILE,
};

// Rich domain-specific tag bank (12 per role) powering suggestions + type-ahead search
export const ROLE_SUGGESTED_TAGS: Record<string, RoleTagOption[]> = {
  designer: [
    { id: "UI", label: "UI" },
    { id: "Sketch", label: "UX Flow" },
    { id: "Sketch", label: "Wireframe" },
    { id: "UI", label: "Design System" },
    { id: "Code", label: "Prototype" },
    { id: "UI", label: "Typography" },
    { id: "UI", label: "Figma" },
    { id: "Study", label: "Accessibility" },
    { id: "Study", label: "User Research" },
    { id: "Study", label: "Critique" },
    { id: "Ship", label: "Handoff" },
    { id: "UI", label: "Motion" },
  ],
  frontend: [
    { id: "Code", label: "Component" },
    { id: "UI", label: "CSS / Layout" },
    { id: "Code", label: "React / Next" },
    { id: "UI", label: "Animation" },
    { id: "UI", label: "Responsive" },
    { id: "Study", label: "Accessibility" },
    { id: "Code", label: "State" },
    { id: "Data", label: "Perf" },
    { id: "Study", label: "Debug" },
    { id: "Code", label: "Testing" },
    { id: "Ship", label: "Release" },
    { id: "UI", label: "Mobile" },
  ],
  developer: [
    { id: "Code", label: "API" },
    { id: "Data", label: "Database" },
    { id: "Data", label: "SQL" },
    { id: "Code", label: "Auth" },
    { id: "Data", label: "Caching" },
    { id: "Sketch", label: "Architecture" },
    { id: "Code", label: "Refactor" },
    { id: "Code", label: "Queue / Job" },
    { id: "Study", label: "Bug Fix" },
    { id: "Code", label: "Tests" },
    { id: "Ship", label: "Merged PR" },
    { id: "Write", label: "Docs" },
  ],
  analyst: [
    { id: "Data", label: "SQL" },
    { id: "UI", label: "Dashboard" },
    { id: "Code", label: "ETL / Pipeline" },
    { id: "Code", label: "Python" },
    { id: "Data", label: "dbt" },
    { id: "Data", label: "Cohort" },
    { id: "Data", label: "A/B Test" },
    { id: "Data", label: "Forecast" },
    { id: "UI", label: "Visualization" },
    { id: "Study", label: "Data Quality" },
    { id: "Write", label: "Report" },
    { id: "Study", label: "Insight" },
  ],
  ai: [
    { id: "Code", label: "Prompting" },
    { id: "Study", label: "Eval" },
    { id: "Code", label: "RAG" },
    { id: "Code", label: "Fine-tuning" },
    { id: "Data", label: "Dataset" },
    { id: "Code", label: "Model" },
    { id: "Code", label: "Agent Flow" },
    { id: "Data", label: "Latency" },
    { id: "Study", label: "Guardrails" },
    { id: "Data", label: "Benchmark" },
    { id: "Write", label: "Notes" },
    { id: "Ship", label: "Deployed" },
  ],
  devops: [
    { id: "Ship", label: "CI/CD" },
    { id: "Code", label: "Docker" },
    { id: "Code", label: "Kubernetes" },
    { id: "Code", label: "Terraform" },
    { id: "Code", label: "Cloud / AWS" },
    { id: "Data", label: "Monitoring" },
    { id: "Data", label: "Alerts" },
    { id: "Study", label: "Security" },
    { id: "Ship", label: "Deploy" },
    { id: "Study", label: "Incident Fix" },
    { id: "Write", label: "Runbook" },
    { id: "Data", label: "Cost Opt" },
  ],
  qa: [
    { id: "Code", label: "Playwright" },
    { id: "Code", label: "E2E Test" },
    { id: "Code", label: "Unit Test" },
    { id: "Study", label: "Bug Found" },
    { id: "Study", label: "Regression" },
    { id: "Code", label: "API Test" },
    { id: "Study", label: "Mobile QA" },
    { id: "Study", label: "Accessibility" },
    { id: "Data", label: "Load Test" },
    { id: "Write", label: "Test Plan" },
    { id: "Data", label: "Coverage" },
    { id: "Ship", label: "Sign-off" },
  ],
  security: [
    { id: "Study", label: "Audit" },
    { id: "Ship", label: "Patch" },
    { id: "Code", label: "IAM / Auth" },
    { id: "Study", label: "OWASP" },
    { id: "Data", label: "SIEM / Alert" },
    { id: "Sketch", label: "Threat Model" },
    { id: "Code", label: "Pentest Lab" },
    { id: "Write", label: "Compliance" },
    { id: "Code", label: "Script" },
    { id: "Study", label: "Incident" },
    { id: "Ship", label: "Hardening" },
    { id: "Write", label: "Policy" },
  ],
  pm: [
    { id: "Write", label: "PRD / Spec" },
    { id: "Study", label: "User Call" },
    { id: "Sketch", label: "Roadmap" },
    { id: "Data", label: "Metrics" },
    { id: "Study", label: "Discovery" },
    { id: "Write", label: "Prioritization" },
    { id: "Sketch", label: "Wireframe" },
    { id: "Data", label: "Experiment" },
    { id: "Write", label: "Stakeholders" },
    { id: "Write", label: "Sprint Plan" },
    { id: "Study", label: "Retro" },
    { id: "Ship", label: "Launch" },
  ],
  writer: [
    { id: "Write", label: "Draft" },
    { id: "Write", label: "API Docs" },
    { id: "Write", label: "Tutorial" },
    { id: "Write", label: "Case Study" },
    { id: "Write", label: "Editing" },
    { id: "Study", label: "Research" },
    { id: "Data", label: "SEO" },
    { id: "UI", label: "UX Copy" },
    { id: "Write", label: "Changelog" },
    { id: "Sketch", label: "Outline" },
    { id: "Write", label: "Newsletter" },
    { id: "Ship", label: "Published" },
  ],
  founder: [
    { id: "Ship", label: "Launch" },
    { id: "Write", label: "Customer Call" },
    { id: "Data", label: "Sales" },
    { id: "Data", label: "Growth" },
    { id: "Data", label: "Pricing" },
    { id: "UI", label: "Product" },
    { id: "Code", label: "Build" },
    { id: "Write", label: "Hiring" },
    { id: "Sketch", label: "Strategy" },
    { id: "Write", label: "Fundraising" },
    { id: "Study", label: "Support" },
    { id: "Ship", label: "Partnership" },
  ],
  student: [
    { id: "Study", label: "Lesson" },
    { id: "Code", label: "Practice Lab" },
    { id: "Ship", label: "Project" },
    { id: "Code", label: "Algorithm" },
    { id: "Write", label: "Notes" },
    { id: "Study", label: "Review" },
    { id: "Study", label: "Quiz" },
    { id: "Study", label: "Reading" },
    { id: "Write", label: "Case Study" },
    { id: "UI", label: "Portfolio" },
    { id: "Ship", label: "Hackathon" },
    { id: "Ship", label: "Milestone" },
  ],
};

function slugifyRoleId(rawName: string): string {
  const slug = rawName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);
  return `custom-${slug || "role"}`;
}

export function buildCustomRoleProfile(rawName: string): RoleProfile {
  const cleanName = rawName.trim().slice(0, 40) || "Builder";
  const lower = cleanName.toLowerCase();
  const shortLabel = cleanName.split(/\s+/).slice(0, 2).join(" ");

  let category: RoleProfile["category"] = "Product & Growth";
  let noun = "daily log";
  let dashboardHeading = "What did you move forward today";
  let baseTags: RoleTagOption[] = [
    { id: "Ship", label: "Progress" },
    { id: "Study", label: "Research" },
    { id: "Write", label: "Notes" },
    { id: "Sketch", label: "Plan" },
    { id: "Data", label: "Metrics" },
    { id: "Code", label: "Tooling" },
    { id: "UI", label: "Presentation" },
    { id: "Ship", label: "Milestone" },
  ];
  let starters: RoleStarter[] = [
    { label: "Shipped win", title: `Completed ${cleanName} milestone on `, tag: "Ship" },
    { label: "Key learning", title: "Captured useful takeaway about ", tag: "Study" },
    { label: "Next step", title: "Mapped clear plan for ", tag: "Sketch" },
  ];
  let sampleTag: Discipline = "Ship";

  if (/photo|camera|shoot|retouch|light/.test(lower)) {
    category = "Design";
    noun = "photo drop";
    dashboardHeading = "What did you shoot or edit today";
    baseTags = [
      { id: "UI", label: "Shot" },
      { id: "Sketch", label: "Lighting" },
      { id: "UI", label: "Color Grade" },
      { id: "Study", label: "Retouch" },
      { id: "Ship", label: "Client Set" },
      { id: "UI", label: "RAW" },
      { id: "Study", label: "Portrait" },
      { id: "Sketch", label: "Editorial" },
      { id: "Study", label: "Lens Study" },
      { id: "UI", label: "Product Shot" },
      { id: "Ship", label: "Gallery" },
      { id: "Write", label: "BTS" },
    ];
    starters = [
      { label: "Photo set", title: "Shot and selected frames for ", tag: "UI" },
      { label: "Color grade", title: "Graded and retouched selects from ", tag: "Study" },
      { label: "Lighting test", title: "Tested natural/studio lighting on ", tag: "Sketch" },
    ];
    sampleTag = "UI";
  } else if (/video|film|cinema|editor|reel|motion|vfx|animat/.test(lower)) {
    category = "Design";
    noun = "cut log";
    dashboardHeading = "What did you cut or render today";
    baseTags = [
      { id: "Ship", label: "Edit" },
      { id: "UI", label: "Color Grade" },
      { id: "Sketch", label: "Storyboard" },
      { id: "UI", label: "Motion" },
      { id: "Study", label: "Sound Design" },
      { id: "Ship", label: "Render" },
      { id: "UI", label: "Transitions" },
      { id: "Study", label: "Pacing" },
      { id: "Ship", label: "Client Cut" },
      { id: "Write", label: "Script" },
      { id: "UI", label: "VFX" },
      { id: "Ship", label: "Published" },
    ];
    starters = [
      { label: "Rough cut", title: "Assembled rough cut and pacing for ", tag: "Ship" },
      { label: "Motion shot", title: "Animated sequence or transition for ", tag: "UI" },
      { label: "Sound & grade", title: "Polished color grade and audio on ", tag: "Study" },
    ];
    sampleTag = "Ship";
  } else if (/design|brand|3d|illustrat|ux|ui|graphic|visual|creative/.test(lower)) {
    category = "Design";
    noun = "design drop";
    dashboardHeading = "What did you craft today";
    baseTags = [
      { id: "UI", label: "Visual" },
      { id: "Sketch", label: "Concept" },
      { id: "UI", label: "Typography" },
      { id: "UI", label: "Brand System" },
      { id: "UI", label: "Layout" },
      { id: "Sketch", label: "Mockup" },
      { id: "Study", label: "Critique" },
      { id: "UI", label: "Color Study" },
      { id: "Ship", label: "Client Draft" },
      { id: "UI", label: "Illustration" },
      { id: "UI", label: "Figma" },
      { id: "Ship", label: "Handoff" },
    ];
    starters = ROLE_PROFILES[0].quickStarters;
    sampleTag = "UI";
  } else if (/data|bi|sql|analytic|scientist|economist|research/.test(lower)) {
    category = "Data & AI";
    noun = "insight";
    dashboardHeading = "What did you uncover today";
    baseTags = ROLE_SUGGESTED_TAGS.analyst.slice(0, 8);
    starters = ROLE_PROFILES[3].quickStarters;
    sampleTag = "Data";
  } else if (/\bai\b|ml|llm|machine|prompt|robotics/.test(lower)) {
    category = "Data & AI";
    noun = "experiment";
    dashboardHeading = "What did you test today";
    baseTags = ROLE_SUGGESTED_TAGS.ai.slice(0, 8);
    starters = ROLE_PROFILES[4].quickStarters;
    sampleTag = "Code";
  } else if (/qa|test|sdet|quality/.test(lower)) {
    category = "Engineering";
    noun = "test note";
    dashboardHeading = "What did you verify today";
    baseTags = ROLE_SUGGESTED_TAGS.qa.slice(0, 8);
    starters = ROLE_PROFILES[6].quickStarters;
    sampleTag = "Study";
  } else if (/devops|sre|cloud|infra|platform|network|sysadmin/.test(lower)) {
    category = "Engineering";
    noun = "ops log";
    dashboardHeading = "What did you stabilize today";
    baseTags = ROLE_SUGGESTED_TAGS.devops.slice(0, 8);
    starters = ROLE_PROFILES[5].quickStarters;
    sampleTag = "Ship";
  } else if (/sec|cyber|soc|pentest|infosec/.test(lower)) {
    category = "Engineering";
    noun = "security note";
    dashboardHeading = "What did you harden today";
    baseTags = ROLE_SUGGESTED_TAGS.security.slice(0, 8);
    starters = ROLE_PROFILES[7].quickStarters;
    sampleTag = "Study";
  } else if (/eng|dev|code|program|blockchain|solidity|rust|game|mobile|web/.test(lower)) {
    category = "Engineering";
    noun = "ship log";
    dashboardHeading = "What did you build today";
    baseTags = ROLE_SUGGESTED_TAGS.developer.slice(0, 8);
    starters = ROLE_PROFILES[2].quickStarters;
    sampleTag = "Code";
  } else if (/market|growth|seo|sales|community|ops|support|success|hr|recru/.test(lower)) {
    category = "Product & Growth";
    noun = "update";
    dashboardHeading = "What moved the needle today";
    baseTags = [
      { id: "Data", label: "Campaign" },
      { id: "Write", label: "Copy / Post" },
      { id: "Study", label: "Audience" },
      { id: "Data", label: "Conversion" },
      { id: "Ship", label: "Launch" },
      { id: "Sketch", label: "Strategy" },
      { id: "Write", label: "Outreach" },
      { id: "Data", label: "Report" },
    ];
    sampleTag = "Data";
  } else if (/write|edit|content|doc|journal/.test(lower)) {
    category = "Product & Growth";
    noun = "draft log";
    dashboardHeading = "What did you write today";
    baseTags = ROLE_SUGGESTED_TAGS.writer.slice(0, 8);
    starters = ROLE_PROFILES[9].quickStarters;
    sampleTag = "Write";
  } else if (/student|intern|fellow|learn/.test(lower)) {
    category = "Learning";
    noun = "study log";
    dashboardHeading = "What did you learn today";
    baseTags = ROLE_SUGGESTED_TAGS.student.slice(0, 8);
    starters = ROLE_PROFILES[11].quickStarters;
    sampleTag = "Study";
  }

  return {
    id: slugifyRoleId(cleanName),
    label: cleanName,
    shortLabel,
    category,
    noun,
    dashboardHeading,
    dashboardSub: `Tailored ${cleanName} log — capture one honest win in 10 seconds.`,
    tagline: `Keep daily ${cleanName.toLowerCase()} milestones, notes, and proof in one living reel.`,
    promptPlaceholder: `What ${cleanName.toLowerCase()} win moved forward?`,
    notePlaceholder: "Quick context, link, or takeaway (optional)...",
    sampleTitle: `Shipped meaningful ${cleanName.toLowerCase()} improvement`,
    sampleNote: `Logged a clear step forward so progress stays visible every Friday.`,
    sampleTag,
    recapLine: `Steady ${shortLabel.toLowerCase()} progress, every week.`,
    defaultGoal: 5,
    tags: Array.from(new Set(baseTags.map((t) => t.id))),
    roleTags: baseTags.slice(0, 12),
    quickStarters: starters,
    checklistStep2: `Post your first ${noun}`,
    checklistStep3: `Share your ${shortLabel} proof link`,
    isCustom: true,
  };
}

export function getAllRoles(state: Pick<DayReelState, "customRoles">): RoleProfile[] {
  const custom = Array.isArray(state.customRoles) ? state.customRoles : [];
  return [...ROLE_PROFILES, ...custom];
}

export const ROLE_SUGGESTION_CATALOG: string[] = [
  "Photographer",
  "Photo Editor",
  "Product Photographer",
  "Portrait Photographer",
  "Fashion Photographer",
  "Retoucher",
  "Videographer",
  "Video Editor",
  "Cinematographer",
  "Graphic Designer",
  "Brand Designer",
  "UI/UX Designer",
  "Product Designer",
  "Motion Designer",
  "Visual Designer",
  "3D Artist",
  "Illustrator",
  "Art Director",
  "Creative Director",
  "Web Designer",
  "Frontend Developer",
  "Backend Developer",
  "Full-Stack Engineer",
  "Mobile Developer",
  "iOS Developer",
  "Android Developer",
  "Game Developer",
  "Software Engineer",
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Analyst",
  "Data Scientist",
  "Analytics Engineer",
  "DevOps Engineer",
  "Cloud Architect",
  "Site Reliability Engineer (SRE)",
  "QA Engineer",
  "Cybersecurity Analyst",
  "Blockchain Developer",
  "Product Manager",
  "Project Manager",
  "UX Researcher",
  "Copywriter",
  "Technical Writer",
  "Content Creator",
  "Social Media Manager",
  "Brand Strategist",
  "Digital Marketer",
  "SEO Specialist",
  "Growth Marketer",
  "Community Manager",
  "Architect",
  "Interior Designer",
  "Fashion Designer",
  "Music Producer",
  "Audio Engineer",
  "Podcaster",
  "Founder",
  "Entrepreneur",
  "Educator",
  "Student",
];

export function suggestRoles(query: string, limit = 8): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return ROLE_SUGGESTION_CATALOG.slice(0, limit);
  const starts: string[] = [];
  const contains: string[] = [];
  for (const role of ROLE_SUGGESTION_CATALOG) {
    const lower = role.toLowerCase();
    if (lower.startsWith(q)) starts.push(role);
    else if (lower.includes(q)) contains.push(role);
  }
  return [...starts, ...contains].slice(0, limit);
}

export function getRoleProfile(
  state: Pick<DayReelState, "customRoles">,
  roleId: UserRoleId
): RoleProfile {
  const custom = (state.customRoles ?? []).find((r) => r.id === roleId);
  if (custom) return custom;
  return ROLE_MAP[roleId] ?? ROLE_PROFILES[0];
}

export function getSuggestedTagsForRole(
  state: Pick<DayReelState, "customTags">,
  role: RoleProfile
): RoleTagOption[] {
  const seen = new Set<string>();
  const out: RoleTagOption[] = [];
  const push = (opt: RoleTagOption) => {
    const key = opt.label.trim().toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(opt);
  };
  for (const t of role.roleTags) push(t);
  for (const t of ROLE_SUGGESTED_TAGS[role.id] ?? []) push(t);
  for (const ct of state.customTags ?? []) {
    push({ id: role.sampleTag, label: ct });
  }
  for (const list of Object.values(ROLE_SUGGESTED_TAGS)) {
    for (const t of list.slice(0, 3)) push(t);
  }
  return out;
}

export function getRoleTagLabel(role: RoleProfile, tag: Discipline): string {
  return role.roleTags.find((t) => t.id === tag)?.label ?? tag;
}

export function getFrameTagDisplay(frame: ReelFrame, role: RoleProfile): string {
  if (frame.tagLabel && frame.tagLabel.trim()) return frame.tagLabel.trim();
  return getRoleTagLabel(role, frame.discipline);
}

export function getFrameTags(frame: ReelFrame, role: RoleProfile): string[] {
  if (Array.isArray(frame.tags) && frame.tags.length > 0) {
    return frame.tags.filter((t) => Boolean(t && t.trim()));
  }
  return [getFrameTagDisplay(frame, role)];
}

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
  tagLabel?: string;
  tags?: string[];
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

export type DayReelPlan = "free" | "pro" | "circle";

export const DAYREEL_PLANS: Record<
  DayReelPlan,
  { name: string; ngn: number; usd: number; maxCircle: number | null; summary: string }
> = {
  free: {
    name: "Free",
    ngn: 0,
    usd: 0,
    maxCircle: 5,
    summary: "Daily logs, public reel, streak ring, standard Friday recap PNG, 1 circle up to 5.",
  },
  pro: {
    name: "Pro",
    ngn: 2500,
    usd: 3,
    maxCircle: 10,
    summary: "Custom domain, all 4 poster themes without watermark, 2 monthly freezes & archive export.",
  },
  circle: {
    name: "Circle",
    ngn: 7500,
    usd: 9,
    maxCircle: null,
    summary: "Private team feed, weekly lead digest, custom studio accent & cohort overview.",
  },
};

export interface DayReelState {
  handle: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
  role: UserRoleId;
  plan: DayReelPlan;
  weeklyGoal: number;
  reminderTime: string;
  streakFreezes: number;
  isSignedIn: boolean;
  currentEmail: string;
  onboarded: boolean;
  sharedLinkOnce: boolean;
  checklistDismissed: boolean;
  circleMembers: CircleMember[];
  customRoles: RoleProfile[];
  customTags: string[];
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
  plan: "free",
  weeklyGoal: 5,
  reminderTime: "6:00 PM",
  streakFreezes: 2,
  isSignedIn: false,
  currentEmail: "",
  onboarded: false,
  sharedLinkOnce: false,
  checklistDismissed: false,
  circleMembers: SAMPLE_CIRCLE,
  customRoles: [],
  customTags: [],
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
      customRoles: Array.isArray(parsed.customRoles) ? parsed.customRoles : [],
      customTags: Array.isArray(parsed.customTags) ? parsed.customTags : [],
      plan: parsed.plan === "pro" || parsed.plan === "circle" ? parsed.plan : "free",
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
  const roleInfo = getRoleProfile(getSnapshot(), input.role);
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
        note: `First ${roleInfo.noun} added during setup. Momentum unlocked.`,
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

export function createCustomRole(rawName: string): RoleProfile {
  const cleanName = rawName.trim().slice(0, 40);
  const existingState = getSnapshot();
  const existing = getAllRoles(existingState).find(
    (r) => r.label.toLowerCase() === cleanName.toLowerCase()
  );
  if (existing) return existing;
  const profile = buildCustomRoleProfile(cleanName);
  commitState((prev) => ({
    ...prev,
    customRoles: [
      ...(prev.customRoles ?? []).filter((r) => r.id !== profile.id),
      profile,
    ],
  }));
  return profile;
}

export function addCustomTag(rawTag: string): string {
  const clean = rawTag.trim().slice(0, 26);
  if (!clean) return "";
  commitState((prev) => {
    const exists = (prev.customTags ?? []).some(
      (t) => t.toLowerCase() === clean.toLowerCase()
    );
    if (exists) return prev;
    return {
      ...prev,
      customTags: [clean, ...(prev.customTags ?? [])].slice(0, 40),
    };
  });
  return clean;
}

export function setDayReelPlan(plan: DayReelPlan) {
  commitState((prev) => ({ ...prev, plan }));
}

export function switchRole(nextRole: UserRoleId) {
  const info = getRoleProfile(getSnapshot(), nextRole);
  commitState((prev) => ({
    ...prev,
    role: nextRole,
    bio: info.tagline,
    recapTitle: info.recapLine,
    weeklyGoal: info.defaultGoal,
    accounts: prev.accounts.map((a) =>
      a.email === prev.currentEmail ? { ...a, role: nextRole } : a
    ),
  }));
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
  tagLabel?: string;
  tags?: string[];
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
    tagLabel:
      input.tagLabel?.trim() ||
      (input.tags && input.tags[0]?.trim()) ||
      undefined,
    tags:
      input.tags && input.tags.length > 0
        ? Array.from(new Set(input.tags.map((t) => t.trim()).filter(Boolean)))
        : input.tagLabel?.trim()
        ? [input.tagLabel.trim()]
        : undefined,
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
