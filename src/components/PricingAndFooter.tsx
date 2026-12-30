"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { AnimatedCounter } from "@/components/AnimatedCounter";

type Billing = "monthly" | "yearly";
type Currency = "USD" | "NGN";

const PLANS = [
  {
    name: "Free",
    note: "Start your daily reel with zero friction.",
    usdMonthly: 0,
    usdYearly: 0,
    ngnMonthly: 0,
    ngnYearly: 0,
    suffix: "forever",
    cta: "Start free",
    href: "/app",
    featured: false,
    items: [
      "Unlimited daily check-in frames",
      "Public dayreel.app handle page",
      "Live streak ring and 42-day board",
      "Standard Friday recap PNG export",
      "One accountability circle up to 5 people",
    ],
  },
  {
    name: "Pro",
    note: "Built for builders shipping in public every week.",
    usdMonthly: 3,
    usdYearly: 29,
    ngnMonthly: 2500,
    ngnYearly: 24000,
    suffix: "",
    cta: "Try Pro workspace",
    href: "/app",
    featured: true,
    items: [
      "Custom domain on your public reel",
      "All four recap themes without watermark",
      "Two streak freeze tokens each month",
      "Client-ready showcase filter",
      "Full JSON and image archive export",
    ],
  },
  {
    name: "Circle",
    note: "Small studios, design cohorts, and indie teams.",
    usdMonthly: 9,
    usdYearly: 89,
    ngnMonthly: 7500,
    ngnYearly: 72000,
    suffix: "",
    cta: "Preview circle board",
    href: "/app#circle",
    featured: false,
    items: [
      "Private team accountability feed",
      "Weekly digest summary for leads",
      "Custom studio accent and lockup",
      "Cohort check-in overview report",
      "Shared showcase link for demos",
    ],
  },
];

