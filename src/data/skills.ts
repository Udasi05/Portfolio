export interface Skill {
  name: string;
  /** Primary / most-used tool in this discipline. */
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  code: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    code: "LANG-01",
    description: "Core programming languages used across coursework, engines and backends.",
    skills: [
      { name: "Java", highlight: true },
      { name: "JavaScript", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Python" },
      { name: "C" },
      { name: "SQL" },
    ],
  },
  {
    category: "Frameworks & Backend",
    code: "BACK-02",
    description: "Service architecture, security layers, real-time sockets and API design.",
    skills: [
      { name: "Spring Boot", highlight: true },
      { name: "Spring Security", highlight: true },
      { name: "Node.js", highlight: true },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "OAuth 2.0 / JWT" },
      { name: "Zod" },
      { name: "Helmet" },
    ],
  },
  {
    category: "Frontend & Desktop",
    code: "FRONT-03",
    description: "Component architecture, interactive interfaces and packaged desktop clients.",
    skills: [
      { name: "Next.js", highlight: true },
      { name: "React.js", highlight: true },
      { name: "Electron" },
      { name: "Tailwind CSS" },
      { name: "Three.js" },
      { name: "Framer Motion" },
    ],
  },
  {
    category: "Databases",
    code: "DATA-04",
    description: "Relational, document and graph databases for production workloads.",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "MongoDB", highlight: true },
      { name: "Neo4j" },
    ],
  },
  {
    category: "AI / ML & Search",
    code: "AIML-05",
    description: "Hybrid retrieval pipelines, local model inference and optical document parsing.",
    skills: [
      { name: "Hybrid RAG", highlight: true },
      { name: "Ollama", highlight: true },
      { name: "LLMs" },
      { name: "bge-m3 Embeddings" },
      { name: "Prompt Engineering" },
      { name: "Tesseract.js OCR" },
      { name: "Scikit-learn" },
    ],
  },
  {
    category: "Tools & Core CS",
    code: "TOOL-06",
    description: "Containerization, version-control internals, cloud media and deployment platforms.",
    skills: [
      { name: "Git & GitHub", highlight: true },
      { name: "Docker", highlight: true },
      { name: "OOP" },
      { name: "Cloudinary" },
      { name: "Vercel" },
      { name: "Git Internals" },
    ],
  },
];
