import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function TermsPage() {
  return (
    <main className="mx-auto min-h-[100svh] max-w-[760px] bg-[var(--dr-canvas)] px-5 py-14 text-[var(--dr-ink)] sm:px-8">
      <Link href="/" className="inline-flex min-h-[44px] items-center gap-2 text-[0.9375rem] font-semibold text-[var(--dr-primary)]">
        <ArrowLeft className="h-4 w-4" />
        Back to DayReel
      </Link>
      <div className="mt-8 flex items-center gap-2.5">
        <BrandMark size={28} framed />
        <span className="font-display text-[1.25rem] font-extrabold">DayReel</span>
      </div>
      <h1 className="font-display mt-6 text-[clamp(2rem,4.5vw,2.75rem)] font-extrabold tracking-[-0.035em]">
        Terms of Service
      </h1>
      <p className="mt-3 text-[0.9375rem] text-[var(--dr-ink-muted)]">Effective date: December 2026</p>
      <div className="mt-8 space-y-6 text-[0.96875rem] leading-[1.68] text-[var(--dr-ink-secondary)]">
        <p>You retain full ownership of every frame, note, screenshot, and recap image you create on DayReel.</p>
        <p>Please do not post confidential credentials, proprietary client secrets, or unlawful content to public reel links. Planned subscription tiers reflect launch pricing; all preview features run locally right now with zero card required.</p>
      </div>
    </main>
  );
}
