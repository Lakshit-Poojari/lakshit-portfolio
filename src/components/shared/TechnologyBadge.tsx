import { technologies, type TechnologyId } from "@/content/technologies";

type TechnologyBadgeProps = {
  id: TechnologyId;
};

export default function TechnologyBadge({ id }: TechnologyBadgeProps) {
  const technology = technologies.find((item) => item.id === id);

  return (
    <span className="inline-block rounded-sm border border-border px-2 py-1 font-mono text-meta text-muted">
      {technology?.name}
    </span>
  );
}