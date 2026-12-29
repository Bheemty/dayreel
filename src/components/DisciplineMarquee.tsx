"use client";

const ROLES_TICKER = [
  "Product & UI/UX",
  "Frontend & Mobile",
  "Backend & Full-Stack",
  "Data & BI Analysts",
  "AI & ML Engineers",
  "DevOps & Cloud",
  "QA & Test Engineers",
  "Cybersecurity",
  "Product Managers",
  "Tech Writers",
  "Indie Founders",
  "Students & Fellows",
];

export function DisciplineMarquee() {
  return (
    <section
      aria-label="Disciplines supported by DayReel"
      className="relative w-full overflow-x-clip border-y border-[var(--dr-border)] bg-[var(--dr-surface-tint)] py-5"
    >
      <div className="dr-marquee-track flex w-max items-center gap-10 pr-10">
        {[...ROLES_TICKER, ...ROLES_TICKER].map((role, idx) => (
          <div key={`${role}-${idx}`} className="flex shrink-0 items-center gap-10">
            <span className="font-display whitespace-nowrap text-[clamp(1.125rem,1.8vw,1.375rem)] font-bold tracking-[-0.025em] text-[var(--dr-ink-secondary)]">
              {role}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--dr-primary)] opacity-55"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
