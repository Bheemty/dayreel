"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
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
    note: "Drop screenshots, shipped PR links, and studio studies directly into your public timeline.",
    src: "/mockups/dayreel-01-apparel.jpg",
    accent: "#F07963",
  },
  {
    code: "05",
    day: "FRIDAY",
    title: "Auto-format your recap",
    note: "Your whole week compiles into one shareable 1080×1350 story PNG in one tap.",
    src: "/mockups/dayreel-07-notebook-mug.jpg",
    accent: "#7FB0FF",
  },
];

export function DayReelJourney() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveIdx(Math.min(4, Math.max(0, Math.floor(v * 4.99))));
  });

  const panX = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section
      ref={trackRef}
      id="journey"
      aria-label="Scroll through a week on DayReel"
      className="relative w-full scroll-mt-16 bg-[#101319] text-[#F1EFE9]"
    >
      {/* Desktop Sticky Horizontal 35mm Filmstrip Scroll (lg+) */}
      {!reduce ? (
        <div className="hidden h-[260vh] lg:block">
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pb-10 pt-24">
            <div className="mx-auto flex w-full max-w-[1360px] items-end justify-between px-8">
              <div>
                <div className="font-mono-num text-[0.875rem] font-semibold text-[#7FB0FF]">
                  A week in frames · 0{activeIdx + 1} / 05
                </div>
                <h2 className="font-display mt-2 text-[clamp(2.25rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#F1EFE9]">
                  Scroll through how momentum builds.
                </h2>
              </div>
              <Link
                href="/app"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-[6px] bg-[#7FB0FF] px-5 text-[0.9375rem] font-semibold text-[#101319] transition-colors hover:bg-[#9BC1FF]"
              >
                Open workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Perforated 35mm Horizontal Film Track */}
            <div className="relative my-auto w-full border-y border-[#262C3A] bg-[#141820] py-6">
              {/* Sprocket top */}
              <div
                aria-hidden="true"
                className="pointer-events-none mb-5 flex justify-between gap-4 px-4 opacity-35"
              >
                {Array.from({ length: 28 }).map((_, i) => (
                  <span key={i} className="h-2.5 w-6 shrink-0 rounded-[2px] bg-[#2C3344]" />
                ))}
              </div>

              <motion.div
                style={{ x: panX }}
                className="flex w-max items-stretch gap-7 px-10 will-change-transform"
              >
                {FILM_FRAMES.map((frame, idx) => (
                  <article
                    key={frame.code}
                    className={`flex w-[480px] shrink-0 flex-col overflow-hidden rounded-[10px] border bg-[#171B24] transition-colors duration-300 ${
                      idx === activeIdx ? "border-[#7FB0FF]" : "border-[#262C3A]"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={frame.src}
                        alt={frame.title}
                        className="h-full w-full object-cover"
                      />
                      <span
                        style={{ backgroundColor: frame.accent }}
                        className="font-mono-num absolute left-4 top-4 rounded-[4px] px-2.5 py-1 text-[0.72rem] font-bold text-[#101319]"
                      >
                        {frame.day} · {frame.code}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <h3 className="font-display text-[1.375rem] font-bold tracking-[-0.025em] text-[#F1EFE9]">
                        {frame.title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[#A8AEBC]">
                        {frame.note}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.div>

              {/* Sprocket bottom */}
              <div
                aria-hidden="true"
                className="pointer-events-none mt-5 flex justify-between gap-4 px-4 opacity-35"
              >
                {Array.from({ length: 28 }).map((_, i) => (
                  <span key={i} className="h-2.5 w-6 shrink-0 rounded-[2px] bg-[#2C3344]" />
                ))}
              </div>
            </div>

            {/* Cobalt Progress Line */}
            <div className="mx-auto w-full max-w-[1360px] px-8">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#262C3A]">
                <motion.div
                  style={{ scaleX: barScale, transformOrigin: "0% 50%" }}
                  className="h-full w-full bg-[#7FB0FF]"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile / Tablet / Reduced-Motion Swipeable Contact Sheet */}
      <div className={`mx-auto max-w-[1360px] px-5 py-16 sm:px-8 ${reduce ? "" : "lg:hidden"}`}>
        <p className="font-mono-num text-[0.8125rem] font-semibold text-[#7FB0FF]">
          A week in frames
        </p>
        <h2 className="font-display mt-2 text-[clamp(2rem,6vw,2.75rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F1EFE9]">
          Scroll through how momentum builds.
        </h2>

        <div className="dr-rail-scroll mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {FILM_FRAMES.map((frame) => (
            <article
              key={frame.code}
              className="flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] border border-[#262C3A] bg-[#171B24]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={frame.src} alt={frame.title} className="h-full w-full object-cover" />
                <span
                  style={{ backgroundColor: frame.accent }}
                  className="font-mono-num absolute left-3 top-3 rounded-[4px] px-2 py-0.5 text-[0.7rem] font-bold text-[#101319]"
                >
                  {frame.day}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-[1.125rem] font-bold text-[#F1EFE9]">
                  {frame.title}
                </h3>
                <p className="mt-1 text-[0.875rem] leading-[1.5] text-[#A8AEBC]">
                  {frame.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
