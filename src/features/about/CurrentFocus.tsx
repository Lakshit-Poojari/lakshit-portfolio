import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import TechnologyBadge from "@/components/shared/TechnologyBadge";
import { profile } from "@/content/profile";

export default function CurrentFocus() {
  const { primary, technologies, exploring } = profile.currentFocus;

  return (
    <Section aria-labelledby="focus-heading" className="border-t border-border">
      <SectionHeading id="focus-heading" eyebrow="Current focus" title={primary} />
      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((id) => (
          <TechnologyBadge key={id} id={id} />
        ))}
      </div>
      <h3 className="mt-8 font-mono text-meta text-muted">Currently exploring</h3>
      <ul className="mt-2">
        {exploring.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </Section>
  );
}