import type { Exploration, LearningStatus } from "@/types/content";

const statusLabels: Record<LearningStatus, string> = {
  learning: "Learning",
  planned: "Planned",
  explored: "Explored",
};

type ExplorationCardProps = {
  exploration: Exploration;
};

export default function ExplorationCard({ exploration }: ExplorationCardProps) {
  const { title, status, description } = exploration;

  return (
    <li className="border-t border-border-strong pt-4">
      <p className="font-mono text-meta text-accent">{statusLabels[status]}</p>
      <h3 className="mt-2 text-card font-semibold">{title}</h3>
      {description && <p className="mt-2 text-muted">{description}</p>}
    </li>
  );
}