"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[var(--dr-canvas)] px-5 text-center text-[var(--dr-ink)]">
      <p className="font-mono-num text-[0.8125rem] font-semibold text-[var(--dr-pulse-text)]">
        SOMETHING WENT WRONG
      </p>
      <h1 className="font-display mt-2 text-[clamp(1.9rem,4.5vw,2.75rem)] font-extrabold tracking-[-0.035em]">
        We hit a quick snag.
      </h1>
      <p className="mt-3 max-w-[44ch] text-[1rem] text-[var(--dr-ink-secondary)]">
        Your local frames and streak stay safely saved in your browser. Try reloading this view.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="dr-btn-primary inline-flex min-h-[48px] items-center gap-2 px-6 text-[0.9375rem] font-semibold"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
        <Link href="/" className="dr-btn-secondary inline-flex min-h-[48px] items-center px-6 text-[0.9375rem] font-semibold">
          Go home
        </Link>
      </div>
    </main>
  );
}
