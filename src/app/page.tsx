import { Navbar } from "@/components/Navbar";
import { KineticHero } from "@/components/KineticHero";
import { DayReelJourney } from "@/components/DayReelJourney";
import { LivingReel } from "@/components/LivingReel";
import { RoleShowcase } from "@/components/RoleShowcase";
import { WebMobileShowcase } from "@/components/WebMobileShowcase";
import { StreakLab } from "@/components/StreakLab";
import { RecapStudio } from "@/components/RecapStudio";
import { MobileAppSection } from "@/components/MobileAppSection";
import { FaqSection } from "@/components/FaqSection";
import { PricingAndFooter } from "@/components/PricingAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--dr-canvas)] text-[var(--dr-ink)]">
      <Navbar variant="landing" />
      <main id="main-content">
        <KineticHero />
        <DayReelJourney />
        <RoleShowcase />
        <div className="w-full border-y border-[var(--dr-border)] bg-[var(--dr-surface)]">
          <LivingReel />
        </div>
        <div className="w-full bg-[var(--dr-surface-tint)]">
          <StreakLab />
        </div>
        <div className="w-full bg-[var(--dr-surface)]">
          <RecapStudio />
        </div>
        <WebMobileShowcase />
        <MobileAppSection />
        <FaqSection />
        <PricingAndFooter />
      </main>
    </div>
  );
}
