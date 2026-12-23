import React from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { COMMITTEE_MEMBERS } from "@/data/interactupData";

export const CommitteePage: React.FC = () => (
  <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
    <PageHeroStage
      badge="08 · Community Leadership & Governance"
      titleMain="The National Core "
      titleAccent="Committee."
      description="Meet the 14 student and alumni leaders steering InteractUp's national operations, led by President Megha and General Secretary Nayna, alongside our Executive Privilege Charter."
      primaryCta={{ label: "Apply for leadership", to: "/impact" }}
      secondaryCta={{ label: "Explore Streak Arena", to: "/streak-arena" }}
      metaLine="14 verified leaders · Executive Charter · 4-tier accountability"
      stageLabel="National Governance · Verified"
      stagePill="14 LEADERS"
      kpis={[
        { value: "14", label: "Core Committee" },
        { value: "4 Tiers", label: "Accountability Model" },
        { value: "100%", label: "Student & Alumni Led" },
        { value: "Pan-India", label: "National Reach" },
      ]}
      pills={["CORE COMMITTEE", "LEADERSHIP", "CHARTER", "GOVERNANCE"]}
    />

    <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {COMMITTEE_MEMBERS.map((m) => (
        <div key={m.name} className="rounded-2xl border border-slate-200 dark:border-white/10 p-5 flex items-center gap-4">
          {m.image ? (
            <img src={m.image} alt={m.name} loading="lazy" className="w-14 h-14 rounded-full object-cover bg-[#080C1C]" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-cobalt-600 text-white font-display font-bold flex items-center justify-center">
              {m.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <div className="font-display font-bold">{m.name}</div>
            <div className="text-xs text-[#51596C] dark:text-slate-400">{m.role}</div>
            <div className="font-mono text-[10px] text-cobalt-600 mt-0.5">{m.tier}</div>
          </div>
        </div>
      ))}
    </section>
  </div>
);
