import { Experience } from "@/types/content";

export const experiences: readonly Experience[] = [
  {
    id: "geecon-junior-software-engineer",
    company: "Geecon Systems",
    title: "Junior Software Engineer",
    employmentType: "full-time",
    workArrangement: "on-site",
    startDate: "2026-12",
    responsibilities: [
      "Develop, test and debug web applications across various projects.",
      "Provide support for projects.",
      "Optimise applications and improve performance, including adding caching.",
    ],
    technologyIds: ["nodejs", "nextjs"],
    visible: true,
  },
  {
    id: "geecon-web-developer-intern",
    company: "Geecon Systems",
    title: "Web Developer Intern",
    employmentType: "internship",
    workArrangement: "on-site",
    startDate: "2026-04",
    endDate: "2026-12",
    responsibilities: [
      "Rebuilt a client's legacy WordPress website with Next.js.",
      "Developed, tested and debugged features.",
      "Provided project support.",
    ],
    technologyIds: ["nodejs", "nextjs"],
    projectIds: ["green-hill-events"],
    visible: true,
  },
  {
    id: "teleperformance-customer-service-associate",
    company: "Teleperformance",
    title: "Customer Service Associate",
    employmentType: "full-time",
    workArrangement: "on-site",
    startDate: "2025-02",
    endDate: "2025-07",
    responsibilities: [
      "Handled customer inquiries and resolved service issues using Salesforce CRM.",
      "Built communication, problem-solving and customer relationship skills.",
    ],
    technologyIds: [],
    visible: true,
  },
];
