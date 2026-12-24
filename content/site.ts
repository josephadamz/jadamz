export const CONTACT = {
  email: "jadamzbusiness@gmail.com",
  emailDisplay: "JADAMZBUSINESS@GMAIL.COM",
  mailto: "mailto:jadamzbusiness@gmail.com",
  instagram: "https://www.instagram.com/jadamz.pdf/",
  linkedin: "https://www.linkedin.com/in/joseph-adams-8903b01a7/",
} as const;

export const LINKS = {
  butterflyYoutube: "https://www.youtube.com/watch?v=eV5yJD0CCBo",
  thinningInstagram: "https://www.instagram.com/p/CjnmthvDU8I/",
  numerologyInstagram: "https://www.instagram.com/p/CfKQYoMlVya/",
  lbjInstagram: "https://www.instagram.com/p/DPeX5EBkhMZ/",
} as const;

export const COPY = {
  heroLine1: "I'M A DIVERSE CREATIVE WHO",
  heroLine2: "EMBRACES VERSATILITY.",
  heroSub: "I do all kinds of things",
  specialize: "I ALSO SPECIALIZE IN...",
  trusted: "TRUSTED BY INDUSTRY LEADERS",
  trustedSub: "sports, entertainment, and lifestyle.",
  available: "I'M ALWAYS AVAILABLE.",
  contactSub: "feel free to contact me",
  contactMe: "CONTACT ME",
  sideLabel: "JOSEPH ADAMS PORTFOLIO 2026",
  caseSideLabel: "JOSEPH ADAMS CASE STUDY",
  about:
    "I’m a Graphic Designer who turns complex ideas into scroll-stopping visuals for paid social, organic, and email campaigns. Having built design templates and asset libraries from scratch, I know how to keep a brand’s visual story sharp and consistent. I’m comfortable taking a project and running with it solo, moving fast, and using the latest tools to speed up production without sacrificing quality.",
  caseIntro:
    "A new customer email series designed to help paid social and search users use their balance, complete onboarding, and start their first psychic reading.",
  lebronRepost: "Lebron reposted my graphic 🙏",
  lebronLiked: "& Liked it 👀",
  lebronCaption: "Lebron reposted my graphic 🙏 & Liked it 👀",
} as const;

export const SPECIALTIES = [
  "BRANDING",
  "PRINT",
  "INFOGRAPHICS",
  "UX",
  "WEB ASSETS",
  "ICONOGRAPHY",
] as const;

export const APPLICATIONS = [
  "After Effects",
  "CapCut",
  "Cinema 4D",
  "Midjourney",
  "Illustrator",
  "InDesign",
  "Photoshop",
  "Premiere Pro",
  "Procreate",
  "Figma",
  "Grok",
  "AI Agents",
  "ChatGPT",
  "Claude",
] as const;

export const TOOL_FILTERS = {
  ALL: [...APPLICATIONS],
  MOTION: ["After Effects", "Cinema 4D", "Premiere Pro", "CapCut"],
  DESIGN: ["Photoshop", "Illustrator", "InDesign", "Figma", "Procreate"],
  AI: ["Midjourney", "Grok", "AI Agents", "ChatGPT", "Claude"],
} as const;

export const EXPERIENCE = [
  {
    company: "Legion Hoops, 2023-Present",
    companyName: "Legion Hoops",
    dates: "2023 — PRESENT",
    role: "Creative Lead",
    bullets: [
      "Design and generate digital assets, interface graphics, and layout structures to meet strict project requirements and customer specifications.",
      "Manage the layout and production of digital assets from concept to final product, ensuring completion within project budgetary constraints.",
      "Work closely with internal team members and subject matter experts to establish and confirm project requirements and design standards.",
      "Organize, develop, and maintain internal graphic library standards to ensure efficient design practices and consistency across all owned channels.",
    ],
  },
  {
    company: "Outlook Amusements, 2021-Present",
    companyName: "Outlook Amusements",
    dates: "2021 — PRESENT",
    role: "Digital Graphic Designer",
    bullets: [
      "Design user-focused digital graphics, diagrams, and media layouts for a massive, highly engaged online audience.",
      "Develop design standards and graphic templates to ensure the team can work quickly without losing quality.",
      "Translate complex data, schedules, charts, and wireframes into clean, easy-to-read visual layouts and interface graphics.",
      "Utilize advanced design programs, including Adobe Illustrator, to quickly conceptualize ideas and generate accurate visual imagery.",
    ],
  },
] as const;

