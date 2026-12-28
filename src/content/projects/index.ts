import { Project } from "@/types/content";
import { greenHillEvents } from "./green-hill-events";
import { theGoldenTable } from "./the-golden-table";

const projects: readonly Project[] = [greenHillEvents, theGoldenTable];

export function getPublishedProjects(): readonly Project[] {
  return projects.filter((project) => project.published);
}

export function getFeaturedProjects(): readonly Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}
