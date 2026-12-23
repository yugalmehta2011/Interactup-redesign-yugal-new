import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeroStage } from "@/components/layout/PageHeroStage";

const QUESTIONS = [
  { q: "What is your main goal right now?", options: ["Conquer stage fear", "Validate a startup MVP", "Lead campus cohorts", "Weekly peer learning"] },
  { q: "Preferred room size?", options: ["Live stage showcase", "6–7 person tight circle", "20+ campus cohort", "Open builder lounge"] },
  { q: "Weekly time commitment?", options: ["30 min sprint", "1–2 hours", "Multi-day immersion", "Flexible async"] },
];

export const CircleMatchesPage: React.FC = () => {
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === QUESTIONS.length;
  const pick = (optIdx: number) => setAnswers((a) => [...a, optIdx]);

  const recommendation =
    answers[0] === 0 ? { name: "Speaking Lab & Streak Arena", to: "/speaking-lab" } :
    answers[0] === 1 ? { name: "Startup Launchpad", to: "/startup-launchpad" } :
    answers[0] === 2 ? { name: "University Immersion & Campus Chapters", to: "/immersion" } :
    { name: "Mind Nutrients Weekly Circle", to: "/mind-nutrients" };

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      <PageHeroStage
        badge="06 · Find My Path · Interactive Diagnostic"
        titleMain="Find your exact InteractUp "
        titleAccent="circle."
        description="Answer three focused questions about your goals, stage, and preferred energy to get matched instantly with the right InteractUp initiatives."
        primaryCta={{ label: "Restart quiz", onClick: () => setAnswers([]) }}
        secondaryCta={{ label: "Browse all 9 routes", to: "/impact" }}
        metaLine="3 questions · 13 specialized circles · 100% free"
        stageLabel="Diagnostic Engine · 13 Circles"
        stagePill="30s MATCH"
        kpis={[
          { value: "3 Steps", label: "Quick Diagnostic" },
          { value: "13", label: "Specialized Circles" },
          { value: "4 Tracks", label: "All Audiences" },
          { value: "100%", label: "Free Student Access" },
        ]}
        pills={["CIRCLE QUIZ", "PERSONALIZED", "INSTANT ROUTE", "ZERO FEE"]}
      />

      <section className="max-w-2xl mx-auto rounded-[26px] border border-slate-200 dark:border-white/10 p-6 sm:p-8 space-y-6">
        {!done ? (
          <>
            <div className="font-mono text-xs text-cobalt-600">Question {answers.length + 1} of {QUESTIONS.length}</div>
            <h2 className="font-display text-2xl font-bold">{QUESTIONS[answers.length].q}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {QUESTIONS[answers.length].options.map((opt, idx) => (
                <button key={opt} type="button" onClick={() => pick(idx)} className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-cobalt-600 text-left font-medium text-sm">
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="font-mono text-xs text-cobalt-600 uppercase">Your Matched Circle</div>
            <h2 className="font-display text-3xl font-bold">{recommendation.name}</h2>
            <div className="flex gap-3">
              <Link to={recommendation.to} className="px-6 py-2.5 rounded-full bg-cobalt-600 text-white text-sm font-medium">Open Matched Page →</Link>
              <button type="button" onClick={() => setAnswers([])} className="px-5 py-2.5 rounded-full bg-[#F4F6FC] dark:bg-white/10 text-sm">Retake</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