export const EDUCATION = {
  school: "The University of the Incarnate Word, 2017-2021",
  schoolName: "The University of the Incarnate Word",
  dates: "2017 — 2021",
  bullets: [
    "Learned technical skills using Adobe Illustrator and other Adobe design programs.",
    "Built a foundation in design fundamentals and motion design.",
    "Developed basic user interaction (UI) skills for digital layouts.",
  ],
} as const;

export type LoopName =
  | "home-tile-motion-butterfly"
  | "home-tile-social-basketball"
  | "home-tile-advertising-20pct-off"
  | "motion-meaning-of-a-butterfly-01-grid"
  | "motion-meaning-of-a-butterfly-02-phone"
  | "motion-psychic-education-01"
  | "motion-psychic-education-02"
  | "motion-psychic-education-03"
  | "motion-psychic-education-04"
  | "motion-thinning-of-the-veil-01-pendulum"
  | "motion-thinning-of-the-veil-02-pendulum"
  | "motion-what-is-numerology-01"
  | "motion-what-is-numerology-02"
  | "motion-what-is-numerology-03"
  | "advertising-california-psychics-holiday-promo-email"
  | "advertising-buy-a-package-landing-page"
  | "advertising-custom-logo-loading-icons-01"
  | "advertising-custom-logo-loading-icons-02";

export type LightboxClip = {
  name: LoopName;
  label: string;
};

export type MotionProject = {
  id: string;
  index: string;
  title: string;
  tools: string;
  clips: LightboxClip[];
  fullVideo?: { href: string; label: string; kind: "youtube" | "instagram" };
};

export const MOTION_PROJECTS: MotionProject[] = [
  {
    id: "butterfly",
    index: "01.1",
    title: "Meaning of a Butterfly",
    tools: "Cinema 4D + After Effects",
    clips: [
      { name: "motion-meaning-of-a-butterfly-01-grid", label: "Meaning of a Butterfly — butterfly on grid" },
      { name: "motion-meaning-of-a-butterfly-02-phone", label: "Meaning of a Butterfly — butterfly landing on phone" },
    ],
    fullVideo: {
      href: LINKS.butterflyYoutube,
      label: "Watch full video ↗",
      kind: "youtube",
    },
  },
  {
    id: "psychic-education",
    index: "01.2",
    title: "Psychic Education",
    tools: "After Effects",
    clips: [
      { name: "motion-psychic-education-01", label: "Psychic Education — face tile 1" },
      { name: "motion-psychic-education-02", label: "Psychic Education — face tile 2" },
      { name: "motion-psychic-education-03", label: "Psychic Education — face tile 3" },
      { name: "motion-psychic-education-04", label: "Psychic Education — face tile 4" },
    ],
  },
  {
    id: "thinning",
    index: "01.3",
    title: "Thinning of the Veil",
    tools: "Cinema 4D + After Effects",
    clips: [
      { name: "motion-thinning-of-the-veil-01-pendulum", label: "Thinning of the Veil — pendulums" },
      { name: "motion-thinning-of-the-veil-02-pendulum", label: "Thinning of the Veil — pendulums variant" },
    ],
    fullVideo: {
      href: LINKS.thinningInstagram,
      label: "Full Video Here ↗",
      kind: "instagram",
    },
  },
  {
    id: "numerology",
    index: "01.4",
    title: "What is Numerology",
    tools: "After Effects",
    clips: [
      { name: "motion-what-is-numerology-01", label: "What is Numerology — title card" },
      { name: "motion-what-is-numerology-02", label: "What is Numerology — 2s" },
      { name: "motion-what-is-numerology-03", label: "What is Numerology — 5s pattern" },
    ],
    fullVideo: {
      href: LINKS.numerologyInstagram,
      label: "Full Video Here ↗",
      kind: "instagram",
    },
  },
];

export type SocialProject = {
  id: string;
  index: string;
  title: string;
  tool: string;
  embed:
    | { type: "instagram"; src: string; href: string }
    | { type: "x"; href: string };
  slides: { src: string; alt: string; width: number; height: number }[];
  callout?: string;
  calloutNear?: "embed" | "graphics";
};

