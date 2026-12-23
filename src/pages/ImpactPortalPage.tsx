import React from "react";
import { ExternalLink } from "lucide-react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { PORTAL_ROUTES } from "@/data/interactupData";

export const ImpactPortalPage: React.FC = () => (
  <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
    <PageHeroStage
      badge="11 · Partnerships, Impact & Application Portal"
      titleMain="Nine official doors into "
      titleAccent="InteractUp."
      description="Every verified InteractUp WhatsApp community, Google Form, campus chapter benefit, and institutional partnership route centralized in one clean directory."
      primaryCta={{ label: "Jump to 9 official routes", onClick: () => document.getElementById("routes-grid")?.scrollIntoView({ behavior: "smooth" }) }}
      secondaryCta={{ label: "Estimate Immersion Budget", to: "/immersion" }}
      metaLine="7 college chapter benefits · 9 verified official forms & links"
      stageLabel="Official Directory · Verified"
      stagePill="9 ROUTES"
      kpis={[
        { value: "9", label: "Official Portal Links" },
        { value: "7", label: "College Chapter Perks" },
        { value: "45+", label: "Active Campuses" },
        { value: "100%", label: "Verified URLs" },
      ]}
      pills={["APPLICATION PORTAL", "WHATSAPP HUB", "CAMPUS CHAPTERS", "PARTNERS"]}
    />

    <section id="routes-grid" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {PORTAL_ROUTES.map((r) => (
        <a
          key={r.title}
          href={r.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-slate-200 dark:border-white/10 hover:border-cobalt-600 p-6 flex flex-col justify-between gap-4 transition-colors"
        >
          <div className="space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-cobalt-600/10 text-cobalt-600 font-mono text-[11px]">{r.tag}</span>
            <h3 className="font-display text-lg font-bold">{r.title}</h3>
            <p className="text-sm text-[#51596C] dark:text-slate-300">{r.desc}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600">
            Open official link <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>
      ))}
    </section>
  </div>
);
