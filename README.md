# InteractUp — Full Multi-Page Frontend (React + TypeScript + Tailwind + Vite)

Full multi-page React + TypeScript + Tailwind CSS + shadcn frontend for the **InteractUp National Hackathon** redesign, featuring **11 dedicated routed pages**—every single page built with the same flagship split-grid editorial Hero Stage as the Home page—plus all 5 custom interactive components (`Swarm`, `Readout`, `KaleidoFan`, `GlowCard`, `WarpCarousel`).

## Project Structure

- `src/pages/` — 11 full-featured routed pages (`HomePage`, `ImmersionPage`, `SpeakingLabPage`, `GalleryPage`, `StreakArenaPage`, `CircleMatchesPage`, `AnnouncementsPage`, `CommitteePage`, `StartupLaunchpadPage`, `MindNutrientsPage`, `ImpactPortalPage`)
- `src/components/breeze/` — `swarm.tsx`, `readout.tsx`, `kaleido-fan.tsx`
- `src/components/ui/` — `spotlight-card.tsx` (`GlowCard`), `warp-carousel.tsx` (`WarpCarousel`)
- `src/components/layout/` — `Navbar.tsx`, `Footer.tsx`, `CommandPalette.tsx`, `PageHeroStage.tsx`, `ContourBackdrop.tsx`
- `src/data/interactupData.ts` — 100% verified InteractUp data, official assets, and 9 portal routes
- `components.json` — shadcn configuration including the `@breeze` registry header (`Authorization: Bearer ${BREEZE_TOKEN}`)

## Run Locally & Deploy

```bash
npm install
npm run dev
```

Build for production (`dist/`):
```bash
npm run build
```

Deploy to **Vercel** or **Netlify**: Push this folder to GitHub and import it—`vercel.json` is pre-configured for SPA multi-page routing across all 11 URLs.
