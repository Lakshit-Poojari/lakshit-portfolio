import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";

export default function Home() {
  return (
    <main>
      <Section aria-labelledby="preview-heading" className="bg-surface">
        <SectionHeading
          id="preview-heading"
          eyebrow="Shared components"
          title="Section heading preview"
          description="Temporary content to check width, spacing and type."
        />
      </Section>
      <Section></Section>
    </main>
  );
}
