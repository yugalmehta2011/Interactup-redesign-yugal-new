export const OFFICIAL_LINKS = {
  website: "https://www.interactup.in/",
  immersion: "https://interactup.in/immersion.html",
  whatsapp: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t",
  whatsappDirect: "https://wa.me/918383848516",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup/",
  assetsBase: "https://www.interactup.in/assets/",
};

export interface AudienceTrack {
  id: "students" | "professionals" | "founders" | "colleges";
  label: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaRoute: string;
  highlights: string[];
  metric: string;
}

export const AUDIENCE_TRACKS: AudienceTrack[] = [
  {
    id: "students",
    label: "Students",
    headline: "Speak on real stages. Lead national rooms.",
    description:
      "Join 6,000+ students across 45+ premier campuses in 100% free public speaking showcases, soft-skill streaks, and peer learning circles.",
    ctaLabel: "Try Speaking Lab",
    ctaRoute: "/speaking-lab",
    highlights: ["100% free student membership", "120+ live speaking & debate showcases", "7-tier Streak Arena certificates"],
    metric: "6,000+ Members",
  },
  {
    id: "professionals",
    label: "Professionals",
    headline: "Sharpen executive presence and network globally.",
    description:
      "Practice structured persuasion, join weekly Mind Nutrients peer rooms, and build an authoritative LinkedIn presence with lifetime guidance.",
    ctaLabel: "Explore Mind Nutrients",
    ctaRoute: "/mind-nutrients",
    highlights: ["6–7 member invite-only weekly rooms", "₹2,500 lifetime LinkedIn Branding", "Pan-India & global peer network"],
    metric: "13 Circles",
  },
  {
    id: "founders",
    label: "Founders",
    headline: "Stress-test MVPs with honest early builders.",
    description:
      "Skip vanity pitch decks. Run structured MVP teardowns, recruit student chapter operators, and validate GTM narratives inside Startup Launchpad.",
    ctaLabel: "Open Startup Launchpad",
    ctaRoute: "/startup-launchpad",
    highlights: ["0% equity community teardowns", "Direct access to 45+ campus networks", "Executive storytelling & LinkedIn growth"],
    metric: "45+ Campuses",
  },
  {
    id: "colleges",
    label: "Colleges",
    headline: "Bring New Delhi experiential immersion to your cohort.",
    description:
      "Partner on customizable 2 to 7 day University Immersion cohorts at ₹3,000/student/day or launch an official InteractUp campus chapter.",
    ctaLabel: "Open Budget Estimator",
    ctaRoute: "/immersion",
    highlights: ["₹3,000 / student / day (20+ students)", "10 applied mind games & 8 Delhi landmarks", "7 institutional campus chapter benefits"],
    metric: "₹3,000 / day",
  },
];

export const GALLERY_POSTERS = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  title: `InteractUp Official Showcase #${String(i + 1).padStart(2, "0")}`,
  category: i % 3 === 0 ? "Speaking" : i % 3 === 1 ? "Leadership" : "Campus",
  image: `https://www.interactup.in/assets/gallery/${i + 1}.png`,
}));

