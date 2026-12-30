"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { loginAccount, loginDemoAccount, useDayReelState } from "@/lib/dayreel-store";

export default function LoginPage() {
  const router = useRouter();
  const state = useDayReelState();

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

  return (
    <div className="grid min-h-[100svh] grid-cols-1 bg-[var(--dr-canvas)] text-[var(--dr-ink)] lg:grid-cols-12">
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
              src="/frames/frame-desk.jpg"
              alt="Sunlit wooden studio desk with laptop, notebook, and cobalt mug"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <p className="font-editorial text-[1.85rem] italic leading-[1.18] text-[#F1EFE9]">
            One honest frame keeps the whole week moving.
          </p>
        </div>

        <p className="font-mono-num text-[0.75rem] text-[#808899]">
          dayreel.app
        </p>
      </aside>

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
              href="/signup"
              className="dr-nav-link inline-flex min-h-[44px] items-center px-3 text-[0.9375rem] font-medium"
            >
              Sign up
            </Link>
          </div>
        </div>

        <div className="mx-auto my-auto w-full max-w-[420px] py-10">
          <h1 className="font-display text-[clamp(2rem,4vw,2.65rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
            Welcome back
          </h1>
          <p className="mt-2 text-[1rem] text-[var(--dr-ink-secondary)]">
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
                className="min-h-[48px] w-full rounded-[6px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] px-4 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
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
                  className="min-h-[48px] w-full rounded-[6px] border border-[var(--dr-border-strong)] bg-[var(--dr-surface)] pl-4 pr-12 text-[var(--dr-ink)] placeholder:text-[var(--dr-ink-muted)] focus:border-[var(--dr-primary)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[var(--dr-ink-muted)] hover:text-[var(--dr-ink)]"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-[6px] border border-[var(--dr-pulse)] bg-[var(--dr-pulse-soft)] px-4 py-3 text-[0.875rem] font-medium text-[var(--dr-pulse-text)]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="dr-btn-primary inline-flex min-h-[50px] w-full items-center justify-center text-[0.96875rem] font-semibold"
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => {
                loginDemoAccount();
                router.push("/app");
              }}
              className="dr-btn-secondary inline-flex min-h-[48px] w-full items-center justify-center text-[0.9375rem] font-semibold"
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
        </div>

        <p className="text-center text-[0.8125rem] text-[var(--dr-ink-muted)] lg:text-left">
          Local preview auth — accounts created here are stored privately in your browser.
        </p>
      </main>
    </div>
  );
}