export const SOCIAL_PROJECTS: SocialProject[] = [
  {
    id: "sideline-sources",
    index: "02.1",
    title: "Sideline Sources",
    tool: "Photoshop",
    embed: {
      type: "instagram",
      src: "https://www.instagram.com/p/DBjkCu6R8OM/embed",
      href: "https://www.instagram.com/p/DBjkCu6R8OM/",
    },
    slides: [1, 2, 3, 4, 5].map((n) => ({
      src: `/__cursor/assets/media/social/social-sideline-sources-0${n}.jpg`,
      alt: `Sideline Sources slide ${n}`,
      width: 1600,
      height: 2000,
    })),
  },
  {
    id: "legion-hoops",
    index: "02.2",
    title: "Legion Hoops",
    tool: "Photoshop",
    embed: {
      type: "x",
      href: "https://twitter.com/LegionHoops/status/1869150834136895765",
    },
    slides: [1, 2, 3, 4, 5].map((n) => ({
      src: `/__cursor/assets/media/social/social-legion-hoops-0${n}.jpg`,
      alt: `Legion Hoops slide ${n}`,
      width: 2160,
      height: 2700,
    })),
  },
  {
    id: "our-generation-sports",
    index: "02.3",
    title: "Our Generation Sports",
    tool: "Photoshop",
    embed: {
      type: "instagram",
      src: "https://www.instagram.com/p/DES6VgIyCPw/embed",
      href: "https://www.instagram.com/p/DES6VgIyCPw/",
    },
    slides: [1, 2, 3, 4].map((n) => ({
      src: `/__cursor/assets/media/social/social-our-generation-sports-0${n}.jpg`,
      alt: `Our Generation Sports slide ${n}`,
      width: 1080,
      height: 1350,
    })),
  },
  {
    id: "lbj-history",
    index: "02.4",
    title: "LBJ History",
    tool: "Photoshop",
    embed: {
      type: "instagram",
      src: "https://www.instagram.com/p/DPeX5EBkhMZ/embed",
      href: "https://www.instagram.com/p/DPeX5EBkhMZ/",
    },
    slides: [
      {
        src: "/__cursor/assets/media/social/social-lbj-history-01.jpg",
        alt: "LBJ History graphic",
        width: 1290,
        height: 2005,
      },
    ],
    callout: COPY.lebronRepost,
    calloutNear: "graphics",
  },
  {
    id: "dunk",
    index: "02.5",
    title: "Dunk",
    tool: "Photoshop",
    embed: {
      type: "instagram",
      src: "https://www.instagram.com/p/DTal1kdFHPY/embed",
      href: "https://www.instagram.com/p/DTal1kdFHPY/",
    },
    slides: [1, 2, 3, 4, 5].map((n) => ({
      src: `/__cursor/assets/media/social/social-dunk-0${n}.jpg`,
      alt: `Dunk slide ${n}`,
      width: 2160,
      height: 2700,
    })),
    callout: COPY.lebronLiked,
    calloutNear: "embed",
  },
];

export const ADVERTISING_PROJECTS = [
  {
    id: "holiday-email",
    index: "03.1",
    title: "California Psychics - Holiday Promo Email",
    tools: "Figma + After Effects",
    clips: [
      {
        name: "advertising-california-psychics-holiday-promo-email" as LoopName,
        label: "California Psychics Holiday Promo Email",
      },
    ],
  },
  {
    id: "buy-package",
    index: "03.2",
    title: "Buy a Package Landing Page",
    tools: "Figma + Adobe Illustrator",
    clips: [
      {
        name: "advertising-buy-a-package-landing-page" as LoopName,
        label: "Buy a Package Landing Page",
      },
    ],
  },
  {
    id: "loading-icons",
    index: "03.3",
    title: "Custom Logo Loading Icons",
    tools: "After Effects",
    clips: [
      {
        name: "advertising-custom-logo-loading-icons-01" as LoopName,
        label: "Custom Logo Loading Icons — 3 petals",
      },
      {
        name: "advertising-custom-logo-loading-icons-02" as LoopName,
        label: "Custom Logo Loading Icons — 1 petal",
      },
    ],
  },
] as const;

