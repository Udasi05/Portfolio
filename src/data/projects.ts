export interface Project {
  id: string;
  code: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  /** Phrases inside `description` that a fast reader must catch. They are set in bold. */
  highlights: string[];
  stack: string[];
  link: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "gitbro",
    code: "PROJ-01",
    title: "GitBro",
    category: "Systems Engineering",
    tagline: "Custom Git-compatible VCS engine built from scratch in Node.js with Electron GUI",
    description:
      "Engineered a Git-compatible version control engine from scratch in Node.js with zero Git dependencies, implementing 18 CLI commands (init, add, commit, branch, merge, diff, push, pull, clone) with SHA-1 content-addressable object storage and zlib compression. Implemented the Myers diff algorithm and a three-way merge engine using Lowest Common Ancestor (LCA) traversal over the commit DAG with automated conflict detection. Includes a custom HTTP remote transport server for network-wide repository sync alongside an Electron + React desktop GUI packaged via electron-builder.",
    highlights: [
      "18 CLI commands",
      "Node.js",
      "SHA-1 content-addressable object storage",
      "Myers diff algorithm",
      "three-way merge engine",
      "Electron + React desktop GUI",
    ],
    stack: ["Node.js", "Electron", "React", "SHA-1", "zlib", "Myers Diff"],
    link: "https://github.com/Udasi05/Gitbro",
    featured: true,
  },
  {
    id: "intellitender",
    code: "PROJ-02",
    title: "IntelliTender",
    category: "Final-Year Capstone",
    tagline: "AI-powered tender & procurement platform with Hybrid RAG and 4-role RBAC",
    description:
      "Co-developed an end-to-end procurement platform featuring 56 REST API endpoints, 13 MongoDB collections, and 4-role RBAC (CPO, PO, Committee, Vendor) enforced via dual-layer JWT middleware and controller-level query scoping. Implemented automated QCBS/L1 AI bid scoring, milestone risk auditing, and research telemetry tracking inference latency and AI-vs-committee consistency KPIs. Built a durable document ingestion pipeline using pdf-parse, Tesseract.js OCR, SHA-1 deduplication, and bge-m3 embeddings powering hybrid search (cosine similarity + BM25 lexical ranking).",
    highlights: [
      "56 REST API endpoints",
      "13 MongoDB collections",
      "4-role RBAC",
      "dual-layer JWT middleware",
      "QCBS/L1 AI bid scoring",
      "Tesseract.js OCR",
      "bge-m3 embeddings",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Hybrid RAG", "bge-m3", "Tesseract.js"],
    link: "https://github.com/Udasi05/IntelliTender-Anish",
    featured: true,
  },
  {
    id: "project-divide",
    code: "PROJ-03",
    title: "ProjectDivide",
    category: "Full-Stack Platform",
    tagline: "Agile sprint & task management platform with Kanban boards and SVG analytics",
    description:
      "Engineered a Spring Boot & MySQL (Spring Data JPA) backend with 23 REST API endpoints across 3 controllers and layered DTO mappers, supporting sprint start/stop lifecycles, bulk employee assignment, automatic task timestamping, and Spring Mail SMTP onboarding. Built a modular React + Vite frontend across 8 views using Context API and Admin/Employee role controls, featuring sprint/backlog carry-over workflows, HTML5 drag-and-drop personal/team swimlane Kanban boards with optimistic updates and rollback, and a zero-dependency 4-chart SVG analytics dashboard.",
    highlights: [
      "Spring Boot & MySQL",
      "23 REST API endpoints",
      "3 controllers",
      "React + Vite frontend",
      "8 views",
      "4-chart SVG analytics dashboard",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "React", "Vite", "SVG Analytics"],
    link: "https://github.com/Udasi05/ProjectDivide",
    featured: true,
  },
  {
    id: "tradeo",
    code: "PROJ-04",
    title: "Tradeo",
    category: "1st Runner-Up · SYRUS 7.0",
    tagline: "Real-time NSE paper-trading platform with local order-matching engine",
    description:
      "Awarded 1st Runner-Up in the Fintech Track at SYRUS 7.0 Hackathon (CodeCell++ VESIT · Brand Partner: GitHub, Oct 2026). Built a real-time NSE paper-trading platform powered by React, FastAPI, PostgreSQL, WebSockets, and Docker, featuring a local order-matching engine, live market-depth streaming, and automated intraday square-off.",
    highlights: [
      "1st Runner-Up",
      "SYRUS 7.0 Hackathon",
      "React, FastAPI, PostgreSQL, WebSockets, and Docker",
      "local order-matching engine",
      "live market-depth streaming",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "WebSockets", "Docker"],
    link: "https://github.com/Udasi05",
    featured: true,
  },
  {
    id: "shoreclean",
    code: "PROJ-05",
    title: "ShoreClean (SAMUDRA)",
    category: "Top 20 · HackMol 7.0",
    tagline: "Gamified coastal cleanup platform with 16-class waste classifier microservice",
    description:
      "Placed Top 20 at HackMol 7.0 (GDGC NIT Jalandhar, Mar 2026). Built a gamified beach-cleanup coordination platform using Next.js, Express.js, and PostgreSQL, paired with a Python FastAPI computer-vision microservice classifying 16 coastal/festival waste classes, QR attendance tracking, and automated PDFKit certificates.",
    highlights: [
      "Top 20 at HackMol 7.0",
      "Next.js, Express.js, and PostgreSQL",
      "16 coastal/festival waste classes",
      "QR attendance tracking",
    ],
    stack: ["Next.js", "Express.js", "PostgreSQL", "FastAPI", "Computer Vision", "PDFKit"],
    link: "https://github.com/Udasi05/ShoreClean",
    featured: true,
  },
  {
    id: "astrolearn",
    code: "PROJ-06",
    title: "AstroLearn",
    category: "Invictus Hackathon · ISTE-VESIT",
    tagline: "Astronomy learning and city-level space-event visibility platform built in 24h",
    description:
      "Engineered in 24 hours at the Invictus Hackathon (ISTE-VESIT, Feb 2026). An astronomy learning and city-level celestial event visibility platform built on Java 21, Spring Boot, Spring Security (JWT), and MySQL, complete with interactive quizzes, sky-event replays, and Cloudinary media storage.",
    highlights: [
      "Engineered in 24 hours",
      "Invictus Hackathon",
      "Java 21, Spring Boot, Spring Security (JWT), and MySQL",
      "interactive quizzes",
    ],
    stack: ["Java 21", "Spring Boot", "Spring Security", "MySQL", "Cloudinary"],
    link: "https://github.com/Udasi05",
    featured: true,
  },
  {
    id: "draftly",
    code: "PROJ-07",
    title: "Draftly (LipiAI)",
    category: "Applied AI",
    tagline: "Privacy-first offline document generation engine powered by Local LLMs",
    description:
      "Full-stack document generation engine transforming natural language prompts into formatted Word and PDF documents using local LLMs via Ollama. Document buffers are compiled in memory and streamed directly without server persistence, secured with OAuth, JWT, and Zod schema validation.",
    highlights: [
      "natural language prompts",
      "Word and PDF documents",
      "local LLMs via Ollama",
      "OAuth, JWT, and Zod schema validation",
    ],
    stack: ["Next.js", "TypeScript", "Express.js", "Ollama", "JWT", "Zod", "MongoDB"],
    link: "https://github.com/Udasi05/Draftly_Studio",
  },
  {
    id: "qr-attendance",
    code: "PROJ-08",
    title: "Institutional QR Attendance System",
    category: "Full-Stack",
    tagline: "Enterprise-grade academic check-in system with role-based security",
    description:
      "Institutional attendance platform with dynamic QR code generation for tamper-resistant student verification. Architected on Java 21, Spring Boot, Spring Security (JWT), and MySQL with transactional integrity.",
    highlights: [
      "dynamic QR code generation",
      "tamper-resistant student verification",
      "Java 21, Spring Boot, Spring Security (JWT), and MySQL",
    ],
    stack: ["React", "Spring Boot", "Spring Security", "Java 21", "JWT", "MySQL"],
    link: "https://github.com/Udasi05",
  },
  {
    id: "placement-prediction",
    code: "PROJ-09",
    title: "Placement Analytics & Prediction",
    category: "Machine Learning",
    tagline: "Academic outcome forecasting using supervised ensemble learning",
    description:
      "Interactive machine learning application utilizing a trained Random Forest classifier to analyze multi-variable academic and extracurricular parameters, providing student placement likelihood estimates alongside cohort analytics.",
    highlights: [
      "Random Forest classifier",
      "placement likelihood estimates",
      "cohort analytics",
    ],
    stack: ["Python", "Scikit-Learn", "Random Forest", "Data Analytics"],
    link: "https://github.com/Udasi05/Placement_prediction",
  },
  {
    id: "blockchain-voting",
    code: "PROJ-10",
    title: "Decentralized Ballot System",
    category: "Web3",
    tagline: "Tamper-evident cryptographic voting protocol",
    description:
      "Exploratory smart contract architecture evaluating decentralized consensus for institutional ballots, ensuring immutable vote tallies with verifiable voter credential anonymity.",
    highlights: [
      "smart contract architecture",
      "decentralized consensus",
      "immutable vote tallies",
      "verifiable voter credential anonymity",
    ],
    stack: ["Solidity", "Web3", "Ethereum", "Smart Contracts"],
    link: "https://github.com/Udasi05/BlockchainVoting",
  },
  {
    id: "medication-reminder",
    code: "PROJ-11",
    title: "ElderCare Medication Scheduler",
    category: "Health Tech",
    tagline: "Multilingual elderly health assistance system",
    description:
      "Full-stack healthcare management web app providing scheduled medication alerts, caregiver administration dashboards, and multilingual notifications built with React and Express.",
    highlights: [
      "scheduled medication alerts",
      "caregiver administration dashboards",
      "multilingual notifications",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Healthcare"],
    link: "https://github.com/Udasi05/Medication-Reminder-system",
  },
  {
    id: "creative-portfolio",
    code: "PROJ-12",
    title: "Media Production Portfolio",
    category: "Client Work",
    tagline: "Client portfolio for cinematic video editing & motion graphics",
    description:
      "Production client website built for a commercial video editor and motion designer. Integrated with Cloudinary CDN for responsive high-bitrate media streaming.",
    highlights: [
      "Production client website",
      "commercial video editor and motion designer",
      "Cloudinary CDN",
      "responsive high-bitrate media streaming",
    ],
    stack: ["React", "Cloudinary CDN", "Tailwind CSS", "Client Work"],
    link: "https://github.com/Udasi05/CreativePortfolio",
  },
];
