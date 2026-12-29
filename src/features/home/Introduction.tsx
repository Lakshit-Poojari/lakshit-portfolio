import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { profile } from "@/content/profile";

export default function Introduction() {
  const { title, body } = profile.editorialIntro;

  return (
    <Section aria-labelledby="introduction-heading" className="bg-surface">
      <div className="grid grid-cols-4 gap-x-grid gap-y-6 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <SectionHeading
            id="introduction-heading"
            eyebrow="Introduction"
            title={title}
          />
        </div>
        <p className="col-span-4 max-w-prose text-muted md:col-span-8 lg:col-span-6 lg:col-start-7">
          {body}
        </p>
      </div>
    </Section>
  );
}