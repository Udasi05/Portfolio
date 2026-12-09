export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "hackathon" | "certification" | "competition";
  highlight?: string;
  credentialId?: string;
  file: string;
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: "syrus-7",
    title: "SYRUS 7.0 Hackathon · Fintech Track",
    issuer: "CodeCell++ VESIT · Brand Partner: GitHub",
    date: "Oct 2026",
    type: "hackathon",
    highlight: "1st Runner-Up · Tradeo",
    file: "/assets/certificates/syrus-7-hackathon.pdf",
  },
  {
    id: "hackmol-7",
    title: "HackMol 7.0 · 30-Hour Onsite Hackathon",
    issuer: "GDGC NIT Jalandhar",
    date: "Mar 2026",
    type: "hackathon",
    highlight: "Top 20 · ShoreClean",
    file: "/assets/certificates/hackmol-7-nitj.pdf",
    verifyUrl: "https://xceed.nitj.ac.in/cm/c/69cf224c993a5edc16bdc51e/69cf741b993a5edc16bddba3",
  },
  {
    id: "invictus-vesit",
    title: "Invictus Hackathon",
    issuer: "ISTE-VESIT (24-Hour Hackathon)",
    date: "Feb 2026",
    type: "hackathon",
    highlight: "AstroLearn",
    file: "/assets/certificates/invictus-hackathon-vesit.jpg",
  },
  {
    id: "google-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    date: "Aug 2026",
    type: "certification",
    credentialId: "GJB2S0YLC9ML",
    file: "/assets/certificates/google-foundations-cybersecurity.pdf",
    verifyUrl: "https://coursera.org/verify/GJB2S0YLC9ML",
  },
  {
    id: "neo4j-fundamentals",
    title: "Neo4j Fundamentals",
    issuer: "Neo4j GraphAcademy",
    date: "Aug 2026",
    type: "certification",
    credentialId: "41c0c189-a3cb-461e-a178-0c140136c052",
    file: "/assets/certificates/neo4j-fundamentals.pdf",
  },
  {
    id: "edureka-network-security",
    title: "Cyber Threats and Network Security Foundations",
    issuer: "Edureka · Coursera",
    date: "Mar 2026",
    type: "certification",
    credentialId: "ELKWTIPL7624",
    file: "/assets/certificates/edureka-cyber-threats-network-security.pdf",
    verifyUrl: "https://coursera.org/verify/ELKWTIPL7624",
  },
  {
    id: "simplilearn-scrum",
    title: "Agile Scrum Master",
    issuer: "Simplilearn SkillUp",
    date: "Feb 2025",
    type: "certification",
    credentialId: "7950837",
    file: "/assets/certificates/simplilearn-agile-scrum-master.pdf",
  },
  {
    id: "master-project-scrum",
    title: "Agile Scrum Training",
    issuer: "Master of Project Academy",
    date: "2025",
    type: "certification",
    credentialId: "cert_w9rj2pw7",
    file: "/assets/certificates/master-of-project-agile-scrum.pdf",
  },
  {
    id: "tata-imagination-2026",
    title: "Tata Imagination Challenge 2026 (Tata Quiz)",
    issuer: "Tata Group · Unstop",
    date: "2026",
    type: "competition",
    file: "/assets/certificates/tata-imagination-challenge-2026.pdf",
  },
];
