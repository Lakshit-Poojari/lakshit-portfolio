import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { profile } from "@/content/profile";

export default function BeyondWork() {
  return (
    <Section aria-labelledby="beyond-work-heading">
      <SectionHeading
        id="beyond-work-heading"
        eyebrow="Curiosity"
        title="Beyond work"
        description={profile.beyondWork}
      />
    </Section>
  );
}