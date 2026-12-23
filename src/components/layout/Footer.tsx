import React from "react";
import { Link } from "react-router-dom";
import { OFFICIAL_LINKS } from "@/data/interactupData";

export const Footer: React.FC = () => (
  <footer className="mt-20 border-t border-slate-200 dark:border-white/10 bg-[#F4F6FC] dark:bg-[#0B1023]">
    <div className="max-w-[1376px] mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div className="space-y-3">
        <div className="font-display font-extrabold text-xl">
          interactup<span className="text-cobalt-600">.</span>
        </div>
        <p className="text-sm text-[#51596C] dark:text-slate-400">
          Free pan-India and global community for students, professionals, colleges, and early-stage builders.
        </p>
      </div>
      <div className="space-y-2 text-sm">
        <div className="font-mono text-xs uppercase text-[#7A8499]">Core Pages</div>
        <Link to="/" className="block hover:text-cobalt-600">Home Lounge</Link>
        <Link to="/immersion" className="block hover:text-cobalt-600">University Immersion</Link>
        <Link to="/speaking-lab" className="block hover:text-cobalt-600">30s Speaking Lab</Link>
        <Link to="/gallery" className="block hover:text-cobalt-600">Event Gallery (15 Posters)</Link>
      </div>
      <div className="space-y-2 text-sm">
        <div className="font-mono text-xs uppercase text-[#7A8499]">Community & Labs</div>
        <Link to="/streak-arena" className="block hover:text-cobalt-600">Streak Arena</Link>
        <Link to="/circle-matches" className="block hover:text-cobalt-600">Circle Matches Quiz</Link>
        <Link to="/startup-launchpad" className="block hover:text-cobalt-600">Startup Launchpad</Link>
        <Link to="/mind-nutrients" className="block hover:text-cobalt-600">Mind Nutrients</Link>
      </div>
      <div className="space-y-2 text-sm">
        <div className="font-mono text-xs uppercase text-[#7A8499]">Official Channels</div>
        <Link to="/committee" className="block hover:text-cobalt-600">National Core Committee</Link>
        <Link to="/announcements" className="block hover:text-cobalt-600">Announcements</Link>
        <a href={OFFICIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="block hover:text-cobalt-600">
          Official WhatsApp ↗
        </a>
        <a href={OFFICIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="block hover:text-cobalt-600">
          LinkedIn ↗
        </a>
      </div>
    </div>
  </footer>
);
