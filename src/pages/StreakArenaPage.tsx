import React, { useState } from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { STREAK_TIERS } from "@/data/interactupData";

export const StreakArenaPage: React.FC = () => {
  const [wins, setWins] = useState(2);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  const tier = [...STREAK_TIERS].reverse().find((t) => wins >= t.wins) ?? STREAK_TIERS[0];
  const postText = `Milestone unlocked at InteractUp: reached ${tier.name} (${wins} showcase wins) in the Streak Arena! Building real stage composure with 6,000+ peers across 45+ campuses. #InteractUp #PublicSpeaking`;

  const copyPost = () => {
    navigator.clipboard?.writeText(postText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
      <PageHeroStage
        badge="05 · Certificate Streak System · 7-Tier Ladder"
        titleMain="Climb the streak rewards "
        titleAccent="ladder."
        description="Win soft-skill competitions and fluency showcases to advance from Newcomer to Gold 1. Simulate the pause-on-loss rule and generate a LinkedIn milestone post."
        primaryCta={{ label: "Log a simulated win", onClick: () => { setPaused(false); setWins((w) => Math.min(12, w + 1)); } }}
        secondaryCta={{ label: "Simulate pause-on-loss", onClick: () => setPaused(true) }}
        metaLine="Newcomer → Bronze → Silver → Gold 1 · Pause-on-loss"
        stageLabel="Progression Engine · 7 Tiers"
        stagePill={tier.name.toUpperCase()}
        kpis={[
          { value: tier.name, label: "Current Tier" },
          { value: String(wins), label: "Verified Wins" },
          { value: paused ? "Paused" : "Active", label: "Streak Status" },
          { value: "7 Tiers", label: "Full Ladder" },
        ]}
        pills={["STREAK ARENA", "BRONZE TO GOLD", "LINKEDIN READY", "COMPETITIONS"]}
      />

      <section className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          {STREAK_TIERS.map((t) => {
            const unlocked = wins >= t.wins;
            return (
              <div key={t.name} className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${unlocked ? "border-cobalt-600 bg-cobalt-600/5" : "border-slate-200 dark:border-white/10 opacity-70"}`}>
                <div>
                  <div className="font-display font-bold">{t.name}</div>
                  <div className="text-sm text-[#51596C] dark:text-slate-300">{t.perk}</div>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#080C1C] text-[#CEFC38]">{t.wins} wins</span>
              </div>
            );
          })}
        </div>
        <div className="lg:col-span-5 rounded-2xl bg-[#F4F6FC] dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-6 space-y-4 h-fit">
          <h2 className="font-display text-2xl font-bold">LinkedIn Milestone Post Builder</h2>
          <textarea readOnly value={postText} rows={5} className="w-full rounded-xl p-3 text-sm bg-white dark:bg-[#080C1C] border border-slate-200 dark:border-white/10" />
          <button type="button" onClick={copyPost} className="px-5 py-2.5 rounded-full bg-cobalt-600 text-white text-sm font-medium">
            {copied ? "Copied to clipboard!" : "Copy LinkedIn Post"}
          </button>
        </div>
      </section>
    </div>
  );
};
