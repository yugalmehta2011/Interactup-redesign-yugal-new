import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Moon, Search, Sparkles, Sun } from "lucide-react";

interface NavbarProps {
  dark: boolean;
  onToggleDark: () => void;
  vfxEnabled: boolean;
  onToggleVfx: () => void;
  onOpenCmdk: () => void;
}

const PRIMARY_NAV = [
  { to: "/", label: "Explore" },
  { to: "/speaking-lab", label: "Speaking Lab" },
  { to: "/immersion", label: "Immersion" },
  { to: "/gallery", label: "Gallery" },
  { to: "/committee", label: "Committee" },
  { to: "/impact", label: "For Partners" },
];

const MORE_NAV = [
  { to: "/streak-arena", label: "Streak Arena" },
  { to: "/circle-matches", label: "Circle Matches Quiz" },
  { to: "/announcements", label: "Announcements" },
  { to: "/startup-launchpad", label: "Startup Launchpad" },
  { to: "/mind-nutrients", label: "Mind Nutrients" },
];

export const Navbar: React.FC<NavbarProps> = ({
  dark,
  onToggleDark,
  vfxEnabled,
  onToggleVfx,
  onOpenCmdk,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#070B18]/90 backdrop-blur-md">
      <div className="max-w-[1376px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-extrabold text-xl tracking-tight">
          interactup<span className="text-cobalt-600">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-cobalt-600/10 text-cobalt-600 dark:text-cobalt-400"
                    : "text-[#51596C] dark:text-slate-300 hover:text-[#0B1023] dark:hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              className="px-3 py-1.5 rounded-full text-sm font-medium text-[#51596C] dark:text-slate-300 hover:text-[#0B1023] dark:hover:text-white inline-flex items-center gap-1"
            >
              More <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {moreOpen && (
              <div
                onMouseLeave={() => setMoreOpen(false)}
                className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E1429] shadow-xl p-2 space-y-1"
              >
                {MORE_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-cobalt-600 text-white"
                          : "hover:bg-[#F4F6FC] dark:hover:bg-white/10"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCmdk}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-[#F4F6FC] dark:bg-white/5 text-xs text-[#51596C] dark:text-slate-300 hover:border-cobalt-500/40"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-white/10">⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={onToggleVfx}
            className="px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10 font-mono text-xs inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-cobalt-600" />
            VFX: {vfxEnabled ? "On" : "Off"}
          </button>
          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle theme"
            className="p-2 rounded-full border border-slate-200 dark:border-white/10 hover:border-cobalt-500/40"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link
            to="/impact"
            className="px-4 py-2 rounded-full bg-cobalt-600 hover:bg-cobalt-700 text-white text-sm font-medium transition-colors"
          >
            Join for free
          </Link>
        </div>
      </div>
    </header>
  );
};
