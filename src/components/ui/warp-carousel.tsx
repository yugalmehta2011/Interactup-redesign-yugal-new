import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type WarpCardDetail = "slider" | "ring" | "wave" | "cross" | "none";

export interface WarpCard {
  title: string;
  value: string;
  caption: string;
  detail: WarpCardDetail;
}

interface WarpCarouselProps {
  cards: WarpCard[];
}

export const WarpCarousel: React.FC<WarpCarouselProps> = ({ cards }) => {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % cards.length), 3600);
    return () => window.clearInterval(id);
  }, [autoPlay, cards.length]);

  const step = (delta: number) => setIndex((i) => (i + delta + cards.length) % cards.length);

  return (
    <div className="rounded-[26px] bg-[#080C1C] text-white p-6 sm:p-8 border border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="font-mono text-xs text-[#CEFC38] uppercase tracking-wider">WarpCarousel · Ecosystem Telemetry</span>
          <h3 className="font-display text-2xl font-semibold mt-1">Verified InteractUp scale across India</h3>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Previous card" className="p-2 rounded-full bg-white/10 hover:bg-white/20">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => setAutoPlay((v) => !v)} aria-label="Toggle autoplay" className="p-2 rounded-full bg-white/10 hover:bg-white/20">
            {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next card" className="p-2 rounded-full bg-white/10 hover:bg-white/20">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => {
          const active = i === index;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => setIndex(i)}
              className={`text-left rounded-2xl p-5 border transition-all duration-300 ${
                active
                  ? "bg-cobalt-600 border-[#CEFC38] scale-[1.02] shadow-xl"
                  : "bg-white/[0.04] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-300">{card.title}</div>
              <div className="font-display text-4xl font-bold mt-3 text-white">{card.value}</div>
              <div className="text-xs text-slate-200 mt-2">{card.caption}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
