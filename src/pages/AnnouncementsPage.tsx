import React, { useState } from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { ANNOUNCEMENTS, OFFICIAL_LINKS } from "@/data/interactupData";

export const AnnouncementsPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const filtered = ANNOUNCEMENTS.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      <PageHeroStage
        badge="07 · News Archive · May 2026 Bulletin"
        titleMain="Latest dispatches and "
        titleAccent="releases."
        description="Track official InteractUp announcements—from Mrs. Shweta Shukla's 4-person Fluency Batches and the Bengaluru Meetup to crossing 5,000+ active builders."
        primaryCta={{ label: "Join WhatsApp Hub", onClick: () => window.open(OFFICIAL_LINKS.whatsapp, "_blank", "noopener") }}
        secondaryCta={{ label: "Application Portal", to: "/impact" }}
        metaLine="May 2026 edition · Verified official dispatches"
        stageLabel="Community News · Live Feed"
        stagePill="MAY 2026"
        kpis={[
          { value: "5,000+", label: "Builders Milestone" },
          { value: "4-Seat", label: "Fluency Micro-Batches" },
          { value: "BLR", label: "Bengaluru Meetup" },
          { value: "Live", label: "Filterable Feed" },
        ]}
        pills={["ANNOUNCEMENTS", "FLUENCY BATCHES", "BENGALURU", "5K MILESTONE"]}
      />

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter announcements..."
        className="w-full max-w-md px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-[#F4F6FC] dark:bg-white/5 text-sm"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((a) => (
          <article key={a.id} className="rounded-2xl border border-slate-200 dark:border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-cobalt-600">{a.date} · {a.tag}</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#080C1C] text-[#CEFC38] font-display font-bold text-sm">{a.numeral}</span>
            </div>
            <h2 className="font-display text-xl font-bold">{a.title}</h2>
            <p className="text-sm text-[#51596C] dark:text-slate-300 leading-relaxed">{a.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
};
