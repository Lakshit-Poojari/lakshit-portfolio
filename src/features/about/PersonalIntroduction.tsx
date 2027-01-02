import Section from "@/components/layout/Section";
import Eyebrow from "@/components/shared/Eyebrow";
import { profile } from "@/content/profile";

export default function PersonalIntroduction() {
  return (
    <Section
      aria-labelledby="introduction-heading"
      className="border-t border-border"
    >
      <div className="grid grid-cols-4 gap-x-grid gap-y-6 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <Eyebrow>Introduction</Eyebrow>
          <h2 id="introduction-heading" className="sr-only">
            Personal introduction
          </h2>
        </div>
        <p className="col-span-4 max-w-prose text-2xl md:col-span-8 md:text-3xl lg:col-span-8">
          {profile.about.introduction}
        </p>
      </div>
    </Section>
  );
}