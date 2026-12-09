export interface Education {
  id: string;
  institution: string;
  degree: string;
  years: string;
  score?: string;
  status: "completed" | "in-progress";
  level: number; // 1 = earliest, 3 = current
}

export const education: Education[] = [
  {
    id: "guru-nanak",
    institution: "Guru Nanak English High School",
    degree: "SSC (Class X)",
    years: "2021",
    score: "77.60%",
    status: "completed",
    level: 1,
  },
  {
    id: "chm-college",
    institution: "Smt. Chandibai Himathmal Mansukhani College",
    degree: "HSC (Class XII)",
    years: "2023",
    score: "62.50%",
    status: "completed",
    level: 2,
  },
  {
    id: "vesit",
    institution: "Vivekanand Education Society's Institute of Technology (VESIT), Mumbai",
    degree: "B.E. in Computer Engineering",
    years: "2023 – 2027",
    score: "CGPA 8.43 / 10.0",
    status: "in-progress",
    level: 3,
  },
];
