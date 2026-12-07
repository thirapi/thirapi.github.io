export interface SocialLinkItem {
  title: string;
  handle: string;
  href: string;
  icon: "github" | "x" | "mail" | "file";
}

export type TechStackKey =
  | "typescript"
  | "javascript"
  | "go"
  | "react"
  | "nextjs"
  | "astro"
  | "tailwindcss"
  | "nodejs"
  | "postgresql"
  | "prisma"
  | "drizzle"
  | "pusher";

export interface TechStackItem {
  key: TechStackKey;
  name: string;
  href: string;
  category: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
  clients?: Array<{ name: string; href: string }>;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  current?: boolean;
}

export type ProjectCategory = "All" | "Web" | "Backend" | "AI";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  stack: string[];
  link: string | null;
  repo: string | null;
  period: "Active" | "Internal" | "Archived" | "Open Source";
}

export const USER = {
  name: "Faiq Thirafi",
  handle: "@faiqthirafi",
  githubUsername: "thirapi",
  avatarUrl: "https://avatars.githubusercontent.com/u/132630759?v=4",
  tagline: "Full-Stack Software Engineer",
  flipSentences: [
    "Full-Stack Software Engineer",
    "Go, TypeScript & Next.js",
    "Clean Architecture & Realtime Systems",
  ],
  role: "Full-Stack Developer",
  company: "Exantara",
  education: "Information Systems @ Dian Nuswantoro University",
  location: "Nganjuk, East Java, Indonesia",
  timeZone: "Asia/Jakarta",
  email: "thirapi@proton.me",
  website: "https://thirapi.github.io",
  websiteDisplay: "thirapi.github.io",
  resumeUrl: "/resume.pdf",
  greeting: "Hello! I am Faiq.",
  about: [
    "I am a software engineer based in Nganjuk, East Java, Indonesia, currently working as a full-stack developer at Exantara, shipping core web features, payment gateway integrations, and custom CMS platforms, while studying Information Systems at Dian Nuswantoro University.",
    "Outside of work, I enjoy building complete systems from scratch: real-time chat apps across web and Android, Go REST API wrappers, Telegram AI agent loops, and classic imageboards. I care about clean architecture, fast interfaces, and software that simply works.",
  ],
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    title: "GitHub",
    handle: "@thirapi",
    href: "https://github.com/thirapi",
    icon: "github",
  },
  {
    title: "X (Twitter)",
    handle: "@faiqthirapi",
    href: "https://x.com/faiqthirapi",
    icon: "x",
  },
  {
    title: "Email",
    handle: "thirapi@proton.me",
    href: "mailto:thirapi@proton.me",
    icon: "mail",
  },
  {
    title: "Resume",
    handle: "Download PDF",
    href: "/resume.pdf",
    icon: "file",
  },
];

