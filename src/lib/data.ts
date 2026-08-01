/** Canonical origin. Update if your Vercel URL differs. */
export const SITE_URL = "https://aditya-prakash.vercel.app";

export const PROFILE = {
  name: "Aditya Prakash",
  firstName: "Aditya",
  role: "AI Systems Engineer",
  status: "Building 3D digital twins @ Yanah AI",
  taglines: [
    "build AI-ready 3D worlds.",
    "turn point clouds into digital twins.",
    "ship self-correcting AI agents.",
    "make machines reason in 3D space.",
    "architect it, ship it, make it fast.",
  ],
  bio: "AI Systems Engineer building 3D spatial platforms and agentic automation. Currently at Yanah AI (Gaussian Splats + Three.js digital twins). IEEE MIGARS 2026 author. B.Tech ECE, IIIT Allahabad.",
  about: {
    lead: "I build systems where AI can localize, query, and reason over real 3D space.",
    p2: "At Yanah AI I fuse Gaussian Splat scans with GLB geometry into indoor digital twins, with automated registration and room-aware metadata.",
    p3: "Before that I shipped an agentic Slack analytics bot for KodeKloud, plus full-stack products in fintech and real-time video.",
    credentials: [
      "B.Tech ECE, IIIT Allahabad (2023-27) · CGPA 8.75",
      "IEEE MIGARS 2026 · Venus SAR paper",
      "CF Specialist 1444 · LC Knight 2018",
      "Flipkart Grid 7.0 Semifinalist",
    ],
  },
  email: "adityaprakash240305@gmail.com",
  location: "Prayagraj, India",
  resume: "/Resume_AdityaPrakash.pdf",
  siteUrl: `${SITE_URL}/`,
  socials: {
    github: "https://github.com/ad8ya089",
    linkedin: "https://www.linkedin.com/in/aditya-prakash-4161411bb",
    codolio: "https://codolio.com/profile/ad8ya089",
  },
};

export type Job = {
  company: string;
  title: string;
  range: string;
  location: string;
  blurb: string;
  points: string[];
};

export const EXPERIENCE: Job[] = [
  {
    company: "Yanah AI",
    title: "AI Systems Engineer Intern",
    range: "Apr 2026 - Present",
    location: "San Diego · Remote",
    blurb: "3D spatial computing for AI-ready indoor digital twins.",
    points: [
      "Three.js + Vite platform combining Gaussian Splats with GLB room geometry",
      "Automated alignment pipeline to place, scale, and orient splat scans per room",
      "Room-aware spatial metadata so AI agents can localize and query the scene",
    ],
  },
  {
    company: "KodeKloud",
    title: "Agentic AI Automation Engineer",
    range: "Mar 2026 - Apr 2026",
    location: "Singapore · Remote",
    blurb: "Slack bot that queries BigQuery in plain English. Zero SQL for users.",
    points: [
      "n8n Slack analytics bot over 10+ BigQuery tables and 3 query domains",
      "Self-correcting Claude Sonnet agent with live SQL tool loop and auto-retries",
      "Schema injection from Drive; results as Chart.js reports or threaded Slack replies",
    ],
  },
];

export type Skill = {
  /** HUD module number, "01".."06" */
  num: string;
  name: string;
  items: string;
};

export const SKILLS: Skill[] = [
  { num: "01", name: "Frontend", items: "React · Next.js · Tailwind · Socket.io" },
  { num: "02", name: "Backend", items: "Node.js · Express · Django · WebRTC" },
  { num: "03", name: "3D & Graphics", items: "Three.js · Gaussian Splatting · Unity" },
  { num: "04", name: "AI & Automation", items: "Claude · Gemini · n8n · TensorFlow" },
  { num: "05", name: "Data & DevOps", items: "PostgreSQL · Redis · Docker · Nginx" },
  { num: "06", name: "Languages", items: "C++ · Python · TypeScript · SQL" },
];

export type Project = {
  id: string;
  title: string;
  meta: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Gradient endpoints used to generate the orbiting card artwork. */
  colorA: string;
  colorB: string;
  /** External link (GitHub / store). Null = no public link. */
  link: string | null;
  linkLabel?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "verdex",
    title: "Verdex",
    meta: "2025 · AI · FinTech",
    tagline: "Loan risk scoring with a fairness layer",
    description:
      "4-stage Gemini pipeline that blends rules with bounded AI adjustments for 0-100 risk scores and Approve / Review / Decline decisions. Fairness checks across 4 demographic factors. Supabase backend with SHA-256 caching and audit logs.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Gemini", "Supabase"],
    colorA: "#7c3aed",
    colorB: "#4cc9f0",
    link: "https://github.com/ad8ya089/Verdex",
    linkLabel: "View on GitHub",
    featured: true,
  },
  {
    id: "connectwave",
    title: "ConnectWave",
    meta: "2025 · Real-time · Systems",
    tagline: "WebRTC video with features Zoom lacks",
    description:
      "4 microservices behind Nginx with Redis pub/sub, JWT auth, and Docker CI/CD. Extra features: TensorFlow.js background blur, live transcription with Claude summaries, and Ambient Mode via Web Audio + motion detection.",
    tags: ["React", "Node.js", "WebRTC", "Socket.io", "Redis", "Docker"],
    colorA: "#4cc9f0",
    colorB: "#22d3ee",
    link: "https://github.com/ad8ya089/ConnectWave",
    linkLabel: "View on GitHub",
    featured: true,
  },
  {
    id: "venus-sar",
    title: "Venus SAR Characterization",
    meta: "2026 · Research · IEEE",
    tagline: "Mapping Niobe Planitia from Magellan radar",
    description:
      "NDI analysis of NASA Magellan SAR backscatter to characterize Venusian geology at Niobe Planitia, with GTDR slope correction. Accepted at IEEE MIGARS 2026.",
    tags: ["Remote Sensing", "NDI", "SAR", "NASA Magellan"],
    colorA: "#d97757",
    colorB: "#fbbf24",
    link: "https://drive.google.com/file/d/1RPK6gry6Mx08hTLi-ehFjV4n3RKxK0s2/view",
    linkLabel: "Read the paper",
  },
  {
    id: "slack-bot",
    title: "Slack Analytics Bot",
    meta: "2026 · Agentic AI · KodeKloud",
    tagline: "Natural-language BigQuery from Slack",
    description:
      "n8n agent that writes and fixes SQL against live BigQuery, keeps multi-turn memory in Sheets, and returns Chart.js reports or threaded Slack replies. Built for a live B2B SaaS client.",
    tags: ["n8n", "Claude", "BigQuery", "Slack"],
    colorA: "#34a853",
    colorB: "#4cc9f0",
    link: "https://github.com/ad8ya089/slack-bot",
    linkLabel: "View on GitHub",
  },
];

export const ARCHIVE_URL = "https://github.com/ad8ya089";
