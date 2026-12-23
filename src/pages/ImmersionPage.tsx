import React, { useState } from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { DELHI_LANDMARKS, MIND_GAMES, OFFICIAL_LINKS } from "@/data/interactupData";

export const ImmersionPage: React.FC = () => {
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const total = students * days * 3000;

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-16">
      <PageHeroStage
        badge="02 · University Immersion · New Delhi Edition"
        titleMain="Academic theory meets real-world "
        titleAccent="action."
        description="Customizable 2 to 7 day experiential immersion cohorts in New Delhi for Management, Engineering, Law, and Liberal Arts institutions—combining 10 mind games, 8 landmarks, and live industry rooms."
        primaryCta={{ label: "Estimate cohort budget", onClick: () => document.getElementById("budget-calc")?.scrollIntoView({ behavior: "smooth" }) }}
        secondaryCta={{ label: "Official Application Portal", to: "/impact" }}
        metaLine="₹3,000 / student / day · 20+ students · 2–7 days"
        stageLabel="New Delhi · Experiential Cohort"
        stagePill="4-STAGE CYCLE"
        kpis={[
          { value: "₹3,000", label: "Per Student / Day" },
          { value: "10", label: "Applied Mind Games" },
          { value: "8", label: "Delhi Landmarks" },
          { value: "2–7 Days", label: "Customizable Format" },
        ]}
        pills={["IMMERSION", "DELHI COHORTS", "10 ARENAS", "OFFICIAL BROCHURE"]}
      />

      <section id="budget-calc" className="rounded-[26px] bg-[#F4F6FC] dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display text-3xl font-bold">Cohort Budget Estimator</h2>
          <div className="space-y-4">
            <label className="block">
              <div className="flex justify-between text-sm font-medium mb-1">
                <span>Cohort size (minimum 20 students)</span>
                <span className="font-mono text-cobalt-600">{students} students</span>
              </div>
              <input type="range" min={20} max={200} step={5} value={students} onChange={(e) => setStudents(Number(e.target.value))} className="w-full accent-cobalt-600" />
            </label>
            <label className="block">
              <div className="flex justify-between text-sm font-medium mb-1">
                <span>Immersion duration</span>
                <span className="font-mono text-cobalt-600">{days} days</span>
              </div>
              <input type="range" min={2} max={7} step={1} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full accent-cobalt-600" />
            </label>
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl bg-[#080C1C] text-white p-6 space-y-3 border border-white/10">
          <div className="font-mono text-xs text-[#CEFC38] uppercase">Estimated Institutional Total</div>
          <div className="font-display text-4xl font-bold">₹{total.toLocaleString("en-IN")}</div>
          <div className="text-xs text-slate-300">{students} students × {days} days × ₹3,000/day</div>
          <a href={OFFICIAL_LINKS.immersion} target="_blank" rel="noreferrer" className="inline-block mt-3 px-5 py-2.5 rounded-full bg-cobalt-600 text-white text-sm font-medium">
            View Official Immersion Page ↗
          </a>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold">10 Strategic Mind Games</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {MIND_GAMES.map((g, i) => (
              <div key={g} className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 text-sm font-medium">
                <span className="font-mono text-xs text-cobalt-600 mr-2">{String(i + 1).padStart(2, "0")}</span>
                {g}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold">8 Curated New Delhi Landmarks</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {DELHI_LANDMARKS.map((l, i) => (
              <div key={l} className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 text-sm font-medium">
                <span className="font-mono text-xs text-cobalt-600 mr-2">{String(i + 1).padStart(2, "0")}</span>
                {l}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
