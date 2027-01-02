import Section from "@/components/layout/Section";
import Eyebrow from "@/components/shared/Eyebrow";
import { profile } from "@/content/profile";

export default function PhilosophyStatement() {
  return (
    <Section aria-labelledby="philosophy-heading" className="border-t border-border">
      <Eyebrow>Philosophy</Eyebrow>
      <h2
        id="philosophy-heading"
        className="mt-4 max-w-4xl text-section font-semibold"
      >
        {profile.philosophy}
      </h2>
      <p className="mt-4 max-w-prose text-muted">
        {profile.about.philosophySupport}
      </p>
    </Section>
  );
}