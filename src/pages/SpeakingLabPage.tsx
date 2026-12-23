import React, { useEffect, useState } from "react";
import { PageHeroStage } from "@/components/layout/PageHeroStage";
import { Readout } from "@/components/breeze/readout";
import { SPEAKING_PROMPTS } from "@/data/interactupData";

export const SpeakingLabPage: React.FC<{ vfxEnabled: boolean }> = ({ vfxEnabled }) => {
  const [promptIdx, setPromptIdx] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"wave" | "arch" | "inverted">("wave");

  useEffect(() => {
    if (!running) return;
    if (seconds <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running, seconds]);

  return (
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-10 space-y-14">
      <PageHeroStage
        badge="03 · Speaking Lab · Stage Anxiety Annihilator"
        titleMain="Thirty seconds of pure "
        titleAccent="nerve."
        description="Draw a spontaneous topic, speak for 30 seconds against a live vocal stage powered by our WebGL2 Readout shader, and drill composure under pressure."
        primaryCta={{ label: "Start 30s drill", onClick: () => { setSeconds(30); setRunning(true); } }}
        secondaryCta={{ label: "Register for live rooms", to: "/impact" }}
        metaLine="120+ showcases · Zero-judgement room · WebGL2 Readout"
        stageLabel="WebGL2 Readout · Live Stage"
        stagePill="30s DRILL"
        kpis={[
          { value: "30 sec", label: "Spontaneous Sprint" },
          { value: "120+", label: "Debate Showcases" },
          { value: "3 Modes", label: "Shader Waveforms" },
          { value: "WebGL2", label: "Readout Shader" },
        ]}
        pills={["SPEAKING LAB", "SPONTANEOUS", "NO SCRIPTS", "LIVE RUBRIC"]}
      />

      <section className="rounded-[26px] bg-[#080C1C] text-white p-6 sm:p-8 border border-white/10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#CEFC38] uppercase">Spontaneous Prompt</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">{SPEAKING_PROMPTS[promptIdx]}</h2>
          </div>
          <div className="font-display text-5xl font-bold text-[#CEFC38]">{String(seconds).padStart(2, "0")}s</div>
        </div>
        <div className="h-44 w-full">
          <Readout mode={mode} vfxEnabled={vfxEnabled} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => { if (seconds === 0) setSeconds(30); setRunning((r) => !r); }} className="px-6 py-2.5 rounded-full bg-cobalt-600 text-white text-sm font-medium">
            {running ? "Pause Timer" : "Start 30s Timer"}
          </button>
          <button type="button" onClick={() => { setRunning(false); setSeconds(30); setPromptIdx((i) => (i + 1) % SPEAKING_PROMPTS.length); }} className="px-5 py-2.5 rounded-full bg-white/10 text-sm">
            Next Prompt
          </button>
          {(["wave", "arch", "inverted"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} className={`px-4 py-2 rounded-full font-mono text-xs ${mode === m ? "bg-[#CEFC38] text-[#0B1023] font-semibold" : "bg-white/10 text-slate-300"}`}>
              {m}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
