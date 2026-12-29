import { Navbar } from "@/components/Navbar";
import { KineticHero } from "@/components/KineticHero";
import { DisciplineMarquee } from "@/components/DisciplineMarquee";
import { LivingReel } from "@/components/LivingReel";
import { RoleShowcase } from "@/components/RoleShowcase";
import { WebMobileShowcase } from "@/components/WebMobileShowcase";
import { StreakLab } from "@/components/StreakLab";
import { RecapStudio } from "@/components/RecapStudio";
import { PricingAndFooter } from "@/components/PricingAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--dr-canvas)] text-[var(--dr-ink)]">
      <Navbar variant="landing" />
      <main>
        <KineticHero />
        <DisciplineMarquee />
        <LivingReel />
        <RoleShowcase />
        <WebMobileShowcase />
        <StreakLab />
        <RecapStudio />
        <PricingAndFooter />
      </main>
    </div>
  );
}
