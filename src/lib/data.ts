/** Canonical origin. Update this to your real domain after deploying. */
export const SITE_URL = "https://aditya-prakash.vercel.app";

export const PROFILE = {
  name: "Aditya Prakash",
  firstName: "Aditya",
  role: "AI Systems Engineer",
  status: "AI systems engineer · building 3D digital twins @ Yanah AI",
  taglines: [
    "build AI-ready 3D worlds.",
    "turn point clouds into digital twins.",
    "ship self-correcting AI agents.",
    "make machines reason in 3D space.",
    "architect it, ship it, make it fast.",
  ],
  bio: "I build AI systems that perceive and reason about 3D space — from Gaussian-splat digital twins to agentic automation pipelines. Currently an AI Systems Engineer at Yanah AI, fusing Three.js, Gaussian Splatting, and LLM agents into spatial computing platforms, with a remote-sensing research paper accepted at IEEE MIGARS 2026.",
  about: {
    lead: "I work at the intersection of AI, 3D graphics, and systems engineering — building spatial computing platforms where machines can localize, query, and reason over real-world environments.",
    p2: "At Yanah AI I build a Three.js + Vite platform that fuses Gaussian Splat scans with GLB geometry into AI-ready indoor digital twins, backed by automated alignment pipelines and room-aware spatial metadata.",
    p3: "I like taking systems from raw data to something real and fast — an agentic BigQuery bot, a fairness-aware loan-risk engine, or a WebRTC platform that beats the incumbents on features.",
    credentials: [
      "B.Tech ECE — IIIT Allahabad (2023–27) · CGPA 8.75",
      "IEEE MIGARS 2026 — accepted paper (Venus SAR)",
      "Codeforces Specialist (1444) · LeetCode Knight (2018)",
      "Flipkart Grid 7.0 Semifinalist · 1500+ problems solved",
    ],
  },
  email: "adityaprakash240305@gmail.com",
  location: "Prayagraj, India",
  resume: "/Resume_AdityaPrakash.pdf",
  siteUrl: `${SITE_URL}/`,
  socials: {
    github: "https://github.com/ad8ya089",
    linkedin: "https://www.linkedin.com/in/aditya-prakash",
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
    range: "Apr 2026 — Present",
    location: "San Diego, CA · Remote",
    blurb:
      "Building a 3D spatial computing platform that turns Gaussian-splat scans into AI-ready indoor digital twins.",
    points: [
      "Built a modular Three.js + Vite 3D spatial computing platform integrating Gaussian Splats with GLB scene geometry for AI-ready indoor digital twins",
      "Developed an automated alignment & registration pipeline that positions, scales, and orients splat scans within their rooms using geometric heuristics",
      "Built interactive tools for refinement, evaluation, and validation of registered scans",
      "Engineered room-aware spatial metadata, registration workflows, and debugging utilities so AI systems can reliably localize, query, and reason over structured 3D environments",
    ],
  },
  {
    company: "KodeKloud",
    title: "Agentic AI Automation Engineer",
    range: "Mar 2026 — Apr 2026",
    location: "Singapore · Remote",
    blurb:
      "Shipped an end-to-end Slack analytics bot that lets anyone query BigQuery in plain English — zero SQL.",
    points: [
      "Built an end-to-end Slack analytics bot in n8n enabling natural-language querying of Google BigQuery across 10+ tables and 5 analytics domains",
      "Architected a self-correcting AI agent (Claude Sonnet) with a live BigQuery tool loop — writes SQL, validates results, and auto-retries up to 3×",
      "Added multi-turn memory via Google Sheets with follow-up intent classification",
      "Streamlined live schema injection from Google Drive, routing results through an LLM judge to a Chart.js HTML report or a threaded Slack reply",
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
  { num: "03", name: "3D & Graphics", items: "Three.js · Gaussian Splatting · Unity · C#" },
  { num: "04", name: "AI & ML", items: "TensorFlow · OpenCV · NumPy · Pandas" },
  { num: "05", name: "Data & DevOps", items: "PostgreSQL · Redis · Docker · Nginx · GH Actions" },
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
    tagline: "Explainable loan-risk scoring with a fairness layer",
    description:
      "A 4-stage AI pipeline on Google Gemini that fuses rule-based logic with bounded AI adjustments (±15 pts) to produce 0–100 risk scores and 3-tier decisions in real time. A fairness layer scores applications across 4 demographic factors to flag discriminatory patterns, backed by a Supabase/PostgreSQL API with SHA-256 caching and full audit logging.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Gemini AI", "Supabase"],
    colorA: "#7c3aed",
    colorB: "#4cc9f0",
    link: null,
    linkLabel: "View on GitHub",
    featured: true,
  },
  {
    id: "connectwave",
    title: "ConnectWave",
    meta: "2025 · Real-time · Systems",
    tagline: "A WebRTC platform that out-features Zoom & Meet",
    description:
      "A 4-microservice video-conferencing app behind an Nginx load balancer with Redis pub/sub state sync, JWT + bcrypt auth, and async PostgreSQL writes. Adds features the incumbents lack: TensorFlow.js background blur (~65% smaller bundle), Web Speech transcription with Claude Sonnet summarization, and an Ambient Mode via Web Audio + canvas motion detection.",
    tags: ["React", "Node.js", "WebRTC", "Socket.io", "Redis", "Docker"],
    colorA: "#4cc9f0",
    colorB: "#22d3ee",
    link: null,
    linkLabel: "View on GitHub",
    featured: true,
  },
  {
    id: "venus-sar",
    title: "Venus SAR Surface Characterization",
    meta: "2026 · Research · IEEE",
    tagline: "Mapping Venus's geology from Magellan radar",
    description:
      "Characterized the surface morphology of Niobe Planitia on Venus using a Normalized Difference Index (NDI) applied to NASA Magellan SAR radar backscatter, validated through GTDR slope correction and geological cross-referencing. Accepted at IEEE MIGARS 2026 (Geoscience and Remote Sensing Society).",
    tags: ["Remote Sensing", "NDI", "SAR", "NASA Magellan", "Research"],
    colorA: "#d97757",
    colorB: "#fbbf24",
    link: null,
    linkLabel: "Paper · MIGARS 2026",
  },
];

export const ARCHIVE_URL = "https://github.com/ad8ya089";
