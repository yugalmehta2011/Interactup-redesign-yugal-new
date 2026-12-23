import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";

const ROUTES = [
  { path: "/", label: "01 · Home Lounge", tag: "Hero & Swarm" },
  { path: "/immersion", label: "02 · University Immersion", tag: "Budget Estimator" },
  { path: "/speaking-lab", label: "03 · 30-Second Speaking Lab", tag: "WebGL2 Readout" },
  { path: "/gallery", label: "04 · Event Gallery", tag: "15 Posters" },
  { path: "/streak-arena", label: "05 · Streak Arena", tag: "LinkedIn Builder" },
  { path: "/circle-matches", label: "06 · Circle Matches Quiz", tag: "Diagnostic" },
  { path: "/announcements", label: "07 · Announcements", tag: "May 2026" },
  { path: "/committee", label: "08 · National Core Committee", tag: "14 Leaders" },
  { path: "/startup-launchpad", label: "09 · Startup Launchpad", tag: "Founders" },
  { path: "/mind-nutrients", label: "10 · Mind Nutrients", tag: "6–7 Seat Rooms" },
  { path: "/impact", label: "11 · Impact & Application Portal", tag: "9 Official Routes" },
];

export const CommandPalette: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;
  const filtered = ROUTES.filter(
    (r) =>
      r.label.toLowerCase().includes(query.toLowerCase()) ||
      r.tag.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-24 px-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0E1429] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-white/10">
          <Search className="w-4 h-4 text-[#7A8499]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any of the 11 InteractUp pages..."
            className="w-full bg-transparent outline-none text-sm"
          />
          <button type="button" onClick={onClose} aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => {
                navigate(item.path);
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm hover:bg-[#F4F6FC] dark:hover:bg-white/10"
            >
              <span className="font-medium">{item.label}</span>
              <span className="font-mono text-xs text-cobalt-600">{item.tag}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
