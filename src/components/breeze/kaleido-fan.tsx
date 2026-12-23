import React, { useState } from "react";

const CARDS = [
  { title: "Public Speaking", subtitle: "120+ Live Stages", seed: 11 },
  { title: "University Immersion", subtitle: "New Delhi Cohorts", seed: 23 },
  { title: "Mind Nutrients", subtitle: "6–7 Seat Weekly Rooms", seed: 37 },
  { title: "Startup Launchpad", subtitle: "MVP Teardown Arena", seed: 53 },
  { title: "Streak Arena", subtitle: "7-Tier Rewards Ladder", seed: 71 },
];

export const KaleidoFan: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [centerIdx, setCenterIdx] = useState(2);
  const [patternSeed, setPatternSeed] = useState(1);

  return (
    <div className={`relative rounded-[26px] bg-[#080C1C] text-white p-6 sm:p-8 overflow-hidden border border-white/10 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <span className="font-mono text-xs text-[#CEFC38] uppercase tracking-wider">Breeze UI · Kaleido Fan</span>
          <h3 className="font-display text-2xl font-semibold mt-1">Click a card to bring it center, or click center for a new pattern</h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-xs text-slate-300">
          Pattern #{patternSeed}
        </span>
      </div>
      <div className="flex items-center justify-center gap-3 sm:gap-5 py-6 overflow-x-auto">
        {CARDS.map((card, idx) => {
          const offset = idx - centerIdx;
          const isCenter = offset === 0;
          const rotate = offset * 8;
          const translateY = Math.abs(offset) * 14;
          const hue = (card.seed * patternSeed * 29) % 360;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => (isCenter ? setPatternSeed((s) => s + 1) : setCenterIdx(idx))}
              style={{
                transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${isCenter ? 1.06 : 0.94})`,
              }}
              className={`shrink-0 w-44 sm:w-52 h-64 rounded-2xl p-4 text-left flex flex-col justify-between transition-all duration-300 border ${
                isCenter
                  ? "border-[#CEFC38] shadow-2xl z-20"
                  : "border-white/15 opacity-80 hover:opacity-100 z-10"
              }`}
            >
              <div
                className="w-full h-36 rounded-xl"
                style={{
                  backgroundImage: `conic-gradient(from ${hue}deg at 50% 50%, #2248FC, #CEFC38, #080C1C, #60A5FA, #2248FC)`,
                }}
              />
              <div>
                <div className="font-display font-semibold text-base text-white">{card.title}</div>
                <div className="font-mono text-[11px] text-slate-300 mt-0.5">{card.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
