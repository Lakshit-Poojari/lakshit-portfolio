import Image from "next/image";
import TechnologyBadge from "@/components/shared/TechnologyBadge";
import TextLink from "@/components/ui/TextLink";
import type { Project, ProjectCategory } from "@/types/content";
import GeometricIllustration from "@/components/shared/GeometricIllustration";

const categoryLabels: Record<ProjectCategory, string> = {
  professional: "Professional project",
  personal: "Personal project",
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const {
    id,
    slug,
    title,
    category,
    summary,
    role,
    technologyIds,
    coverImage,
  } = project;
  const titleId = `${id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col rounded-md border border-border"
    >
      <div className="relative aspect-16/10 border-b border-border">
        {coverImage ? (
          <Image
            src={coverImage.src}
            alt={coverImage.alt}
            fill
            sizes="(min-width: 1440px) 644px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="w-2/5">
              <GeometricIllustration />
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col items-start gap-4 p-6">
        <p className="font-mono text-meta text-accent">
          {categoryLabels[category]}
        </p>
        <h3 id={titleId} className="text-card font-semibold">
          {title}
        </h3>
        <p className="text-muted">{summary}</p>
        <p className="text-meta">Role: {role}</p>

        <ul className="flex flex-wrap gap-2">
          {technologyIds.map((technologyId) => (
            <li key={technologyId}>
              <TechnologyBadge id={technologyId} />
            </li>
          ))}
        </ul>

        <TextLink href={`/work/${slug}`} className="mt-auto">
          Read the case study<span className="sr-only">: {title}</span>
        </TextLink>
      </div>
    </article>
  );
}
