import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { skillCategories } from "@/content/skills";
import SkillCategory from "./SkillCategory";

export default function Capabilities() {
  return (
    <Section aria-labelledby="capabilities-heading">
      <SectionHeading
        id="capabilities-heading"
        eyebrow="What I work with"
        title="Capabilities"
      />
      <ul className="mt-10 grid gap-x-grid gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillCategory key={category.id} category={category} />
        ))}
      </ul>
    </Section>
  );
}