import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { mindsetPrinciples } from "@/content/mindset";

export default function MindsetGrid() {
  return (
    <Section aria-labelledby="mindset-heading" className="border-t border-border">
      <SectionHeading id="mindset-heading" eyebrow="Mindset" title="How I think" />
      <ul className="mt-10 grid gap-grid md:grid-cols-2 lg:grid-cols-4">
        {mindsetPrinciples.map((principle) => (
          <li key={principle.id} className="rounded-sm border border-border p-5">
            <h3 className="text-xl font-semibold">{principle.title}</h3>
            {principle.description && (
              <p className="mt-2 text-muted">{principle.description}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}