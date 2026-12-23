import React from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { GlowCard } from "@/components/ui/spotlight-card";
import { PORTAL_ROUTES } from "@/data/interactupData";

export const StartupLaunchpadPage: React.FC = () => {
  const startupForm = PORTAL_ROUTES.find((r) => r.tag === "Founders")?.url ?? "#";
  const brandingForm = PORTAL_ROUTES.find((r) => r.tag === "Lifetime")?.url ?? "#";

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
      <PageHeroStage
        badge="09 · Founders & Builders · Execution Hub"
        titleMain="Turn raw theories into "
        titleAccent="traction."
        description="Stress-test MVPs with pan-India and global builders, get direct peer feedback, and sharpen your executive narrative through our ₹2,500 lifetime LinkedIn Personal Branding track."
        primaryCta={{ label: "Submit your MVP", onClick: () => window.open(startupForm, "_blank", "noopener") }}
        secondaryCta={{ label: "LinkedIn Branding (₹2,500)", onClick: () => window.open(brandingForm, "_blank", "noopener") }}
        metaLine="MVP feedback rooms · ₹2,500 LinkedIn Personal Branding (lifetime)"
        stageLabel="Startup Launchpad · Builders"
        stagePill="FOUNDER TRACK"
        kpis={[
          { value: "₹2,500", label: "LinkedIn Branding (Lifetime)" },
          { value: "MVP", label: "Live Peer Teardowns" },
          { value: "Global", label: "Builder Network" },
          { value: "0% Equity", label: "Community-First" },
        ]}
        pills={["STARTUP LAUNCHPAD", "MVP LAB", "LINKEDIN BRAND", "FOUNDERS"]}
      />

      <section className="grid md:grid-cols-3 gap-6">
        <GlowCard glowColor="blue"><h3 className="font-display text-xl font-bold mb-2">Live MVP Teardowns</h3><p className="text-sm text-[#51596C] dark:text-slate-300">Pitch working prototypes to honest early adopters across 45+ campuses.</p></GlowCard>
        <GlowCard glowColor="green"><h3 className="font-display text-xl font-bold mb-2">LinkedIn Personal Branding</h3><p className="text-sm text-[#51596C] dark:text-slate-300">₹2,500 one-time lifetime access to founder positioning & content architecture.</p></GlowCard>
        <GlowCard glowColor="purple"><h3 className="font-display text-xl font-bold mb-2">Campus Distribution</h3><p className="text-sm text-[#51596C] dark:text-slate-300">Collaborate with student chapter leads for real-world user testing and campus launches.</p></GlowCard>
      </section>
    </div>
  );
};
