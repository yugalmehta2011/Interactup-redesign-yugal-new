import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ContourBackdrop } from "./ContourBackdrop";

export interface PageHeroStageProps {
  badge: string;
  titleMain: string;
  titleAccent: string;
  description: string;
  primaryCta: { label: string; to?: string; onClick?: () => void };
  secondaryCta: { label: string; to?: string; onClick?: () => void };
  metaLine: string;
  stageLabel: string;
  stagePill: string;
  kpis: Array<{ value: string; label: string }>;
  pills: string[];
}

export const PageHeroStage: React.FC<PageHeroStageProps> = ({
  badge,
  titleMain,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  metaLine,
  stageLabel,
  stagePill,
  kpis,
  pills,
}) => {
  return (
    <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-12 border-b border-slate-200 dark:border-white/10">
      <div className="lg:col-span-6 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cobalt-600/10 text-cobalt-600 dark:text-cobalt-400 font-mono text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-cobalt-600 inline-block" />
          <span>{badge}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.04]">
          {titleMain}
          <span className="text-cobalt-600">{titleAccent}</span>
        </h1>
        <p className="text-base sm:text-lg text-[#51596C] dark:text-slate-300 leading-relaxed max-w-xl">
          {description}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {primaryCta.to ? (
            <Link
              to={primaryCta.to}
              className="px-6 py-3 rounded-full bg-cobalt-600 hover:bg-cobalt-700 text-white font-medium text-sm transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={primaryCta.onClick}
              className="px-6 py-3 rounded-full bg-cobalt-600 hover:bg-cobalt-700 text-white font-medium text-sm transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {secondaryCta.to ? (
            <Link
              to={secondaryCta.to}
              className="px-5 py-3 rounded-full bg-[#F4F6FC] dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-cobalt-500/40 font-medium text-sm transition-colors"
            >
              {secondaryCta.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={secondaryCta.onClick}
              className="px-5 py-3 rounded-full bg-[#F4F6FC] dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-cobalt-500/40 font-medium text-sm transition-colors"
            >
              {secondaryCta.label}
            </button>
          )}
        </div>
        <div className="font-mono text-xs text-[#7A8499] pt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{metaLine}</span>
          <span>·</span>
          <Link to="/" className="inline-flex items-center gap-1 hover:text-cobalt-600 underline underline-offset-4">
            <ArrowLeft className="w-3 h-3" /> Back to Home
          </Link>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="relative rounded-[26px] bg-[#080C1C] text-white p-6 sm:p-7 overflow-hidden border border-white/10 shadow-xl min-h-[330px] flex flex-col justify-between gap-6">
          <ContourBackdrop />
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[11px] text-slate-300">
              {stageLabel}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#CEFC38] text-[#0B1023] font-mono text-[11px] font-semibold">
              {stagePill}
            </span>
          </div>
          <div className="relative z-10 grid grid-cols-2 gap-3.5">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {kpi.value}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-1">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            {pills.map((pill, i) => (
              <span
                key={pill}
                className={`px-3 py-1 rounded-full text-[11px] font-mono ${
                  i === 0
                    ? "bg-[#CEFC38] text-[#0B1023] font-semibold"
                    : "bg-white/10 text-slate-200 border border-white/10"
                }`}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
