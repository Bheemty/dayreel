"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "How do streaks and streak freezes actually work?",
    a: "Drop at least one honest frame a day — text, photo, or link — to keep your streak ring climbing. Every account gets two monthly streak freeze tokens so one busy day never wipes out weeks of consistency.",
  },
  {
    q: "Is DayReel only for UI/UX designers?",
    a: "Not at all. DayReel adapts prompts, suggested tags, starter chips, and Friday recaps for 12 built-in tech roles — from frontend, backend, data, AI/ML, DevOps, and QA to product managers, writers, founders, and students — plus you can create any custom role during onboarding.",
  },
  {
    q: "What makes the public reel different from a normal portfolio?",
    a: "Static portfolios only show finished work once a year. Your DayReel link updates daily with small proof-of-work frames, comments/notes from peers, and full case-study expansion when a visitor taps any frame.",
  },
  {
    q: "Can I export my work for LinkedIn, X, or Instagram Stories?",
    a: "Yes. Every Friday you can generate and download a crisp 1080×1350 PNG recap card directly from the Recap Studio — complete with custom themes and your actual weekly streak.",
  },
  {
    q: "When is the mobile app launching?",
    a: "We're starting with the full web app so you can log from any browser right away (and add it to your phone's home screen). Native iOS and Android apps are coming soon — join the waitlist above for early access.",
  },
  {
    q: "How does pricing work in Naira and USD?",
    a: "Free covers unlimited daily drops, your public link, streak board, and standard Friday recaps forever. Pro (₦2,500/mo or $3) unlocks custom domains, all recap themes, and archive exports; Circle (₦7,500/mo or $9) adds team accountability feeds.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[var(--dr-ink)]">
            Frequently asked
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
            Plain answers about streaks, roles, custom tags, public reels, and the upcoming mobile app.
          </p>
        </div>

        <div className="divide-y divide-[var(--dr-border)] border-y border-[var(--dr-border)] lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-[1.125rem] font-bold tracking-[-0.015em] text-[var(--dr-ink)]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={reduce ? { duration: 0.08 } : { duration: 0.2 }}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--dr-border-strong)] text-[var(--dr-ink)]"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[66ch] pb-6 text-[0.96875rem] leading-[1.6] text-[var(--dr-ink-secondary)]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
