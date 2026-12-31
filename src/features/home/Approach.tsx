import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { approachSteps } from "@/content/approach";
import ApproachStep from "./ApproachStep";

export default function Approach() {
  return (
    <Section aria-labelledby="approach-heading" className="bg-surface">
      <SectionHeading
        id="approach-heading"
        eyebrow="How I work"
        title="My approach"
      />
      <ol className="mt-10 grid gap-grid lg:grid-cols-5">
        {approachSteps.map((step, index) => (
          <ApproachStep key={step.id} step={step} number={index + 1} />
        ))}
      </ol>
    </Section>
  );
}