export const COMMITTEE_MEMBERS = [
  { name: "Megha", role: "President", tier: "Executive", image: "https://www.interactup.in/assets/images/committee/megha.png" },
  { name: "Nayna", role: "General Secretary", tier: "Executive", image: "https://www.interactup.in/assets/images/committee/nayna.png" },
  { name: "Farahan", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/farahan.png" },
  { name: "Nishita", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/nishita.png" },
  { name: "Indhuja", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/indhuja.png" },
  { name: "Deven", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/deven.png" },
  { name: "Sai", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/sai.png" },
  { name: "Ananya", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/ananya.png" },
  { name: "Somyaditya", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/somyaditya.png" },
  { name: "Vedika", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/vedika.png" },
  { name: "Nikhil", role: "National Core Lead", tier: "Core", image: "https://www.interactup.in/assets/images/committee/nikhil.png" },
  { name: "Ankur", role: "National Core Lead", tier: "Operations", image: "" },
  { name: "Tauheed", role: "National Core Lead", tier: "Operations", image: "" },
  { name: "Dhruv", role: "National Core Lead", tier: "Operations", image: "" },
];

export const ANNOUNCEMENTS = [
  {
    id: "5k",
    numeral: "5K",
    date: "May 2026",
    tag: "Milestone",
    title: "5,000+ Builders & Growing to 6,000+ Pan-India",
    summary:
      "InteractUp crossed 5,000 active community builders and expanded past 45 premier campuses while keeping core student membership 100% free.",
  },
  {
    id: "blr",
    numeral: "BLR",
    date: "May 2026",
    tag: "In-Person Meetup",
    title: "Bengaluru Builders & Communicators Meetup",
    summary:
      "An afternoon of live founders' teardowns, impromptu speaking rounds, and cross-campus networking hosted in Bengaluru.",
  },
  {
    id: "fluency",
    numeral: "04",
    date: "May 2026",
    tag: "Fluency Cohort",
    title: "Mrs. Shweta Shukla's 4-Person Fluency Micro-Batches",
    summary:
      "Ultra-focused 4-seat English fluency and executive articulation micro-batches led personally by Mrs. Shweta Shukla.",
  },
];

export const MIND_GAMES = [
  "Crisis Room Simulation",
  "Boardroom Negotiation Sprint",
  "Blind Strategy Auction",
  "Policy Debate Arena",
  "Zero-Budget GTM Challenge",
  "Ethical Dilemma Tribunal",
  "Rapid Pitch Reversal",
  "Cross-Campus Case War",
  "Public Speaking Gauntlet",
  "Systems Thinking Relay",
];

export const DELHI_LANDMARKS = [
  "India Gate & Kartavya Path",
  "Connaught Place Innovation Circuit",
  "Qutub Institutional Heritage",
  "National Museum & Cultural Wing",
  "Hauz Khas Creative District",
  "Parliament & Civic Corridor",
  "Delhi University North Campus",
  "CyberHub & NCR Industry Zone",
];

export const PORTAL_ROUTES = [
  { title: "Official WhatsApp Community", tag: "Instant Join", url: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t", desc: "Main pan-India student & builder announcement hub." },
  { title: "Direct Support & Partnerships (WhatsApp)", tag: "Direct", url: "https://wa.me/918383848516", desc: "Institutional immersion & corporate inquiries." },
  { title: "General Community Onboarding", tag: "Google Form", url: "https://forms.gle/HPDf9FKAobU9k91t7", desc: "Register for free student circles & showcases." },
  { title: "Campus Chapter Application", tag: "Colleges", url: "https://forms.gle/HYiU5XBBmQqhFTzx6", desc: "Launch an official InteractUp chapter at your college." },
  { title: "Speaking & Debate Registration", tag: "Stages", url: "https://forms.gle/EJ5njy2RpcLyCZdo7", desc: "Book your slot in upcoming 120+ speaking arenas." },
  { title: "University Immersion Inquiry", tag: "New Delhi", url: "https://forms.gle/LbWEk6DzjZNLBHP2A", desc: "Request a 2–7 day Delhi immersion brochure." },
  { title: "Mind Nutrients Cohort Application", tag: "Invite-Only", url: "https://forms.gle/PW6s6u4vn4RMKpxs8", desc: "Apply for 6–7 member weekly 10-min teaching batches." },
  { title: "Startup Launchpad Intake", tag: "Founders", url: "https://forms.gle/SZy3e6jAoV2F4b1NA", desc: "Submit your MVP for peer feedback & builder rooms." },
  { title: "LinkedIn Personal Branding (₹2,500)", tag: "Lifetime", url: "https://forms.gle/VrsZXdP883nYTSEh6", desc: "Enroll in the lifetime executive LinkedIn track." },
];

export const STREAK_TIERS = [
  { name: "Newcomer", wins: 0, perk: "Community welcome badge & open speaking rooms" },
  { name: "Bronze 2", wins: 1, perk: "First verified win certificate" },
  { name: "Bronze 1", wins: 2, perk: "Priority stage slot in weekly debates" },
  { name: "Silver 2", wins: 4, perk: "Featured in monthly InteractUp newsletter" },
  { name: "Silver 1", wins: 6, perk: "Peer moderator eligibility" },
  { name: "Gold 2", wins: 9, perk: "Direct mentorship & Mind Nutrients fast-track" },
  { name: "Gold 1", wins: 12, perk: "National Core Committee leadership recommendation" },
];

export const SPEAKING_PROMPTS = [
  "Should AI tools be mandatory in university exams?",
  "One skill colleges ignore that matters most in your first job.",
  "Why small 6-person rooms beat 500-person webinars.",
  "Pitch a 0-budget campus initiative in 30 seconds.",
  "Is personal branding overrated or essential for students in 2026?",
];

export const FAQ_ITEMS = [
  { q: "Is InteractUp really 100% free for students?", a: "Yes. Core community membership, WhatsApp circles, weekly speaking showcases, and Streak Arena certificates are completely free for students." },
  { q: "How does University Immersion pricing work?", a: "New Delhi University Immersion cohorts are priced at ₹3,000 per student per day for customizable 2 to 7 day schedules (minimum 20 students)." },
  { q: "What is the pause-on-loss rule in Streak Arena?", a: "If you don't win a round, your tier pauses instead of resetting to zero—rewarding consistent participation and stage courage." },
  { q: "How do colleges start an official InteractUp chapter?", a: "Submit the Campus Chapter Application in the Application Portal or message our partnerships team directly to unlock all 7 chapter benefits." },
];
