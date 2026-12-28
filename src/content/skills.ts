import { SkillCategory } from "@/backend/types/content";


export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    technologyIds: [
      "html",
      "css",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "tailwind",
      "bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    technologyIds: ["nodejs", "express", "python", "django", "drf"],
  },
  {
    id: "data",
    title: "Data and Databases",
    technologyIds: ["mysql", "postgresql", "sqlite"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    technologyIds: ["git", "github", "vscode", "postman", "vercel", "docker"],
  },
  {
    id: "engineering",
    title: "Software Engineering",
    technologyIds: ["rest-api", "jwt", "rbac"],
  },
];