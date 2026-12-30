"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Eye, EyeOff, Check } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { loginDemoAccount, registerAccount } from "@/lib/dayreel-store";

export default function SignupPage() {
  const router = useRouter();
  const reduce = useReducedMotion();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const pwStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 10
      ? 2
      : 3;

  const strengthLabel = ["", "Too short (6+ chars)", "Good", "Strong"][pwStrength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = registerAccount({ displayName, email, password });
    if (!res.ok) {
      setError(res.error ?? "Check your details and try again.");
      setSubmitting(false);
      return;
    }
    setError(null);
    router.push("/onboarding");
  };

  const handleDemo = () => {
    loginDemoAccount();
    router.push("/app");
  };

  return (
    <div className="grid min-h-[100svh] grid-cols-1 bg-[var(--dr-canvas)] text-[var(--dr-ink)] lg:grid-cols-12">
      {/* Left Archival Photography Stage (hidden on mobile to keep signup instant) */}
      <aside className="hidden flex-col justify-between bg-[#101319] p-10 text-[#F1EFE9] lg:col-span-5 lg:flex xl:p-12">
        <Link href="/" className="inline-flex items-center gap-2.5 text-[#F1EFE9]">
          <BrandMark size={28} framed />
          <span className="font-display text-[1.1875rem] font-extrabold tracking-[-0.03em]">
            DayReel
          </span>
        </Link>

        <div className="space-y-6">
          <div className="overflow-hidden rounded-[8px] border border-[#262C3A] bg-[#171B24]">
            <img
              src="/frames/frame-sketch.jpg"
              alt="Open dot-grid sketchbook with ink layout frames"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <h2 className="font-editorial text-[1.85rem] italic leading-[1.16] text-[#F1EFE9]">
            Your daily proof starts with one honest frame.
          </h2>
          <ul className="space-y-2.5 border-t border-[#262C3A] pt-5 text-[0.9375rem] text-[#B5BAC6]">
            {[
              "Personalized tags for every tech role",
              "Forgiving streaks with two monthly freezes",
              "Auto-formatted Friday recap PNG cards",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#7FB0FF]" strokeWidth={2.5} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="font-mono-num text-[0.75rem] text-[#808899]">
          dayreel.app
        </p>
      </aside>

      {/* Right Signup Form */}
      <main className="flex flex-col justify-between px-5 py-6 sm:px-10 lg:col-span-7 lg:py-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5 lg:invisible">
            <BrandMark size={28} framed />
            <span className="font-display text-[1.125rem] font-extrabold tracking-[-0.03em]">
              DayReel
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <ThemeToggle variant="icon" />
            </div>
            <Link
              href="/login"
              className="dr-nav-link inline-flex min-h-[44px] items-center px-3 text-[0.9375rem] font-medium"
            >
              Log in
            </Link>
          </div>
        </div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto my-auto w-full max-w-[440px] py-8"
        >
          <h1 className="font-display text-[clamp(2rem,4vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
            Create your reel
          </h1>
          <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
            Takes under a minute. Next, we will tailor DayReel to your craft.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
              >
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Taye Abolarin"
                className="min-h-[48px] w-full rounded-[6px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
              >
                Email address
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                className="min-h-[48px] w-full rounded-[6px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="At least 6 characters"
                  className="min-h-[48px] w-full rounded-[6px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] pl-4 pr-12 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--dr-ink-muted)] hover:text-[var(--dr-ink)]"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {pwStrength > 0 && (
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex flex-1 gap-1">
                    {[1, 2, 3].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                          pwStrength >= lvl
                            ? pwStrength === 1
                              ? "bg-[var(--dr-pulse)]"
                              : "bg-[var(--dr-primary)]"
                            : "bg-[var(--dr-border)]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[0.75rem] text-[var(--dr-ink-muted)]">
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] px-4 py-3 text-[0.875rem] font-medium text-[var(--dr-pulse-text)]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold disabled:opacity-60"
            >
              {submitting ? "Creating account..." : "Create account & continue"}
            </button>

            <button
              type="button"
              onClick={handleDemo}
              className="dr-btn-secondary inline-flex min-h-[52px] w-full items-center justify-center text-[0.96875rem] font-semibold"
            >
              Try demo workspace (switch roles inside)
            </button>
          </form>

          <p className="mt-6 text-center text-[0.9375rem] text-[var(--dr-ink-secondary)]">
            Already have a reel?{" "}
            <Link
              href="/login"
              className="font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>
        </motion.div>

        <div className="h-4" aria-hidden="true" />
      </main>
    </div>
  );
}