export function PricingAndFooter() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");
  const reduce = useReducedMotion();

  return (
    <>
      <section
        id="pricing"
        className="mx-auto w-full max-w-[1320px] scroll-mt-20 border-t border-[var(--dr-border)] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--dr-ink)]">
              Priced so you actually keep it
            </h2>
            <p className="mt-3 max-w-[50ch] text-[1.0625rem] text-[var(--dr-ink-secondary)]">
              Planned launch pricing with local Naira support via Paystack. Every feature in this preview works locally right now.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
            {/* Monthly / Yearly Toggle (44px+ touch target) */}
            <div
              role="group"
              aria-label="Billing interval"
              className="grid w-full grid-cols-2 items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 sm:flex sm:w-auto"
            >
              {(["monthly", "yearly"] as const).map((b) => {
                const active = billing === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBilling(b)}
                    aria-pressed={active}
                    className={`relative flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2 text-[0.875rem] font-medium capitalize transition-colors duration-150 sm:w-auto ${
                      active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billing-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[var(--dr-ink)]"
                      />
                    )}
                    <span className="relative z-10">{b}</span>
                  </button>
                );
              })}
            </div>

            {/* USD / NGN Toggle (44px+ touch target) */}
            <div
              role="group"
              aria-label="Currency selector"
              className="grid w-full grid-cols-2 items-center rounded-full border border-[var(--dr-border)] bg-[var(--dr-surface)] p-1 sm:flex sm:w-auto"
            >
              {(["USD", "NGN"] as const).map((c) => {
                const active = currency === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    aria-pressed={active}
                    className={`relative flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors duration-150 sm:w-auto ${
                      active ? "text-[var(--dr-primary-ink)]" : "text-[var(--dr-ink-secondary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="currency-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[var(--dr-primary)]"
                      />
                    )}
                    <span className="relative z-10 font-mono-num">
                      {c === "NGN" ? "₦ NGN" : "$ USD"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Open Hairline Three-Column Pricing (Zero Nested Cards) */}
        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[var(--dr-border)] pt-10 sm:mt-12 sm:pt-12 md:grid-cols-3 md:gap-8">
          {PLANS.map((plan, idx) => {
            const amount =
              currency === "NGN"
                ? billing === "yearly"
                  ? plan.ngnYearly
                  : plan.ngnMonthly
                : billing === "yearly"
                ? plan.usdYearly
                : plan.usdMonthly;
            const periodLabel =
              plan.suffix || (billing === "yearly" ? "per year" : "per month");

            return (
              <motion.div
                key={plan.name}
                initial={reduce ? false : { y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.44,
                  delay: idx * 0.06,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="flex h-full flex-col justify-between border-b border-[var(--dr-border)] pb-8 last:border-b-0 md:border-b-0 md:border-r md:pb-4 md:pr-8 md:last:border-r-0 md:last:pr-0"
              >
                <div>
                  <h3 className="font-display text-[1.375rem] font-bold tracking-[-0.025em] text-[var(--dr-ink)]">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
                    {plan.note}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2.5">
                    <span className="text-[2.625rem] font-semibold leading-none tracking-[-0.04em] text-[var(--dr-ink)]">
                      <AnimatedCounter
                        value={amount}
                        prefix={currency === "NGN" ? "₦" : "$"}
                        format={currency === "NGN" ? "comma" : "plain"}
                      />
                    </span>
                    <span className="text-[0.875rem] text-[var(--dr-ink-muted)]">
                      {periodLabel}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dr-primary)]"
                          strokeWidth={2.25}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.href}
                  className={`${
                    plan.featured ? "dr-btn-primary" : "dr-btn-secondary"
                  } mt-8 inline-flex min-h-[52px] w-full items-center justify-center text-[0.96875rem] font-semibold`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Theme-aware Archival Footer — warm ivory tint in light mode, matte obsidian in dark mode */}
      <footer className="border-t border-[var(--dr-border)] bg-[var(--dr-surface-tint)] text-[var(--dr-ink)]">
        <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
          {/* Closing Call-to-Action Band */}
          <motion.div
            initial={reduce ? false : { y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-start justify-between gap-8 border-b border-[var(--dr-border-strong)] pb-14 lg:flex-row lg:items-end lg:pb-16"
          >
            <div className="max-w-[640px]">
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--dr-ink)]">
                One frame today.{" "}
                <span className="font-editorial font-normal italic">A body of work by Friday.</span>
              </h2>
              <p className="mt-4 max-w-[46ch] text-[1.03125rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                Start locally right now with zero sign-up. Your drops, streak ring, and Friday recap card stay saved in your browser.
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 sm:max-w-[460px] sm:flex-row sm:items-center">
              <Link
                href="/signup"
                className="dr-btn-primary inline-flex min-h-[50px] w-full items-center justify-center px-7 text-[0.96875rem] font-semibold sm:flex-1"
              >
                Create free account
              </Link>
              <Link
                href="/app"
                className="dr-btn-secondary inline-flex min-h-[50px] w-full items-center justify-center px-7 text-[0.96875rem] font-semibold sm:flex-1"
              >
                Open demo app
              </Link>
            </div>
          </motion.div>

          {/* Structured Directory */}
          <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:py-12">
            <div className="lg:col-span-6">
              <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--dr-ink)]">
                <BrandMark size={28} framed />
                <span className="font-display text-[1.25rem] font-extrabold tracking-[-0.03em]">
                  DayReel
                </span>
              </Link>
              <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-[var(--dr-ink-secondary)]">
                Show up daily. Turn small wins into a living reel.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 lg:col-span-6">
              <div>
                <h3 className="font-display text-[0.9375rem] font-bold text-[var(--dr-ink)]">
                  Explore
                </h3>
                <ul className="mt-3 flex flex-col text-[var(--dr-ink-secondary)]">
                  <li>
                    <Link href="#reel" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Living reel
                    </Link>
                  </li>
                  <li>
                    <Link href="#streak" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Streak board
                    </Link>
                  </li>
                  <li>
                    <Link href="#recap" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Recap studio
                    </Link>
                  </li>
                  <li>
                    <Link href="#pricing" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Pricing
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[0.9375rem] font-bold text-[var(--dr-ink)]">
                  Product
                </h3>
                <ul className="mt-3 flex flex-col text-[var(--dr-ink-secondary)]">
                  <li>
                    <Link href="/app" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Daily workspace
                    </Link>
                  </li>
                  <li>
                    <Link href="/app/circle" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Accountability circle
                    </Link>
                  </li>
                  <li>
                    <Link href="/u/taye" className="inline-flex min-h-[42px] items-center text-[0.9375rem] hover:text-[var(--dr-ink)]">
                      Sample public reel
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quiet Colophon */}
          <div className="flex flex-col items-start justify-between gap-2 border-t border-[var(--dr-border-strong)] pt-6 text-[0.875rem] text-[var(--dr-ink-muted)] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} DayReel. Show up daily, leave proof behind.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-[var(--dr-ink)]">Privacy</Link>
              <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-[var(--dr-ink)]">Terms</Link>
              <span className="font-mono-num">dayreel.app</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
