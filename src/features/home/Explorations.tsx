import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { explorations } from "@/content/explorations";
import ExplorationCard from "./ExplorationCard";

export default function Explorations() {
  const visible = explorations.filter((item) => item.visible);

  if (visible.length === 0) return null;

  return (
    <Section
      id="explorations"
      aria-labelledby="explorations-heading"
      className="bg-surface"
    >
      <SectionHeading
        id="explorations-heading"
        eyebrow="Currently exploring"
        title="Explorations"
      />
      <ul className="mt-10 grid gap-x-grid gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((exploration) => (
          <ExplorationCard key={exploration.id} exploration={exploration} />
        ))}
      </ul>
    </Section>
  );
}