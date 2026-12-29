"use client";

import { AppShell } from "@/components/AppShell";
import { StreakLab } from "@/components/StreakLab";
import { RecapStudio } from "@/components/RecapStudio";

export default function AppRecapPage() {
  return (
    <AppShell>
      <main className="-mx-4 sm:-mx-8">
        <div className="border-b border-[var(--dr-border)] px-4 pb-6 sm:px-8">
          <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
            Weekly recap & streaks
          </h1>
          <p className="mt-1.5 text-[0.9375rem] text-[var(--dr-ink-secondary)]">
            Review your six-week streak board, use a freeze if needed, and export your Friday summary PNG.
          </p>
        </div>
        <RecapStudio />
        <StreakLab />
      </main>
    </AppShell>
  );
}
