"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Eye, EyeOff } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { loginAccount, loginDemoAccount, useDayReelState } from "@/lib/dayreel-store";

export default function LoginPage() {
  const router = useRouter();
  const state = useDayReelState();
  const reduce = useReducedMotion();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginAccount({ email, password });
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in.");
      return;
    }
    setError(null);
    const match = state.accounts.find((a) => a.email === email.trim().toLowerCase());
    router.push(match && !match.onboarded ? "/onboarding" : "/app");
  };

  const handleDemo = () => {
    loginDemoAccount();
    router.push("/app");
  };

  return (
    <div className="flex min-h-[100svh] flex-col justify-between bg-[var(--dr-canvas)] px-5 py-6 text-[var(--dr-ink)] sm:px-10 lg:py-10">
      <div className="mx-auto flex w-full max-w-[1260px] items-center justify-between">
        <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5">
          <BrandMark size={30} framed />
          <span className="font-display text-[1.1875rem] font-extrabold tracking-[-0.03em]">
            DayReel
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle variant="icon" />
          <Link
            href="/signup"
            className="dr-nav-link inline-flex min-h-[44px] items-center px-3 text-[0.9375rem] font-medium"
          >
            Sign up
          </Link>
        </div>
      </div>

      <motion.main
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto my-auto w-full max-w-[440px] py-10"
      >
        <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          Welcome back
        </h1>
        <p className="mt-2.5 text-[1rem] text-[var(--dr-ink-secondary)]">
          Sign in to continue your streak and drop today&apos;s frame.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
            >
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="you@example.com"
              className="min-h-[50px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-[0.875rem] font-medium text-[var(--dr-ink)]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Your password"
                className="min-h-[50px] w-full rounded-xl border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] pl-4 pr-12 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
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
            className="dr-btn-primary inline-flex min-h-[54px] w-full items-center justify-center text-[1rem] font-semibold"
          >
            Log in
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
          New to DayReel?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[var(--dr-primary)] underline-offset-4 hover:underline"
          >
            Create free account
          </Link>
        </p>
      </motion.main>

      <p className="text-center text-[0.8125rem] text-[var(--dr-ink-muted)]">
        Local preview auth — accounts created here are stored privately in your browser.
      </p>
    </div>
  );
}
