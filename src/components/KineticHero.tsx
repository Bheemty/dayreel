"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const ARCHIVE_STRIP = [
  {
    src: "/frames/frame-sketch.jpg",
    alt: "Open dot-grid sketchbook with ink layout frames",
    label: "Wireframe study",
    day: "Day 42",
  },
  {
    src: "/frames/frame-swatches.jpg",
    alt: "Warm ivory, cobalt, and terracotta paper swatches on stone",
    label: "Color tokens",
    day: "Day 41",
  },
  {
    src: "/frames/frame-desk.jpg",
    alt: "Sunlit wooden studio desk with laptop, notebook, and cobalt mug",
    label: "Morning sprint",
    day: "Day 40",
  },
  {
    src: "/frames/frame-architecture.jpg",
    alt: "Sunlit warm plaster spiral curve casting crisp shadows",
    label: "Form reference",
    day: "Day 39",
  },
];

export function KineticHero() {
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto w-full max-w-[1360px] overflow-x-clip px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20">
      {/* Centered Read.cv / Layers.to Editorial Opener — calm, sharp, zero floating clutter */}
      <div className="mx-auto max-w-[1040px] text-center">
        <motion.h1
          initial={reduce ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.65rem,5.8vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[var(--dr-ink)]"
        >
          Every day{" "}
          <span className="font-editorial whitespace-nowrap font-normal italic tracking-[-0.02em]">
            leaves a frame.
          </span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.46, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-[50ch] text-[clamp(1.03125rem,1.35vw,1.1875rem)] leading-[1.55] text-[var(--dr-ink-secondary)]"
        >
          A quiet daily work log for designers, engineers, writers, and builders — turn everyday progress into a living portfolio and Friday recap.
        </motion.p>

        <motion.div
          initial={reduce ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.44, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mx-auto sm:w-auto sm:flex-row sm:items-center"
        >
          <Link
            href="/signup"
            className="dr-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap px-7 text-[0.96875rem] font-semibold sm:w-auto"
          >
            Start your reel
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </Link>
          <Link
            href="/app"
            className="dr-btn-secondary inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap px-7 text-[0.96875rem] font-semibold sm:w-auto"
          >
            Open workspace
          </Link>
        </motion.div>
      </div>

      {/* Archival 4-Column Contact Sheet — Cosmos.so / Are.na clarity */}
      <div className="mt-14 border-t border-[var(--dr-border)] pt-6 lg:mt-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5 [&>*]:min-w-0">
          {ARCHIVE_STRIP.map((item, idx) => (
            <motion.a
              key={item.day}
              href="#reel"
              initial={reduce ? false : { y: 16 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.46,
                delay: 0.1 + idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="dr-frame-card group flex flex-col"
            >
              <div className="overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface-tint)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="dr-frame-img aspect-[4/5] w-full object-cover sm:aspect-[4/4]"
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
                <span className="truncate font-medium text-[var(--dr-ink)]">
                  {item.label}
                </span>
                <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">
                  {item.day}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--dr-border)] pt-4 text-[0.875rem] text-[var(--dr-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>One link for your daily proof of work</span>
          <span className="font-mono-num">dayreel.app/your-handle</span>
        </div>
      </div>
    </section>
  );
}