export const TECH_STACK: TechStackItem[] = [
  {
    key: "typescript",
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    category: "Language",
  },
  {
    key: "javascript",
    name: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    category: "Language",
  },
  {
    key: "go",
    name: "Go",
    href: "https://go.dev",
    category: "Language",
  },
  {
    key: "react",
    name: "React",
    href: "https://react.dev",
    category: "Library",
  },
  {
    key: "nextjs",
    name: "Next.js",
    href: "https://nextjs.org",
    category: "Framework",
  },
  {
    key: "astro",
    name: "Astro",
    href: "https://astro.build",
    category: "Framework",
  },
  {
    key: "tailwindcss",
    name: "Tailwind CSS",
    href: "https://tailwindcss.com",
    category: "Styling",
  },
  {
    key: "nodejs",
    name: "Node.js",
    href: "https://nodejs.org",
    category: "Runtime",
  },
  {
    key: "postgresql",
    name: "PostgreSQL",
    href: "https://www.postgresql.org",
    category: "Database",
  },
  {
    key: "prisma",
    name: "Prisma",
    href: "https://www.prisma.io",
    category: "ORM",
  },
  {
    key: "drizzle",
    name: "Drizzle",
    href: "https://orm.drizzle.team",
    category: "ORM",
  },
  {
    key: "pusher",
    name: "Pusher",
    href: "https://pusher.com",
    category: "Realtime",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exantara",
    company: "Exantara",
    role: "Full Stack Developer",
    period: "2025 - Present",
    current: true,
    bullets: [
      "Shipping and optimizing core web features supporting daily operations and scale.",
      "Built and delivered client websites end-to-end, including kokitopia.com and cocokatapiang.com.",
      "Integrating secure payment gateways and building custom CMS collections for dynamic content.",
      "Keeping code quality and repository standards clean through reviews and PRs on GitHub and GitLab.",
    ],
    clients: [
      { name: "kokitopia.com", href: "https://kokitopia.com" },
      { name: "cocokatapiang.com", href: "https://cocokatapiang.com" },
    ],
    skills: ["Next.js", "TypeScript", "Payment Gateway", "CMS", "Git"],
  },
  {
    id: "world-pineapple",
    company: "World Pineapple Shop Page",
    role: "WordPress Developer",
    period: "2025",
    bullets: [
      "Built a custom WooCommerce storefront tailored for manual order processing.",
      "Automated post-checkout notifications by wiring up Twilio (WhatsApp) and Gmail APIs.",
      "Streamlined order workflows to cut down customer response times.",
    ],
    skills: ["WordPress", "WooCommerce", "Twilio API", "Gmail API"],
  },
  {
    id: "ecowood",
    company: "Ecowood Landing Page",
    role: "Backend Developer",
    period: "2025",
    bullets: [
      "Configured Strapi headless CMS with custom content types, media handling, and access roles.",
      "Built and tested REST API endpoints powering dynamic news articles.",
      "Partnered with the frontend team to wire everything cleanly into a Next.js landing page.",
    ],
    skills: ["Strapi", "REST API", "Next.js", "Node.js"],
  },
  {
    id: "kazeem",
    company: "Kazeem",
    role: "Junior Web Developer",
    period: "2024",
    bullets: [
      "Built full-CRUD employee and attendance modules with exportable PDF and Excel reports.",
      "Designed relational database schemas with many-to-many employee-role relationships.",
      "Set up custom enums for statuses and complete timestamp tracking across records.",
    ],
    skills: ["PostgreSQL", "CRUD", "PDF / Excel Export", "Database Design"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "udinus",
    institution: "Dian Nuswantoro University",
    degree: "Bachelor of Information System",
    period: "2026 - Present",
    current: true,
  },
  {
    id: "mas-sabilil-muttaqien",
    institution: "MAS Sabilil Muttaqien",
    degree: "High School (Grade 12)",
    period: "2024 - 2025",
  },
  {
    id: "al-matlab",
    institution: "Al-Matlab Islamic Boarding School",
    degree: "High School (Grades 10-11)",
    period: "2022 - 2024",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "komunikasi-chat",
    title: "komunikasi-chat",
    description:
      "Real-time messaging across a Next.js web app and native Android client, built with Clean Architecture, Drizzle ORM, Pusher, and FCM.",
    category: "Web",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "Pusher", "Capacitor"],
    link: "https://komunikasi.qzz.io",
    repo: "https://github.com/thirapi/komunikasi-chat",
    period: "Active",
  },
  {
    id: "aternos",
    title: "aternos",
    description:
      "Unofficial Aternos REST API wrapper and web dashboard with a Go backend and TypeScript/React frontend.",
    category: "Backend",
    stack: ["Go", "TypeScript", "React", "REST API"],
    link: "https://aternos-rouge.vercel.app",
    repo: "https://github.com/thirapi/aternos",
    period: "Active",
  },
  {
    id: "colab-udinus-pos",
    title: "pos",
    description:
      "Internal Point of Sale (POS) system built collaboratively with Colab UDINUS Kediri for managing sales transactions and store operations.",
    category: "Web",
    stack: ["POS", "Colab UDINUS Kediri", "Internal"],
    link: null,
    repo: null,
    period: "Internal",
  },
  {
    id: "kokoa-agent",
    title: "kokoa-agent",
    description:
      "AI agent processor for Telegram bots receiving Cloudflare Worker webhooks and running Gemini/Groq agent loops.",
    category: "AI",
    stack: ["JavaScript", "Docker", "Cloudflare Workers", "LLM"],
    link: null,
    repo: "https://github.com/thirapi/kokoa-agent",
    period: "Active",
  },
  {
    id: "62ch",
    title: "62ch",
    description:
      "Anonymous imageboard with per-board threads, tripcodes, hover quote previews, backlinks, and Cloudinary uploads.",
    category: "Web",
    stack: ["TypeScript", "Next.js", "Cloudinary"],
    link: "https://62chan.qzz.io",
    repo: "https://github.com/thirapi/62ch",
    period: "Active",
  },
  {
    id: "komunikasi-archived",
    title: "komunikasi-archived",
    description:
      "Microblogging platform with a complete ActivityPub federation implementation.",
    category: "Backend",
    stack: ["TypeScript", "ActivityPub"],
    link: null,
    repo: "https://github.com/thirapi/komunikasi-archived",
    period: "Archived",
  },
];
