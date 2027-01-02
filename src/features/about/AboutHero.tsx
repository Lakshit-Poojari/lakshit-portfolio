import Section from "@/components/layout/Section";
import Eyebrow from "@/components/shared/Eyebrow";
import { profile } from "@/content/profile";

export default function AboutHero() {
  return (
    <Section aria-labelledby="about-heading">
      <Eyebrow>About</Eyebrow>
      <h1
        id="about-heading"
        className="mt-4 max-w-4xl text-hero font-semibold tracking-tight"
      >
        {profile.about.heading}
      </h1>
    </Section>
  );
}