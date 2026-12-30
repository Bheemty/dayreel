"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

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

      {/* Diverse 4-Medium Proof-of-Work Contact Sheet (Code, UI, Photo, Writing — zero repeats with #journey) */}
      <motion.div
        style={{ y: stripY }}
        className="mt-14 border-t border-[var(--dr-border)] pt-6 lg:mt-16"
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5 [&>*]:min-w-0">
          {/* Card 1 — Real Code Diff Artifact */}
          <motion.a
            href="#reel"
            initial={reduce ? false : { y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="dr-frame-card group flex flex-col"
          >
            <div className="flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[8px] border border-[#262C3A] bg-[#101319] p-4 text-left font-mono-num text-[0.72rem] leading-[1.6] text-[#C8CCD5] shadow-[var(--dr-shadow-float)] sm:aspect-[4/4]">
              <div className="flex items-center justify-between gap-2 border-b border-[#262C3A] pb-2 text-[0.65rem] sm:text-[0.68rem]">
                <span className="truncate text-[#7FB0FF]">useTagSearch.ts</span>
                <span className="shrink-0 whitespace-nowrap text-[#6EE7B7]">+24 −6</span>
              </div>
              <div className="my-auto space-y-1.5 overflow-hidden text-[0.66rem] sm:text-[0.72rem]">
                <div className="truncate text-[#808899]">const match = (q) =&gt;</div>
                <div className="truncate rounded-[4px] bg-[#173026] px-1.5 py-0.5 text-[#86EFAC] sm:px-2">
                  + filter(t =&gt; fuzzy(t, q))
                </div>
                <div className="truncate rounded-[4px] bg-[#173026] px-1.5 py-0.5 text-[#86EFAC] sm:px-2">
                  + .slice(0, 8)
                </div>
                <div className="hidden truncate rounded-[4px] bg-[#2E1E1B] px-2 py-0.5 text-[#FCA5A5] line-through opacity-75 sm:block">
                  - return exactMatch(q)
                </div>
                <div className="hidden truncate text-[#C8CCD5] sm:block">  return selectedTags;</div>
              </div>
              <div className="flex items-center gap-1.5 border-t border-[#262C3A] pt-2 text-[0.65rem] text-[#939BAA]">
                <span className="h-2 w-2 rounded-full bg-[#7FB0FF]" />
                <span>Shipped · 2m ago</span>
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
              <span className="truncate font-semibold text-[var(--dr-ink)]">TypeScript PR</span>
              <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">Day 42</span>
            </div>
          </motion.a>

          {/* Card 2 — Real UI Token System Artifact */}
          <motion.a
            href="#reel"
            initial={reduce ? false : { y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="dr-frame-card group flex flex-col"
          >
            <div className="flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface)] p-4 text-left shadow-[var(--dr-shadow-float)] sm:aspect-[4/4]">
              <div className="flex items-center justify-between border-b border-[var(--dr-border)] pb-2 text-[0.68rem]">
                <span className="font-mono-num font-semibold text-[var(--dr-primary)]">TOKENS v2.4</span>
                <span className="font-mono-num text-[var(--dr-ink-muted)]">4pt grid</span>
              </div>
              <div className="my-auto grid grid-cols-3 gap-2">
                <div className="aspect-square rounded-[6px] border border-[var(--dr-border)] bg-[#F6F3EC]" />
                <div className="aspect-square rounded-[6px] bg-[#1D4ED8]" />
                <div className="aspect-square rounded-[6px] bg-[#E85D4A]" />
                <div className="aspect-square rounded-[6px] bg-[#101319]" />
                <div className="aspect-square rounded-[6px] bg-[#E7EFFE]" />
                <div className="aspect-square rounded-[6px] bg-[#EFEBE1]" />
              </div>
              <div className="space-y-1.5 border-t border-[var(--dr-border)] pt-2">
                <div className="h-2 w-4/5 rounded-full bg-[var(--dr-ink)]/85" />
                <div className="h-1.5 w-3/5 rounded-full bg-[var(--dr-border-strong)]" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
              <span className="truncate font-semibold text-[var(--dr-ink)]">Design system</span>
              <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">Day 41</span>
            </div>
          </motion.a>

          {/* Card 3 — Architectural Light Study */}
          <motion.a
            href="#reel"
            initial={reduce ? false : { y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="dr-frame-card group flex flex-col"
          >
            <div className="overflow-hidden rounded-[8px] border border-[var(--dr-border)] bg-[var(--dr-surface-tint)] shadow-[var(--dr-shadow-float)]">
              <img
                src="/frames/frame-architecture.jpg"
                alt="Sunlit warm plaster spiral curve casting crisp shadows"
                className="dr-frame-img aspect-[4/5] w-full object-cover sm:aspect-[4/4]"
              />
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
              <span className="truncate font-semibold text-[var(--dr-ink)]">Form reference</span>
              <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">Day 40</span>
            </div>
          </motion.a>

          {/* Card 4 — Editorial Writing Pull-Quote Artifact */}
          <motion.a
            href="#reel"
            initial={reduce ? false : { y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="dr-frame-card group flex flex-col"
          >
            <div className="flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-[8px] border border-[#1740B5] bg-[#1D4ED8] p-4 text-left text-[#F6F3EC] shadow-[var(--dr-shadow-float)] sm:aspect-[4/4]">
              <div className="font-mono-num text-[0.68rem] uppercase tracking-[0.06em] text-[#C9D8F7]">
                Field note · Essay
              </div>
              <p className="font-editorial text-[clamp(1.05rem,1.5vw,1.35rem)] italic leading-[1.28]">
                &ldquo;Small daily proofs outlive every polished case study you never ship.&rdquo;
              </p>
              <div className="flex items-center justify-between border-t border-white/20 pt-2 font-mono-num text-[0.66rem] text-[#E8EEF9]">
                <span>340 words</span>
                <span>#Writing</span>
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[0.8125rem]">
              <span className="truncate font-semibold text-[var(--dr-ink)]">Product note</span>
              <span className="font-mono-num shrink-0 text-[var(--dr-ink-muted)]">Day 39</span>
            </div>
          </motion.a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--dr-border)] pt-4 text-[0.875rem] text-[var(--dr-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>Web workspace live now · iOS &amp; Android mobile app coming soon</span>
          <span className="font-mono-num">dayreel.app/your-handle</span>
        </div>
      </motion.div>
    </section>
  );
}
