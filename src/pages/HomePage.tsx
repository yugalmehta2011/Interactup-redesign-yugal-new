import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mic } from "lucide-react";
import { Swarm } from "@/components/breeze/swarm";
import { KaleidoFan } from "@/components/breeze/kaleido-fan";
import { GlowCard } from "@/components/ui/spotlight-card";
import { WarpCarousel } from "@/components/ui/warp-carousel";
import { ContourBackdrop } from "@/components/layout/ContourBackdrop";
import { ANNOUNCEMENTS, AUDIENCE_TRACKS, FAQ_ITEMS, GALLERY_POSTERS, OFFICIAL_LINKS } from "@/data/interactupData";

export const HomePage: React.FC<{ vfxEnabled: boolean }> = ({ vfxEnabled }) => {
  const [audienceId, setAudienceId] = useState(AUDIENCE_TRACKS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeAudience = AUDIENCE_TRACKS.find((a) => a.id === audienceId) ?? AUDIENCE_TRACKS[0];

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-20">
      {/* Flagship Hero */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cobalt-600/10 text-cobalt-600 dark:text-cobalt-400 font-mono text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-cobalt-600 inline-block" />
            <span>6,000+ members · 45+ campuses · 100% free</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-[1.03]">
            Your next move starts here<span className="text-cobalt-600">.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#51596C] dark:text-slate-300 leading-relaxed max-w-xl">
            Build confidence, lead live industry projects, and meet your people in a free pan-India and global community for students, professionals, colleges, and early-stage builders.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/circle-matches" className="px-6 py-3 rounded-full bg-cobalt-600 hover:bg-cobalt-700 text-white font-medium text-sm inline-flex items-center gap-2">
              Find my path <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/speaking-lab" className="px-5 py-3 rounded-full bg-[#F4F6FC] dark:bg-white/5 border border-slate-200 dark:border-white/10 font-medium text-sm inline-flex items-center gap-2">
              <Mic className="w-4 h-4 text-cobalt-600" /> Try Speaking Lab
            </Link>
          </div>
          <div className="font-mono text-xs text-[#7A8499] flex flex-wrap items-center gap-3">
            <span>Speak · Lead · Connect · Build</span>
            <a href={OFFICIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="hover:text-cobalt-600 underline underline-offset-4">
              Official WhatsApp ↗
            </a>
            <a href={OFFICIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-cobalt-600 underline underline-offset-4">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <Swarm vfxEnabled={vfxEnabled} />
        </div>
      </section>

      {/* Four Doors, One Ecosystem */}
      <section className="rounded-[26px] bg-[#F4F6FC] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-cobalt-600 uppercase tracking-wider">Four doors, one ecosystem</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">Where will you start?</h2>
          </div>
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white dark:bg-[#0B1023] border border-slate-200 dark:border-white/10">
            {AUDIENCE_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setAudienceId(track.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  track.id === audienceId
                    ? "bg-cobalt-600 text-white"
                    : "text-[#51596C] dark:text-slate-300 hover:text-[#0B1023]"
                }`}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">{activeAudience.headline}</h3>
            <p className="text-[#51596C] dark:text-slate-300 leading-relaxed">{activeAudience.description}</p>
            <ul className="space-y-2 text-sm">
              {activeAudience.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cobalt-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Link to={activeAudience.ctaRoute} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cobalt-600 text-white text-sm font-medium">
              {activeAudience.ctaLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-5 rounded-2xl bg-[#080C1C] text-white p-6 relative overflow-hidden border border-white/10 min-h-[210px] flex flex-col justify-between">
            <ContourBackdrop />
            <span className="relative z-10 font-mono text-xs text-[#CEFC38] uppercase">{activeAudience.label} Track</span>
            <div className="relative z-10 font-display text-4xl font-bold">{activeAudience.metric}</div>
          </div>
        </div>
      </section>

      {/* Partner Contour GlowCards */}
      <section className="space-y-6">
        <div>
          <div className="font-mono text-xs text-cobalt-600 uppercase tracking-wider">Institutional & Brand Tracks</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">Build with InteractUp</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Colleges & Universities", desc: "Launch official campus chapters or book 2–7 day New Delhi University Immersion cohorts (₹3,000/student/day).", to: "/immersion", color: "blue" as const },
            { title: "Companies & Partners", desc: "Commission live student case challenges, judge 120+ showcases, and recruit high-agency communicators.", to: "/impact", color: "green" as const },
            { title: "Communities & Founders", desc: "Co-host city meetups, run MVP teardowns inside Startup Launchpad, and reach 6,000+ builders.", to: "/startup-launchpad", color: "purple" as const },
          ].map((card) => (
            <GlowCard key={card.title} glowColor={card.color} className="overflow-hidden flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold">{card.title}</h3>
                <p className="text-sm text-[#51596C] dark:text-slate-300 leading-relaxed">{card.desc}</p>
              </div>
              <Link to={card.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:underline">
                Explore track <ArrowRight className="w-4 h-4" />
              </Link>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* KaleidoFan + WarpCarousel */}
      <KaleidoFan />
      <WarpCarousel
        cards={[
          { title: "Active Community", value: "6,000+", caption: "Pan-India & global student builders", detail: "ring" },
          { title: "Partner Campuses", value: "45+", caption: "Premier colleges across India", detail: "slider" },
          { title: "Live Showcases", value: "120+", caption: "Public speaking & debate arenas", detail: "wave" },
          { title: "Specialized Circles", value: "13", caption: "100% free student ecosystems", detail: "cross" },
        ]}
      />

      {/* Photo Strip + Community News */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-cobalt-600 uppercase tracking-wider">Inside InteractUp</div>
            <h2 className="font-display text-3xl font-bold mt-1">Official Archive Strip</h2>
          </div>
          <Link to="/gallery" className="text-sm font-semibold text-cobalt-600 hover:underline">View all 15 posters →</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {GALLERY_POSTERS.slice(0, 6).map((p) => (
            <Link key={p.id} to="/gallery" className="shrink-0 w-56 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-[#080C1C]">
              <img src={p.image} alt={p.title} loading="lazy" className="w-full h-44 object-cover" />
              <div className="p-3 text-xs font-mono text-slate-200">{p.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community News + FAQ */}
      <section className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold">Community news</h2>
            <Link to="/announcements" className="text-sm font-semibold text-cobalt-600 hover:underline">All updates →</Link>
          </div>
          <div className="space-y-3">
            {ANNOUNCEMENTS.map((a) => (
              <Link key={a.id} to="/announcements" className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-cobalt-500/50 transition-colors">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-[#080C1C] text-[#CEFC38] font-display font-bold text-xl flex items-center justify-center">
                  {a.numeral}
                </div>
                <div>
                  <div className="font-mono text-[11px] text-cobalt-600">{a.date} · {a.tag}</div>
                  <div className="font-display font-semibold">{a.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl font-bold">Common questions</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 dark:border-white/10 p-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-medium gap-4"
                >
                  <span>{item.q}</span>
                  <span className="w-7 h-7 shrink-0 rounded-full bg-[#F4F6FC] dark:bg-white/10 flex items-center justify-center font-mono">
                    {openFaq === idx ? "−" : "+"}
                  </span>
                </button>
                {openFaq === idx && (
                  <p className="text-sm text-[#51596C] dark:text-slate-300 mt-3 leading-relaxed">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
