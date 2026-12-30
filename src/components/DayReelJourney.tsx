"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const FILM_FRAMES = [
  {
    code: "01",
    day: "MONDAY",
    title: "Sketch before screens",
    note: "Capture rough paper explorations in ten seconds instead of letting them disappear in a notebook.",
    src: "/frames/frame-sketch.jpg",
    accent: "#7FB0FF",
  },
  {
    code: "02",
    day: "TUESDAY",
    title: "Lock tokens & direction",
    note: "Save color palettes, code snippets, or architecture diagrams alongside your honest daily note.",
    src: "/frames/frame-swatches.jpg",
    accent: "#F07963",
  },
  {
    code: "03",
    day: "WEDNESDAY",
    title: "Keep the streak honest",
    note: "Mid-week crunch? Your two monthly streak freezes protect your momentum without guilt.",
    src: "/frames/frame-desk.jpg",
    accent: "#7FB0FF",
  },
  {
    code: "04",
    day: "THURSDAY",
    title: "Show real proof of craft",
    note: "Drop material studies, shipped PR links, and studio objects directly into your public timeline.",
    src: "/frames/frame-ceramic.jpg",
    accent: "#F07963",
  },
  {
    code: "05",
    day: "FRIDAY",
    title: "Auto-format your recap",
    note: "Your whole week compiles into one shareable 1080×1350 story PNG in one tap.",
    src: "/frames/frame-journal.jpg",
    accent: "#7FB0FF",
  },
];

export function DayReelJourney() {
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FILM_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, [reduce]);

  return (
    <section
      id="journey"
      aria-label="A week on DayReel"
      className="relative w-full scroll-mt-16 border-y border-[var(--dr-border)] bg-[var(--dr-surface-tint)] text-[var(--dr-ink)]"
    >
      {/* Interactive Zero-Dead-Space Week Contact Sheet */}
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[var(--dr-border-strong)] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-num text-[0.8125rem] font-semibold text-[var(--dr-primary)]">
              A week in frames · 0{activeIdx + 1} / 05
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[var(--dr-ink)]">
              How daily momentum compounds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Days of the week"
            className="dr-rail-scroll flex w-full items-center gap-1.5 overflow-x-auto rounded-[10px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] p-1 sm:inline-flex sm:w-auto"
          >
            {FILM_FRAMES.map((frame, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={frame.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-[7px] px-3.5 text-[0.8125rem] font-semibold transition-colors ${
                    active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)] hover:text-[var(--dr-ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dr-week-tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[7px] bg-[var(--dr-primary)]"
                    />
                  )}
                  <span className="relative z-10 font-mono-num">{frame.day.slice(0, 3)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Day Feature Spread — crisp eager image + note */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <div className="relative overflow-hidden rounded-[12px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] lg:col-span-7">
            <img
              src={FILM_FRAMES[activeIdx].src}
              alt={FILM_FRAMES[activeIdx].title}
              className="aspect-[16/10] w-full object-cover transition-opacity duration-300 lg:h-[440px]"
            />
            <span
              style={{ backgroundColor: FILM_FRAMES[activeIdx].accent }}
              className="font-mono-num absolute left-4 top-4 rounded-[4px] px-2.5 py-1 text-[0.72rem] font-bold text-[#101319]"
            >
              {FILM_FRAMES[activeIdx].day} · {FILM_FRAMES[activeIdx].code}
            </span>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--dr-ink)]">
                {FILM_FRAMES[activeIdx].title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-[1rem] leading-[1.6] text-[var(--dr-ink-secondary)]">
                {FILM_FRAMES[activeIdx].note}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {FILM_FRAMES.map((frame, idx) => (
                <button
                  key={frame.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`View ${frame.day}: ${frame.title}`}
                  className={`overflow-hidden rounded-[8px] border transition-colors ${
                    idx === activeIdx ? "border-[var(--dr-primary)] ring-2 ring-[var(--dr-primary)]/25" : "border-[var(--dr-border)] opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={frame.src} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>

            <Link
              href="/app"
              className="dr-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-6 text-[0.9375rem] font-semibold sm:w-auto"
            >
              Open workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
