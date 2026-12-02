// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// Items marked TODO could not be read from public LinkedIn — fill them in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Deepanshu Jha",
  role: "Software Engineer",
  location: "Bengaluru, India",
  // TODO: tweak the one-liner to your taste
  tagline:
    "I build reliable, high-scale backend and full-stack systems — from stock-broking platforms to AI agents.",
  about: [
    "I'm a software engineer based in Bengaluru who enjoys turning messy, high-stakes problems into clean, dependable systems. I've shipped products at Flipkart and on PhonePe's Share.Market stock-broking team, and I'm currently building at Korza.",
    "I'm a competitive programmer at heart — I care about data structures, low-level design, and code that holds up under load. Outside work I experiment with AI agents, trading systems, and help engineers with resumes and interview prep.",
  ],
  email: "", // TODO: add a public contact email, e.g. "you@gmail.com"
  resumeUrl: "", // TODO: drop resume.pdf in /public and set to "/resume.pdf"
  links: {
    github: "https://github.com/DeepanshuJha",
    linkedin: "https://www.linkedin.com/in/deepanshujha/",
  },
};

export type Job = {
  company: string;
  title: string;
  period: string;
  location?: string;
  points: string[];
  tags?: string[];
};

// TODO: titles, dates and bullets were not visible on public LinkedIn — please confirm.
export const experience: Job[] = [
  {
    company: "Korza",
    title: "Software Engineer",
    period: "Present",
    location: "Bengaluru",
    points: ["TODO: what you build at Korza and the impact."],
  },
  {
    company: "PhonePe — Share.Market",
    title: "Software Engineer",
    period: "TODO",
    location: "Bengaluru",
    points: [
      "Worked on Share.Market, PhonePe's stock-broking platform.",
      "TODO: a measurable win (latency, scale, a feature you owned).",
    ],
  },
  {
    company: "Flipkart",
    title: "SDE-1",
    period: "TODO",
    location: "Bengaluru",
    points: [
      "Won 1st place at the Flipkart Health+ Hackathon 2023.",
      "TODO: team and key contributions.",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    name: "Agentic Poker",
    description:
      "Modular No-Limit Texas Hold'em engine with tunable AI agents — heuristic, LLM-driven banter, or hybrid strategies.",
    tags: ["AI Agents", "LLMs", "Game Engine"],
    repo: "https://github.com/DeepanshuJha/agentic-poker",
    highlight: "2026",
  },
  {
    name: "Keystroke Dynamics Classifier",
    description:
      "User classification from typing patterns using autoencoders and an SVC. Published in the Journal of Engineering, Computer and Architecture (2020).",
    tags: ["Python", "ML", "Autoencoders"],
    repo: "https://github.com/DeepanshuJha/KeyStroke-Using-Auto-Encoders",
    highlight: "Published",
  },
  {
    name: "Automated Toll Plaza",
    description:
      "IoT toll system with number-plate recognition on a Raspberry Pi 3, Pi Camera, IR sensor and servo-driven barrier.",
    tags: ["IoT", "Raspberry Pi", "Computer Vision"],
    repo: "https://github.com/DeepanshuJha/Automated_Toll_Plaza",
    highlight: "Top 15 · CSI InApp 2019",
  },
  {
    name: "ProShop",
    description:
      "Full-stack MERN e-commerce store with cart, checkout, auth and an admin dashboard.",
    tags: ["MongoDB", "Express", "React", "Node"],
    repo: "https://github.com/DeepanshuJha/proshopDj",
  },
  {
    name: "Low-Level Design",
    description:
      "Object-oriented designs of real-world systems, written as clean, extensible code.",
    tags: ["LLD", "OOP", "Design Patterns"],
    repo: "https://github.com/DeepanshuJha/low-level-design",
  },
  {
    name: "CSES Solutions",
    description:
      "Solutions to the CSES competitive-programming problem set, written in Java.",
    tags: ["Java", "Algorithms", "CP"],
    repo: "https://github.com/DeepanshuJha/cses-solve",
  },
];

export const achievements: string[] = [
  "1st place — Flipkart Health+ Hackathon 2023",
  "Ranked 11th of 2,500 — Cohesity TopCoder Challenge",
  "Top 15 in India — CSI InApp National Student Project 2019",
  "2nd place — AIT-UGCON Amalgam Project Competition",
  "Published research on keystroke dynamics (JECA, 2020)",
  "HackerRank Problem Solving (Advanced) certified",
];

// TODO: adjust to your real stack
export const skills: Record<string, string[]> = {
  Languages: ["Java", "TypeScript", "JavaScript", "Python", "C++"],
  Backend: ["Spring Boot", "Node.js", "REST APIs", "Microservices", "Kafka"],
  Frontend: ["React", "Tailwind CSS", "HTML/CSS"],
  "Data & Infra": ["MySQL", "MongoDB", "Redis", "Docker", "AWS"],
  Fundamentals: ["Data Structures & Algorithms", "System Design", "LLD"],
};

export const education = {
  school: "Army Institute of Technology, Pune",
  degree: "B.E., Computer Engineering", // TODO: confirm degree name
  period: "2016 – 2020",
  note: "CGPA 9.36 / 10 · Branch Head, Computer Dept.",
};
