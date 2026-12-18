// Ella content & image paths-um inga mattum maathina podhum. Components touch panna venaam.

export const profile = {
  name: "Ankit Kumar Tiwari",
  firstName: "Ankit",
  monogram: "A",
  role: "Product & UI/UX Designer",
  availability: "Open for Product Design & Vibe Coding",
  headline: "Designing & Building Products People Remember",
  subheadline:
    "Product designer & design engineer with 3.5+ years crafting high-converting SaaS workflows, consumer apps, and playful interactive web experiences.",
  years: "3.5+",
  yearsNumber: 3.5,
  location: "India • Remote Worldwide",
  email: "ankitiwari3105@gmail.com",
  phone: "+91 70243 96102",
  phoneRaw: "917024396102",
  linkedin: "https://www.linkedin.com/in/ankit-t-product-designer/",
  portfolioUrl: "https://www.ankitux.co.in/",
  footerNote: "Handcrafted with ♥, Chai & Next.js — Edit images anytime in public/images/",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const tools = [
  "FIGMA",
  "AFTER EFFECTS",
  "PREMIERE PRO",
  "REACT",
  "NEXT.JS",
  "GSAP",
  "CLAUDE CODE",
  "DESIGN SYSTEMS",
];

export type WorkMetric = {
  value: string;
  label: string;
};

export type Work = {
  id: string;
  category: "SaaS & CRM" | "B2C Web" | "Mobile App";
  tags: string[];
  title: string;
  subtitle: string;
  desc: string;
  cta: string;
  status: "live" | "upcoming";
  image?: string; // public/images/... path (edit this anytime to swap image)
  from: string;
  to: string;
  role: string;
  timeline: string;
  deliverables: string[];
  problem: string;
  solution: string;
  metrics: WorkMetric[];
};

export const works: Work[] = [
  {
    id: "vault-internal",
    category: "SaaS & CRM",
    tags: ["Vault", "Internal SaaS", "1-Click Invoicing"],
    title: "Cut operational report & delivery time from days to minutes",
    subtitle: "Vault — Internal Ops & Workflow Automation",
    desc: "Replaced scattered Google Forms and manual Excel spreadsheets with one unified internal web app featuring automated validations, approvals, and 1-click invoicing.",
    cta: "View case study",
    status: "live",
    image: "/images/work-vault.svg",
    from: "#f2a516",
    to: "#e0531f",
    role: "Lead Product Designer",
    timeline: "10 weeks",
    deliverables: ["Ops Research", "Information Architecture", "Design System", "Interactive Prototype"],
    problem:
      "Operations teams juggled multiple Google Forms, disconnected Excel sheets, and manual email follow-ups to verify client compliance files and generate billing invoices—causing frequent human errors and multi-day delays.",
    solution:
      "Designed a single-pane workflow console with inline document verification, automated status guards, role-based approval queues, and a 1-click batch invoice generator tailored to internal ops speed.",
    metrics: [
      { value: "48 hrs", label: "Saved per delivery cycle" },
      { value: "1-Click", label: "Automated invoice generation" },
      { value: "99.4%", label: "Data validation accuracy" },
    ],
  },
  {
    id: "vault-b2c",
    category: "B2C Web",
    tags: ["B2C Portal", "Self-Serve", "Website Redesign"],
    title: "A calm, self-serve customer portal redesign",
    subtitle: "Vault B2C — Client Onboarding & Tracking",
    desc: "Transformed a support-heavy onboarding flow so customers can submit details, upload required documents, and track live approval status without calling support.",
    cta: "View case study",
    status: "live",
    image: "/images/work-b2c.jpg",
    from: "#3f6b3a",
    to: "#a7c957",
    role: "UI/UX & Conversion Designer",
    timeline: "8 weeks",
    deliverables: ["Journey Mapping", "Self-Serve Upload UX", "Responsive UI", "Microcopy"],
    problem:
      "First-time B2C users frequently abandoned onboarding midway because document requirements felt ambiguous and there was zero visibility after submitting forms.",
    solution:
      "Created a guided 4-step progress tracker, contextual file checklists with instant format validation, and a live milestone card showing exact review status at every stage.",
    metrics: [
      { value: "35.6%", label: "Increase in completion updates" },
      { value: "23%", label: "Lift in verified listings added" },
      { value: "22.4%", label: "Growth in session engagement" },
    ],
  },
  {
    id: "detox-app",
    category: "Mobile App",
    tags: ["Detox", "Mobile App", "Digital Habits"],
    title: "Helping people reclaim focus across every device",
    subtitle: "Detox — Screen-Time & Distraction Blocker",
    desc: "Minimal-click app blocking, gentle screen-time insights, and cross-device focus challenges crafted to make putting your phone down feel rewarding rather than punitive.",
    cta: "View case study",
    status: "live",
    image: "/images/work-detox.svg",
    from: "#6d28d9",
    to: "#f4a6c1",
    role: "Product Designer",
    timeline: "6 weeks",
    deliverables: ["Habit Loops", "iOS & Android UI", "Motion Prototypes", "Visual Identity"],
    problem:
      "Most screen-time trackers bury controls behind nested settings and guilt-heavy red charts, causing users to disable limits within the first week.",
    solution:
      "Crafted a 1-tap distraction shield synced across phone and desktop, pairing warm celebratory streak visuals with friction-free scheduled focus sprints.",
    metrics: [
      { value: "41%", label: "Avg. screen-time reduction" },
      { value: "1-Tap", label: "Cross-device focus lock" },
      { value: "12+ days", label: "Median streak retention" },
    ],
  },
  {
    id: "masal-crm",
    category: "SaaS & CRM",
    tags: ["MASAL", "Sales CRM", "B2B SaaS"],
    title: "Centralised sales lead management in one place",
    subtitle: "MASAL — Internal Lead Pipeline & Follow-ups",
    desc: "Replaced fragmented spreadsheets with a crisp Kanban pipeline, instant follow-up reminders, and deal conversion metrics so sales teams stop missing warm leads.",
    cta: "View case study",
    status: "live",
    image: "/images/work-masal.jpg",
    from: "#0b6e99",
    to: "#7bdff2",
    role: "Product Designer & Frontend",
    timeline: "12 weeks",
    deliverables: ["Sales Shadowing", "Kanban Architecture", "Component Library", "QA Handoff"],
    problem:
      "Sales reps tracked inbound inquiries across personal notebooks and multi-tab spreadsheets, leading to duplicate outreach and forgotten follow-up calls.",
    solution:
      "Built a unified lead board with instant status transitions, inline call/email quick actions, automated reminder queues, and real-time conversion analytics.",
    metrics: [
      { value: "6+", label: "Core SaaS workflows shipped" },
      { value: "78.4%", label: "Pipeline visibility & tracking" },
      { value: "0", label: "Manual spreadsheet handoffs" },
    ],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  highlight: string;
  tag: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: "alldoors",
    role: "Product Design Lead",
    period: "Current",
    highlight: "Leading end-to-end product design, design systems, and vibe-coded frontend prototypes across core consumer & partner workflows.",
    tag: "PRODUCT LEAD",
  },
  {
    company: "Sideways Consulting LLP",
    role: "UI/UX Designer",
    period: "Jun 2023 — Feb 2024",
    highlight: "Crafted mobile prototypes for Pidilite, conducted field UX research, and explored interactive AR/VR product workflows.",
    tag: "AGENCY & ENTERPRISE",
  },
  {
    company: "Podeum",
    role: "UI/UX Design Intern",
    period: "Feb 2022 — Jun 2023",
    highlight: "Built reusable Figma component libraries, user flows, and responsive product wireframes for fast-moving startup releases.",
    tag: "FOUNDATION",
  },
];

export const clientBadges = [
  "Pidilite",
  "Tata Neu",
  "SBI Realty",
  "crowdANALYTIX",
  "Thumbstack",
  "alldoors",
];

export const impact = [
  { big: "3.5+ yrs", sub: "designing B2B & B2C products", tag: "EXPERIENCE" },
  { big: "35.6% up", sub: "in property update completion", tag: "B2C PORTAL" },
  { big: "48 hrs saved", sub: "per service delivery cycle", tag: "VAULT OPS" },
  { big: "Full CRM", sub: "built for the internal sales team", tag: "MASAL" },
  { big: "23% up", sub: "in verified listings added", tag: "GROWTH" },
  { big: "22.4% up", sub: "in avg. session duration", tag: "ENGAGEMENT" },
  { big: "6+ products", sub: "shipped end-to-end", tag: "DELIVERY" },
  { big: "13+ builds", sub: "prototyped with vibe coding", tag: "DESIGN ENG" },
];

export type TVChannel = {
  id: string;
  number: string;
  title: string;
  desc: string;
  tag: string;
  scene: "horizon" | "globe" | "tunnel" | "kitsch";
  stack: string[];
  details: string;
};

export const channels: TVChannel[] = [
  {
    id: "scroll-story",
    number: "CH 01",
    title: "Cinematic Scroll Horizon",
    desc: "Layered parallax silhouettes, drifting stars, and smooth easing scenes tuned with GSAP & Canvas.",
    tag: "GSAP + CANVAS",
    scene: "horizon",
    stack: ["GSAP ScrollTrigger", "HTML5 Canvas", "Easing Curves"],
    details:
      "Built as a storytelling experiment exploring atmospheric depth using multi-speed foreground and background layers that respond smoothly to motion without heavy GPU textures.",
  },
  {
    id: "wireframe-globe",
    number: "CH 02",
    title: "Interactive Latitude Globe",
    desc: "3D math-projected rotating sphere with glowing marigold city arcs and responsive pointer drag.",
    tag: "3D PROJECTION",
    scene: "globe",
    stack: ["3D Projection Math", "Pointer Drag", "60fps Canvas"],
    details:
      "A lightweight zero-WebGL interactive dot globe rendered directly on 2D canvas—drag inside the TV screen or interactive lab to spin latitude rings and connecting travel arcs.",
  },
  {
    id: "neon-tunnel",
    number: "CH 03",
    title: "Retro CRT Warp Tunnel",
    desc: "Hypnotic concentric geometry and phosphor scanline glow inspired by late-90s broadcast bumpers.",
    tag: "GENERATIVE FX",
    scene: "tunnel",
    stack: ["Generative Geometry", "CRT Phosphor FX", "Audio Sync"],
    details:
      "Combines perspective-scaled geometric frames with subtle CRT phosphor bloom and volume-reactive pulse speed controlled straight from the TV remote.",
  },
  {
    id: "kitsch-playground",
    number: "CH 04",
    title: "Desi Kitsch Sticker Bounce",
    desc: "Playful physics particles celebrating marigolds, nimbu-mirchi, and cutting chai vibes.",
    tag: "VIBE CODING",
    scene: "kitsch",
    stack: ["Claude Code", "Spring Physics", "Indian Kitsch"],
    details:
      "A joyful sandbox blending cultural motifs—marigold blooms, nimbu-mirchi charms, and warm maroon tones—into tactile interactive web motion.",
  },
];

export type Post = {
  id: string;
  title: string;
  tag: string;
  readTime: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
};

export const posts: Post[] = [
  {
    id: "vibe-coding-designers",
    title: "Why vibe coding with Claude Code changed my Figma handoff",
    tag: "Vibe Coding",
    readTime: "3 min read",
    date: "Design Engineering",
    excerpt: "Stop writing static motion specs—build the living micro-interaction yourself in 20 minutes.",
    paragraphs: [
      "Traditional handoff decks struggle to explain how a card should feel when it springs back on release or how a scroll reveal wipes into view. Static prototypes only tell half the story.",
      "By pairing crisp Figma systems with vibe coding workflows in React, Next.js, and GSAP, designers can ship real interactive proofs of concept in an afternoon—testing real browser typography, responsiveness, and timing curves early.",
      "Developers get clean, inspectable motion parameters and semantic states instead of vague adjectives like 'make it snappier', while product teams review real URLs on actual phones.",
    ],
  },
  {
    id: "killing-excel-internal-saas",
    title: "Designing internal SaaS tools to kill messy spreadsheets",
    tag: "SaaS UX",
    readTime: "4 min read",
    date: "Case Notes",
    excerpt: "Internal users deserve fast keyboard-first ergonomics, not bloated enterprise tables.",
    paragraphs: [
      "Teams cling to Excel because spreadsheets feel fast, dense, and forgiving—not because they love broken formulas. Any internal tool replacing Excel has to beat spreadsheet speed.",
      "On Vault and MASAL, our biggest wins came from stripping modal friction: inline status pills, single-click approvals, pre-filled validation defaults, and visible batch progress.",
      "When an ops specialist saves 30 seconds per record across 200 daily entries, good UX literally gives them back entire afternoons.",
    ],
  },
  {
    id: "indian-kitsch-web-design",
    title: "Bringing Indian kitsch & nimbu-mirchi joy to modern web UI",
    tag: "Visual Craft",
    readTime: "3 min read",
    date: "Art Direction",
    excerpt: "Warm maroon, marigold gold, and local nostalgia beat sterile SaaS gradients every time.",
    paragraphs: [
      "Too many portfolios converge on the same dark-gray bento boxes and cold glassmorphism. Personality is an unfair advantage when someone scrolls 30 portfolios in one sitting.",
      "Borrowing cues from Indian street typography, matchbox art, marigold torans, and hanging nimbu-mirchi charms creates instant warmth while still keeping layout hierarchy crisp and readable.",
      "The secret is restraint: pair bold editorial colors (#4d050c maroon, #fbf1e0 cream, #f2a516 marigold) with generous breathing room, crisp borders, and disciplined typography.",
    ],
  },
  {
    id: "self-serve-b2c-trust",
    title: "How transparent step trackers slash B2C support calls",
    tag: "Conversion",
    readTime: "3 min read",
    date: "Product Thinking",
    excerpt: "Most support tickets happen because users don't know what happens after they click Submit.",
    paragraphs: [
      "During our B2C portal redesign, half the support calls weren't technical bugs—users simply couldn't tell if their uploaded PDF was received or stuck in review.",
      "Adding a 4-step milestone tracker, instant file verification badges, and plain-English confirmation cards turned anxiety into confidence and lifted completion updates by 35.6%.",
    ],
  },
  {
    id: "calm-habit-ux-detox",
    title: "Designing a focus app without guilt-tripping the user",
    tag: "Mobile UX",
    readTime: "4 min read",
    date: "Detox Notes",
    excerpt: "Red warning banners make users quit; gentle momentum keeps streaks alive.",
    paragraphs: [
      "When designing Detox, we noticed punitive screen-time apps trigger avoidance—people just snooze the warning or uninstall the app after three days.",
      "Focusing on positive streak milestones, one-tap cross-device shields, and calm lavender-cream visual contrast reframed digital discipline into something users looked forward to.",
    ],
  },
  {
    id: "gsap-reduced-motion",
    title: "Playful GSAP motion that still respects reduced-motion users",
    tag: "Motion Craft",
    readTime: "3 min read",
    date: "Frontend",
    excerpt: "Delightful bounce and parallax should never break usability or leave elements stuck invisible.",
    paragraphs: [
      "Scroll animations can make a site feel alive, but careless from-opacity-zero tweens risk hiding content if reduced motion is enabled or triggers misfire.",
      "Wrapping timelines in gsap.matchMedia() for (prefers-reduced-motion: no-preference) and offering explicit Pause/Play buttons on continuous marquees keeps motion expressive and accessible.",
    ],
  },
];

// Hero stickers: public/images/ paths — swap any file here anytime!
export const stickers = [
  {
    id: "marigold",
    label: "Marigold flower sticker",
    emoji: "🌻",
    image: "/images/sticker-marigold.jpg",
    pos: "left-[3%] top-[21%] sm:left-[6%] md:top-[22%]",
    size: "size-14 sm:size-18 md:size-24",
    rot: "-12deg",
    bg: "bg-marigold",
    delay: "0s",
  },
  {
    id: "elephant",
    label: "Decorated Indian elephant sticker",
    emoji: "🐘",
    image: "/images/sticker-elephant.jpg",
    pos: "right-[3%] top-[20%] sm:right-[6%] md:top-[20%]",
    size: "size-16 sm:size-20 md:size-28",
    rot: "10deg",
    bg: "bg-blush",
    delay: "-2s",
  },
  {
    id: "nimbu-mirchi",
    label: "Nimbu Mirchi lemon and green chilli sticker",
    emoji: "🍋",
    image: "/images/sticker-nimbu-mirchi.jpg",
    pos: "left-[5%] bottom-[14%] sm:left-[10%] md:bottom-[18%]",
    size: "size-14 sm:size-18 md:size-24",
    rot: "8deg",
    bg: "bg-[#f6e27a]",
    delay: "-4s",
  },
  {
    id: "chai",
    label: "Cutting chai sticker",
    emoji: "☕",
    image: "/images/sticker-chai.jpg",
    pos: "right-[5%] bottom-[14%] sm:right-[10%] md:bottom-[18%]",
    size: "size-14 sm:size-18 md:size-22",
    rot: "-8deg",
    bg: "bg-paper",
    delay: "-1s",
  },
];

// Footer cards images (stored in public/images/ — easily replaceable!)
export const contactImages = {
  mail: "/images/contact-mail.svg",
  whatsapp: "/images/contact-whatsapp.svg",
  resume: "/images/contact-resume.svg",
};

export const resumeData = {
  summary:
    "Product & UI/UX Designer with 3.5+ years of experience designing end-to-end B2B SaaS platforms, B2C consumer apps, design systems, and interactive frontend prototypes.",
  education: {
    degree: "B.E. / Engineering Graduate",
    school: "Army Institute of Technology (AIT)",
  },
  certifications: [
    "Don Norman's Design Principles & Human-Centered Design",
    "Interactive Web & Motion Prototyping (Figma, After Effects, GSAP)",
  ],
  skills: [
    "Product Strategy & UX Research",
    "B2B SaaS & CRM Architecture",
    "Design Systems & Component Libraries",
    "Figma, After Effects & Premiere Pro",
    "Vibe Coding (React, Next.js, Tailwind, GSAP, Claude Code)",
    "AR/VR Concept Prototyping",
  ],
};
