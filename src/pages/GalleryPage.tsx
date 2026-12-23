import React, { useState } from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { GALLERY_POSTERS } from "@/data/interactupData";

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<typeof GALLERY_POSTERS[number] | null>(null);
  const items = filter === "All" ? GALLERY_POSTERS : GALLERY_POSTERS.filter((g) => g.category === filter);

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-12">
      <PageHeroStage
        badge="04 · Community Live Archive · 15 Official Posters"
        titleMain="Every room, stage, and "
        titleAccent="poster."
        description="Browse all 15 official archived posters from InteractUp leader talks, national debate showcases, founder mixers, and campus sessions."
        primaryCta={{ label: "Browse archive", onClick: () => document.getElementById("poster-grid")?.scrollIntoView({ behavior: "smooth" }) }}
        secondaryCta={{ label: "Host a campus event", to: "/impact" }}
        metaLine="15 official posters · 45+ campuses · Pan-India archive"
        stageLabel="Verified Media · Official Posters"
        stagePill="15 ARCHIVES"
        kpis={[
          { value: "15", label: "Official Posters" },
          { value: "45+", label: "Partner Campuses" },
          { value: "120+", label: "Live Showcases" },
          { value: "6,000+", label: "Members Reached" },
        ]}
        pills={["EVENT GALLERY", "LEADER TALKS", "DEBATES", "CAMPUS SESSIONS"]}
      />

      <div className="flex flex-wrap gap-2">
        {["All", "Speaking", "Leadership", "Campus"].map((cat) => (
          <button key={cat} type="button" onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-full text-sm font-medium ${filter === cat ? "bg-cobalt-600 text-white" : "bg-[#F4F6FC] dark:bg-white/5"}`}>
            {cat}
          </button>
        ))}
      </div>

      <section id="poster-grid" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((poster) => (
          <button key={poster.id} type="button" onClick={() => setSelected(poster)} className="text-left rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-cobalt-500 transition-colors bg-[#080C1C]">
            <img src={poster.image} alt={poster.title} loading="lazy" className="w-full h-64 object-cover" />
            <div className="p-4 flex items-center justify-between text-white">
              <span className="font-display font-semibold text-sm">{poster.title}</span>
              <span className="font-mono text-[11px] text-[#CEFC38]">{poster.category}</span>
            </div>
          </button>
        ))}
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="max-w-2xl w-full bg-[#080C1C] rounded-2xl overflow-hidden border border-white/15" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.title} className="w-full max-h-[75vh] object-contain bg-black" />
            <div className="p-4 flex items-center justify-between text-white">
              <span className="font-display font-semibold">{selected.title}</span>
              <button type="button" onClick={() => setSelected(null)} className="px-4 py-1.5 rounded-full bg-white/10 text-xs">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
