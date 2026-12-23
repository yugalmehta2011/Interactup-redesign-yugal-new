import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { HomePage } from "@/pages/HomePage";
import { ImmersionPage } from "@/pages/ImmersionPage";
import { SpeakingLabPage } from "@/pages/SpeakingLabPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { StreakArenaPage } from "@/pages/StreakArenaPage";
import { CircleMatchesPage } from "@/pages/CircleMatchesPage";
import { AnnouncementsPage } from "@/pages/AnnouncementsPage";
import { CommitteePage } from "@/pages/CommitteePage";
import { StartupLaunchpadPage } from "@/pages/StartupLaunchpadPage";
import { MindNutrientsPage } from "@/pages/MindNutrientsPage";
import { ImpactPortalPage } from "@/pages/ImpactPortalPage";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

export default function App() {
  const [dark, setDark] = useState(false);
  const [vfxEnabled, setVfxEnabled] = useState(true);
  const [cmdkOpen, setCmdkOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col ${vfxEnabled ? "" : "vfx-paused"}`}>
        <Navbar
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
          vfxEnabled={vfxEnabled}
          onToggleVfx={() => setVfxEnabled((v) => !v)}
          onOpenCmdk={() => setCmdkOpen(true)}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage vfxEnabled={vfxEnabled} />} />
            <Route path="/immersion" element={<ImmersionPage />} />
            <Route path="/speaking-lab" element={<SpeakingLabPage vfxEnabled={vfxEnabled} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/streak-arena" element={<StreakArenaPage />} />
            <Route path="/circle-matches" element={<CircleMatchesPage />} />
            <Route path="/announcements" element={<AnnouncementsPage />} />
            <Route path="/committee" element={<CommitteePage />} />
            <Route path="/startup-launchpad" element={<StartupLaunchpadPage />} />
            <Route path="/mind-nutrients" element={<MindNutrientsPage />} />
            <Route path="/impact" element={<ImpactPortalPage />} />
          </Routes>
        </main>
        <Footer />
        <CommandPalette open={cmdkOpen} onClose={() => setCmdkOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
