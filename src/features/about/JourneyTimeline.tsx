import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { educationEntries } from "@/content/education";
import { experiences } from "@/content/experiences";

export default function JourneyTimeline() {
  const milestones = [
    ...educationEntries.map((entry) => ({
      id: entry.id,
      date: String(entry.endYear),
      label: `${entry.degree} in ${entry.field}`,
    })),
    ...experiences
      .filter((experience) => experience.visible)
      .map((experience) => ({
        id: experience.id,
        date: experience.startDate,
        label: `${experience.title}, ${experience.company}`,
      })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Section
      aria-labelledby="journey-heading"
      className="border-t border-border"
    >
      <SectionHeading
        id="journey-heading"
        eyebrow="Journey"
        title="How I got here"
      />
      <ol className="mt-10 grid gap-grid md:grid-cols-2 lg:grid-cols-4">
        {milestones.map((milestone) => (
          <li key={milestone.id} className="border-t border-border pt-4">
            <p className="font-mono text-meta text-accent">
              {milestone.date.slice(0, 4)}
            </p>
            <p className="mt-2">{milestone.label}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}