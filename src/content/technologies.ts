import { Technology } from "@/backend/types/content";

export const technologies = [
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "javascript", name: "JavaScript" },
  { id: "typescript", name: "TypeScript" },
  { id: "react", name: "React" },
  { id: "nextjs", name: "Next.js" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "bootstrap", name: "Bootstrap" },
  { id: "nodejs", name: "Node.js" },
  { id: "express", name: "Express.js" },
  { id: "python", name: "Python" },
  { id: "django", name: "Django" },
  { id: "drf", name: "Django REST Framework" },
  { id: "mysql", name: "MySQL" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "sqlite", name: "SQLite" },
  { id: "git", name: "Git" },
  { id: "github", name: "GitHub" },
  { id: "vscode", name: "VS Code" },
  { id: "postman", name: "Postman" },
  { id: "vercel", name: "Vercel" },
  { id: "docker", name: "Docker" },
  { id: "rest-api", name: "REST APIs" },
  { id: "jwt", name: "JWT authentication" },
  { id: "rbac", name: "Role-based access control" },
] as const satisfies readonly Technology[];

export type TechnologyId = (typeof technologies)[number]["id"];