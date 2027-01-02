import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { experiences } from "@/content/experiences";
import ExperienceCard from "./ExperienceCard";

export default function ExperienceSection() {
  const visibleExperiences = experiences
    .filter((experience) => experience.visible)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  return (
    <Section aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        eyebrow="Experience"
        title="Where I've worked"
      />
      <div className="mt-10">
        {visibleExperiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
    </Section>
  );
}