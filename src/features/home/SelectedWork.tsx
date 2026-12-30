import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { getFeaturedProjects } from "@/content/projects";
import ProjectCard from "@/content/projects/ProjectCard";

export default function SelectedWork() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) return null;

  return (
    <Section aria-labelledby="selected-work-heading">
      <SectionHeading
        id="selected-work-heading"
        eyebrow="Projects"
        title="Selected work"
      />
      <ul className="mt-10 grid gap-grid lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}