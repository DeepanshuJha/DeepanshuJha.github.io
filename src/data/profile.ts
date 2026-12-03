// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// Items marked TODO are hidden on the page until filled in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Deepanshu Jha",
  role: "AI Engineer",
  location: "Bengaluru, India",
  // TODO: tweak the one-liner to your taste
  tagline:
    "I build AI-powered products and the reliable, high-scale systems behind them — from stock-broking platforms to LLM agents.",
  about: [
    "I'm an AI engineer at Korza, based in Bengaluru, with 6+ years of building high-scale systems. Before Korza I was a Team Lead on PhonePe's Share.Market stock-broking app, where I led onboarding for 1M+ trading accounts and built multi-agent LLM tooling for code review and failure diagnosis.",
    "Earlier I was at Flipkart, where I led the Health+ platform serving 5M users, and at Airbus. I'm a competitive programmer at heart: I care about data structures, low-level design, and code that holds up under load.",
  ],
  email: "deepanshu.kumar.jha@gmail.com",
  // Public copy of the resume (no phone number). Regenerate from resume/resume.html.
  resumeUrl: "/resume.pdf",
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

export const experience: Job[] = [
  {
    company: "Korza",
    title: "AI Engineer",
    period: "Oct 2026 – Present",
    location: "Bengaluru",
    points: [
      "Building AI-agent governance tooling: a Python service that recommends access policies for enterprise AI agents, cutting down repetitive human approvals.",
      "Led its integration into an enterprise platform, from design to a live dev deployment in about 3 weeks, and defined the contracts every team built against.",
      "Designed it to be secure by default: tenant-isolated, read-only data access, short-lived service tokens, scanned images and Helm/GitOps deployment on Azure.",
    ],
    tags: ["Python", "AI Governance", "Postgres", "Azure", "Helm"],
  },
  {
    company: "PhonePe — Share.Market",
    title: "Team Lead",
    period: "Mar 2024 – Sep 2026",
    location: "Bengaluru",
    points: [
      "Led a team of 5 engineers to overhaul onboarding for 1M+ trading accounts, lifting KYC conversion from 40% to 90%.",
      "Built a multi-agent CI/CD system for autonomous code review, bug triage and security scanning, using LLM-as-Judge for reliable output.",
      "Built a RAG context agent with FAISS semantic search over internal docs and repository history, cutting failure-diagnosis time by 30%.",
      "Built an off-heap RocksDB cache that cut service-to-service latency from 100ms to 2–5ms.",
      "Led a zero-downtime, zero-data-loss migration of 10M user KYC records from PhonePe to Share.Market.",
      "Scaled the onboarding API to 10,000 RPS (3x throughput) and kept 8 core services at 99.99% uptime with dual-region disaster recovery.",
      "Added fraud detection to login and 2FA, cutting fraud incidents by 30% and blocking 500+ fraudulent users a day.",
    ],
    tags: ["Java", "LangGraph", "RAG", "FAISS", "RocksDB", "Docker"],
  },
  {
    company: "Flipkart Health+",
    title: "Senior Software Engineer",
    period: "Jan 2022 – Jan 2024",
    location: "Bengaluru",
    points: [
      "Led development of the Flipkart Health+ platform serving 5M users, including a server-driven UI and a user-cohort rule engine.",
      "Cut homepage load time from 2s to under 500ms.",
      "Built a microservice handling 20,000 RPM at 40ms latency, and moved services to gRPC, halving payload size and doubling throughput.",
      "Built an A/B experimentation platform used by 15 teams, cutting feature-testing time by 60%.",
      "Scaled the platform to 50,000 RPM while reducing infrastructure costs by 20%.",
    ],
    tags: ["Java", "gRPC", "Microservices", "A/B Testing"],
  },
  {
    company: "Flipkart",
    title: "Software Engineer",
    period: "Apr 2021 – Dec 2021",
    location: "Bengaluru",
    points: [
      "Built digital fulfillment and warehouse systems for zero-priced digital products (FK Digital Freebie), shipped 2 months ahead of Flipkart's flagship annual sale.",
      "Built an e-gift-voucher fraud-detection PoC on BigchainDB with a team of 6; the system is now used by the fraud team.",
      "Reached 95% unit-test coverage with Mockito across fulfillment and warehouse services.",
    ],
    tags: ["Java", "Mockito", "BigchainDB"],
  },
  {
    company: "Airbus Group India",
    title: "Software Engineer",
    period: "Aug 2020 – Mar 2021",
    location: "Bengaluru",
    points: [
      "Built a UiPath automation bot that processes millions of SAP transactions, a 100x increase in throughput.",
      "Turned raw SAP data into actionable business insights.",
    ],
    tags: ["UiPath", "SAP"],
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
  "Published: User Classification in Keystroke Dynamics Using Autoencoder & SVC (JECA, 2020)",
  "Flipkart Certified Kubernetes Developer",
  "Certified Blockchain Architect — Blockchain Council",
];

export const skills: Record<string, string[]> = {
  "AI & LLMs": ["LLM agents", "LangGraph", "RAG", "FAISS", "Vector databases", "LLM-as-Judge", "GenAI tooling"],
  Languages: ["Java", "Python", "C++", "C", "JavaScript"],
  Backend: ["Spring Boot", "Spring WebFlux", "Dropwizard", "gRPC", "Microservices", "Kafka", "RabbitMQ", "Node.js"],
  Data: ["Redis", "MongoDB", "CosmosDB", "MSSQL", "RocksDB"],
  "Cloud & DevOps": ["GCP", "AWS", "Kubernetes", "Docker", "CI/CD", "New Relic", "Maven", "Gradle", "Git"],
  "Frontend & Testing": ["React", "Mockito", "Unit testing", "OOP"],
};

export const education = {
  school: "Army Institute of Technology, Pune",
  degree: "B.E. in Computer Science",
  period: "2016 – 2020",
  note: "CGPA 9.36 / 10 · Branch Head, Computer Dept.",
};

// ── Building now: a featured personal project shown at the top of Projects ──
export const nowBuilding = {
  name: "TradeAI",
  status: "In progress · private repo",
  summary:
    "A personal market watcher for India and US markets, plus gold and Bitcoin. Claude reads market news, rule-based playbooks check the price action, and a risk layer sizes the idea before it lands on Telegram as a short nudge: one stock, one action, a stop and a target.",
  detail:
    "It runs in shadow mode first: every nudge is paper-traded across three virtual portfolios (the engine, my own picks, and a buy-and-hold benchmark) with realistic fills and costs, so the data decides whether it earns real money.",
  pipeline: [
    { step: "Collect", note: "Prices + news feeds" },
    { step: "Think", note: "Claude + playbooks + risk" },
    { step: "Tell", note: "Telegram nudges" },
    { step: "Journal", note: "SQLite outcomes" },
  ],
  tags: ["Python", "Claude API", "LLM agents", "Telegram bot", "SQLite", "Paper trading"],
};

// ── Beyond work ──
export const chess = {
  // Chess.com username; ratings load live in the browser (set "" to hide them)
  username: "djjjj190597",
  blurb: "Currently hooked on chess. I play on Chess.com and work through puzzles; it's my favourite way to practise thinking a few moves ahead.",
};

export type Hobby = { title: string; icon: string; blurb: string; link?: { label: string; href: string } };

export const hobbies: Hobby[] = [
  {
    title: "Competitive programming",
    icon: "</>",
    blurb: "A competitive programmer at heart. I worked through the CSES problem set and enjoy algorithmic puzzles; it keeps my fundamentals sharp.",
    link: { label: "CSES solutions", href: "https://github.com/DeepanshuJha/cses-solve" },
  },
  {
    title: "Helping engineers grow",
    icon: "↗",
    blurb: "I review resumes and help engineers prepare for interviews, mostly for backend and AI roles.",
    link: { label: "Reach out on LinkedIn", href: "https://www.linkedin.com/in/deepanshujha/" },
  },
];