export const CASE_STUDY = {
  title: "Turning Paid Media Deposits Into First Readings",
  titleLines: ["Turning Paid Media", "Deposits Into First Readings"] as const,
  tags: ["Lifecycle Email", "Paid Media", "New Customer Activation"] as const,
  challenge: {
    label: "Challenge",
    value: "Users deposited funds after clicking a paid ad, but dropped off before booking their first reading.",
  },
  audience: {
    label: "Audience",
    value: "New customers acquired through paid social and search.",
    subtitle: "Paid social & search new customers",
  },
  problem: [
    { label: "Paid Media Ad", icon: "/__cursor/assets/media/casestudy/casestudy-problem-icon-paid-media-ad-megaphone.png" },
    { label: "Deposit Made", icon: "/__cursor/assets/media/casestudy/casestudy-problem-icon-deposit-wallet.png" },
    { label: "No Reading Booked", icon: "/__cursor/assets/media/casestudy/casestudy-problem-icon-no-reading-question.png", dropOff: true },
  ],
  strategy: [
    {
      step: "01",
      label: "Remind",
      detail: "Surface unused balance",
      icon: "/__cursor/assets/media/casestudy/casestudy-strategy-icon-remind-bell.png",
    },
    {
      step: "02",
      label: "Educate",
      detail: "Prep for a first reading",
      icon: "/__cursor/assets/media/casestudy/casestudy-strategy-icon-educate-book.png",
    },
    {
      step: "03",
      label: "Guide",
      detail: "Finish app setup & book",
      icon: "/__cursor/assets/media/casestudy/casestudy-strategy-icon-guide-signpost.png",
    },
  ],
  emails: [
    {
      step: "01",
      label: "Email 01",
      name: "Balance Reminder",
      badge: "Email 01 — Balance Reminder",
      // Archived filenames are swapped relative to the artwork: this file is the balance reminder.
      src: "/__cursor/assets/media/casestudy/casestudy-email-3-finish-setup.jpg",
      width: 1000,
      height: 7704,
    },
    {
      step: "02",
      label: "Email 02",
      name: "First Reading Prep",
      badge: "Email 02 — First Reading Prep",
      src: "/__cursor/assets/media/casestudy/casestudy-email-2-first-reading-prep.jpg",
      width: 1000,
      height: 7216,
    },
    {
      step: "03",
      label: "Email 03",
      name: "Finish Setup",
      badge: "Email 03 — Finish Setup",
      // Archived filenames are swapped relative to the artwork: this file is the finish-setup email.
      src: "/__cursor/assets/media/casestudy/casestudy-email-1-balance-reminder.jpg",
      width: 1000,
      height: 6766,
    },
  ],
} as const;

export const V2_REEL = [
  {
    label: "01 · MOTION — Meaning of a Butterfly",
    href: "/work/motion",
    kind: "loop" as const,
    name: "motion-meaning-of-a-butterfly-01-grid" as LoopName,
  },
  {
    label: "02 · SOCIAL — Legion Hoops",
    href: "/work/social",
    kind: "image" as const,
    src: "/__cursor/assets/media/social/social-legion-hoops-01.jpg",
    alt: "Legion Hoops social graphic",
  },
  {
    label: "01 · MOTION — Psychic Education",
    href: "/work/motion",
    kind: "loop" as const,
    name: "motion-psychic-education-03" as LoopName,
  },
  {
    label: "03 · ADVERTISING — Holiday Promo Email",
    href: "/work/advertising",
    kind: "loop" as const,
    name: "advertising-california-psychics-holiday-promo-email" as LoopName,
  },
  {
    label: "02 · SOCIAL — Sideline Sources",
    href: "/work/social",
    kind: "image" as const,
    src: "/__cursor/assets/media/social/social-sideline-sources-01.jpg",
    alt: "Sideline Sources social graphic",
  },
  {
    label: "01 · MOTION — Thinning of the Veil",
    href: "/work/motion",
    kind: "loop" as const,
    name: "motion-thinning-of-the-veil-01-pendulum" as LoopName,
  },
  {
    label: "03 · ADVERTISING — Custom Logo Loading Icons",
    href: "/work/advertising",
    kind: "loop" as const,
    name: "advertising-custom-logo-loading-icons-02" as LoopName,
  },
  {
    label: "02 · SOCIAL — Dunk",
    href: "/work/social",
    kind: "image" as const,
    src: "/__cursor/assets/media/social/social-dunk-01.jpg",
    alt: "Dunk social graphic",
  },
  {
    label: "01 · MOTION — What is Numerology",
    href: "/work/motion",
    kind: "loop" as const,
    name: "motion-what-is-numerology-03" as LoopName,
  },
] as const;

