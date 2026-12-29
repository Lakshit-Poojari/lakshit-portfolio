import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import TechnologyBadge from "@/components/shared/TechnologyBadge";
import { Button, ButtonLink } from "@/components/ui/Button";
import TextLink from "@/components/ui/TextLink";

export default function Home() {
  return (
    <main id="main-content">
      <Section aria-labelledby="preview-heading" className="bg-surface">
        <SectionHeading
          id="preview-heading"
          eyebrow="Shared components"
          title="Section heading preview"
          description="Temporary content to check width, spacing and type."
        />
      </Section>
      <Section>
        <div className="mb-section flex flex-wrap items-center gap-4">
          <Button>Primary button</Button>
          <ButtonLink href="/" variant="secondary">
            Secondary link
          </ButtonLink>
          <TextLink href="https://github.com/Lakshit-Poojari">
            External link
          </TextLink>
          <TechnologyBadge id="nextjs" />
          <TechnologyBadge id="typescript" />
        </div>
      </Section>
    </main>
  );
}
