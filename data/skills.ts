// Remove any skill you don't want to claim, or add new ones. The Skills page updates automatically.
// `mark` is the short monogram shown on the skill tile (keep it to 1-3 characters).
// `icon` must be one of the keys in the icon map in components/skills/SkillsExplorer.tsx.

export type Skill = { name: string; mark: string };

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: "code" | "layout" | "server" | "brain" | "wrench";
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Languages I use to solve problems and build software.",
    icon: "code",
    skills: [
      { name: "Python", mark: "Py" },
      { name: "Java", mark: "Jv" },
      { name: "C / C++", mark: "C++" },
      { name: "JavaScript", mark: "JS" },
      { name: "TypeScript", mark: "TS" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Building responsive, accessible interfaces.",
    icon: "layout",
    skills: [
      { name: "React", mark: "Re" },
      { name: "Next.js", mark: "Nx" },
      { name: "Tailwind CSS", mark: "Tw" },
      { name: "HTML", mark: "<>" },
      { name: "CSS", mark: "{ }" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Services, data and APIs behind the interface.",
    icon: "server",
    skills: [
      { name: "Django", mark: "Dj" },
      { name: "FastAPI", mark: "Fa" },
      { name: "PostgreSQL", mark: "Pg" },
      { name: "REST APIs", mark: "API" },
    ],
  },
  {
    id: "ai",
    title: "AI & Computer Vision",
    description: "Learning from data and making sense of images.",
    icon: "brain",
    skills: [
      { name: "Machine Learning", mark: "ML" },
      { name: "OpenCV", mark: "Cv" },
      { name: "MediaPipe", mark: "Mp" },
      { name: "RAG", mark: "RAG" },
      { name: "ChromaDB", mark: "Ch" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "The everyday workflow around the code.",
    icon: "wrench",
    skills: [
      { name: "Git", mark: "Git" },
      { name: "GitHub", mark: "Gh" },
      { name: "Docker", mark: "Dk" },
      { name: "Linux", mark: "Lx" },
      { name: "VS Code", mark: "VS" },
    ],
  },
];
