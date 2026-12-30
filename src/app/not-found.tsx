import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[var(--dr-canvas)] px-5 text-center text-[var(--dr-ink)]">
      <BrandMark size={38} framed />
      <p className="font-mono-num mt-6 text-[0.8125rem] font-semibold text-[var(--dr-primary)]">
        404 · FRAME NOT FOUND
      </p>
      <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3rem)] font-extrabold tracking-[-0.035em]">
        This page isn&apos;t in the reel.
      </h1>
      <p className="mt-3 max-w-[44ch] text-[1rem] text-[var(--dr-ink-secondary)]">
        The link may have moved or the handle may not exist yet. Head home or inspect a live creator reel.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="dr-btn-primary inline-flex min-h-[48px] items-center gap-2 px-6 text-[0.9375rem] font-semibold">
          <ArrowLeft className="h-4 w-4" />
          Back to DayReel
        </Link>
        <Link href="/u/taye" className="dr-btn-secondary inline-flex min-h-[48px] items-center px-6 text-[0.9375rem] font-semibold">
          View sample reel
        </Link>
      </div>
    </main>
  );
}
