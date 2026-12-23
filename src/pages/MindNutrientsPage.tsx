import React from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { PORTAL_ROUTES } from "@/data/interactupData";

export const MindNutrientsPage: React.FC = () => {
  const formUrl = PORTAL_ROUTES.find((r) => r.tag === "Invite-Only")?.url ?? "#";

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
      <PageHeroStage
        badge="10 · Peer Intellectual Hub · Invite-Only"
        titleMain="Mind Nutrients for sharp "
        titleAccent="thinkers."
        description="Invite-only weekly peer-learning circles where multidisciplinary batches of 6–7 members deliver focused 10-minute breakdowns across tech, finance, design, law, and strategy."
        primaryCta={{ label: "Apply for invite", onClick: () => window.open(formUrl, "_blank", "noopener") }}
        secondaryCta={{ label: "Take Circle Quiz", to: "/circle-matches" }}
        metaLine="6–7 members / batch · 10-minute weekly teaching · Invite-only"
        stageLabel="Mind Nutrients · Weekly Rooms"
        stagePill="6–7 SEATS"
        kpis={[
          { value: "6–7", label: "Members Per Batch" },
          { value: "10 min", label: "Focused Peer Talks" },
          { value: "Weekly", label: "Consistent Cadence" },
          { value: "Invite", label: "Curated Admission" },
        ]}
        pills={["MIND NUTRIENTS", "PEER TEACHING", "CROSS-DOMAIN", "CURATED"]}
      />

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { step: "01", title: "Curated 6–7 Seat Batches", desc: "Small enough that every single participant speaks, teaches, and challenges assumptions weekly." },
          { step: "02", title: "10-Minute Teaching Rule", desc: "Prepare one sharp 10-minute synthesis from your domain—no fluff, no passive webinar attendance." },
          { step: "03", title: "Cross-Domain Synthesis", desc: "Engineers learn policy, designers learn unit economics, and law students learn product thinking." },
        ].map((c) => (
          <div key={c.step} className="rounded-2xl border border-slate-200 dark:border-white/10 p-6 space-y-2">
            <span className="font-mono text-xs text-cobalt-600">{c.step}</span>
            <h3 className="font-display text-xl font-bold">{c.title}</h3>
            <p className="text-sm text-[#51596C] dark:text-slate-300 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
