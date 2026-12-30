"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

const ARCHIVE_STRIP = [
  {
    src: "/frames/frame-sketch.jpg",
    alt: "Open dot-grid sketchbook with ink layout frames",
    label: "Wireframe study",
    day: "Day 42",
    shift: -14,
  },
  {
    src: "/frames/frame-swatches.jpg",
    alt: "Warm ivory, cobalt, and terracotta paper swatches on stone",
    label: "Color tokens",
    day: "Day 41",
    shift: 18,
  },
  {
    src: "/frames/frame-desk.jpg",
    alt: "Sunlit wooden studio desk with laptop, notebook, and cobalt mug",
    label: "Morning sprint",
    day: "Day 40",
    shift: -10,
  },
  {
    src: "/frames/frame-architecture.jpg",
    alt: "Sunlit warm plaster spiral curve casting crisp shadows",
    label: "Form reference",
    day: "Day 39",
    shift: 22,
  },
];

export function KineticHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const headY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -46]);
  const stripY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 26]);

  return (
    <section
      ref={ref}
      className="relative mx-auto w-full max-w-[1380px] overflow-x-clip px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pt-16"
    >
      {/* Commanding 2-Line Hero Headline — BIGGER on BOTH desktop & mobile */}
      <motion.div
        style={{ y: headY }}
        className="mx-auto max-w-[1160px] text-center"
      >
        <motion.h1
          initial={reduce ? false : { y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.9rem,12.2vw,4.35rem)] font-extrabold leading-[0.92] tracking-[-0.048em] text-[var(--dr-ink)] lg:text-[clamp(5.2rem,8.2vw,7.4rem)] lg:leading-[0.89]"
        >
          <span className="block whitespace-nowrap">Every day</span>
          <span className="font-editorial block whitespace-nowrap font-normal italic tracking-[-0.025em]">
            leaves a frame.
          </span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-[52ch] text-[clamp(1.03125rem,1.4vw,1.2rem)] leading-[1.55] text-[var(--dr-ink-secondary)]"
        >
          A living daily work log for designers, engineers, writers, and builders — turn steady progress into a public reel and Friday recap card.
        </motion.p>

        <motion.div
          initial={reduce ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mx-auto sm:w-auto sm:flex-row sm:items-center"
        >
          <Link
            href="/signup"
            className="dr-btn-primary inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap px-8 text-[1rem] font-semibold sm:w-auto"
          >
            Start your reel
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </Link>
          <a
            href="#journey"
            className="dr-btn-secondary inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap px-8 text-[1rem] font-semibold sm:w-auto"
          >
            Watch a week roll
          </a>
        </motion.div>
      </motion.div>

      {/* Parallax 4-Column Contact Sheet */}
      <motion.div
        style={{ y: stripY }}
        className="mt-14 border-t border-[var(--dr-border)] pt-6 lg:mt-16"
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5 [&>*]:min-w-0">
          {ARCHIVE_STRIP.map((item, idx) => (
            <motion.a
              key={item.day}
              href="#reel"
              initial={reduce ? false : { y: 20 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="dr-frame-card group flex flex-col"
            >
              <div className="overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] shadow-[var(--dr-shadow-float)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="dr-frame-img aspect-[4/5] w-full object-cover sm:aspect-[4/4]"
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
                <span className="truncate font-semibold text-[var(--dr-ink)]">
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
          <span>Web workspace live now · iOS &amp; Android mobile app coming soon</span>
          <span className="font-mono-num">dayreel.app/your-handle</span>
        </div>
      </motion.div>
    </section>
  );
}