export const V2_WORK_INDEX = [
  {
    num: "01",
    slug: "motion",
    title: "Motion",
    meta: "Cinema 4D + After Effects",
    href: "/work/motion",
    preview: { kind: "loop" as const, name: "motion-meaning-of-a-butterfly-02-phone" as LoopName },
  },
  {
    num: "02",
    slug: "social",
    title: "Social",
    meta: "Photoshop",
    href: "/work/social",
    preview: { kind: "loop" as const, name: "home-tile-social-basketball" as LoopName },
  },
  {
    num: "03",
    slug: "advertising",
    title: "Advertising",
    meta: "Figma + After Effects",
    href: "/work/advertising",
    preview: { kind: "loop" as const, name: "home-tile-advertising-20pct-off" as LoopName },
  },
  {
    num: "04",
    slug: "california-psychics",
    title: "Case Study — California Psychics",
    meta: "Lifecycle Email",
    href: "/work/california-psychics",
    preview: { kind: "image" as const, src: "/__cursor/assets/media/casestudy/casestudy-hero-email-mockups.png", alt: "California Psychics email mockups" },
  },
] as const;

export const TRUSTED_LOGOS = [
  { src: "/logos/trusted/fanatics.png", alt: "Fanatics" },
  { src: "/logos/trusted/prizepicks.png", alt: "PrizePicks" },
  { src: "/logos/trusted/adidas.png", alt: "adidas" },
  { src: "/logos/trusted/shoe-palace.png", alt: "Shoe Palace" },
  { src: "/logos/trusted/cerave.png", alt: "CeraVe" },
  { src: "/logos/trusted/nba.png", alt: "NBA" },
  { src: "/logos/trusted/nfl.png", alt: "NFL" },
  { src: "/logos/trusted/g-mark.png", alt: "Client logo" },
  { src: "/logos/trusted/la.png", alt: "LA" },
  { src: "/logos/trusted/twitch.png", alt: "Twitch" },
  { src: "/logos/trusted/champion.png", alt: "Champion" },
  { src: "/logos/trusted/bowtie-mark.png", alt: "Client logo" },
  { src: "/logos/trusted/raising-canes.png", alt: "Raising Cane's" },
  { src: "/logos/trusted/circle-mark.png", alt: "Client logo" },
  { src: "/logos/trusted/a24.png", alt: "A24" },
  { src: "/logos/trusted/x-mark.png", alt: "Client logo" },
  { src: "/logos/trusted/unrivaled.png", alt: "Unrivaled" },
  { src: "/logos/trusted/sony-pictures.png", alt: "Sony Pictures" },
  { src: "/logos/trusted/all-the-smoke.png", alt: "All The Smoke" },
  { src: "/logos/trusted/gila-river.png", alt: "Gila River Hotels & Casinos" },
] as const;

export const META = {
  home: {
    title: "Joseph Adams — Graphic & Motion Designer (ADAMZ)",
    description:
      "Portfolio of Joseph Adams: motion design, sports social graphics, advertising and lifecycle email.",
  },
  motion: {
    title: "Motion Design — Joseph Adams",
    description: "Motion design work by Joseph Adams in Cinema 4D and After Effects.",
  },
  social: {
    title: "Social — Joseph Adams",
    description: "Sports and social graphics by Joseph Adams, designed in Photoshop.",
  },
  advertising: {
    title: "Advertising — Joseph Adams",
    description: "Advertising, promotional email and landing page design by Joseph Adams.",
  },
  casestudy: {
    title: "Case Study: Turning Paid Media Deposits Into First Readings — Joseph Adams",
    description:
      "A new customer email series designed to help paid social and search users use their balance, complete onboarding, and start their first psychic reading.",
  },
  resume: {
    title: "Resume — Joseph Adams",
    description: "Resume of Joseph Adams, graphic and motion designer.",
  },
  contact: {
    title: "Contact — Joseph Adams",
    description: "Contact Joseph Adams, graphic and motion designer.",
  },
} as const;

export function loopPoster(name: LoopName) {
  return `/__cursor/assets/media/posters/${name}.webp`;
}

export function loopSources(name: LoopName) {
  return {
    webm: `/__cursor/assets/media/${name}.webm`,
    mp4: `/__cursor/assets/media/${name}.mp4`,
    poster: loopPoster(name),
  };
}
