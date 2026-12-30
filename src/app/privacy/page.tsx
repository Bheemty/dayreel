import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-3 text-[0.9375rem] text-[var(--dr-ink-muted)]">Effective date: December 2026</p>
      <div className="mt-8 space-y-6 text-[0.96875rem] leading-[1.68] text-[var(--dr-ink-secondary)]">
        <p>DayReel helps designers, engineers, writers, and builders maintain a daily proof-of-work habit. In this preview build, all frames, streaks, custom roles, tags, and waitlist emails stay locally in your browser&apos;s storage.</p>
        <p>When live accounts launch, we collect only what is needed to power your account and public reel handle — your email, profile details, uploaded frames, and streak records — and we never sell personal data.</p>
        <p>You may clear preview data anytime from browser settings or delete your account directly from Profile once live accounts launch. Contact support@dayreel.app with questions.</p>
      </div>
    </main>
  );
}
