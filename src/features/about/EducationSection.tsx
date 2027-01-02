import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { educationEntries } from "@/content/education";
import EducationCard from "./EducationCard";

export default function EducationSection() {
  return (
    <Section
      aria-labelledby="education-heading"
      className="border-t border-border"
    >
      <SectionHeading
        id="education-heading"
        eyebrow="Education"
        title="What I studied"
      />
      <div className="mt-10">
        {educationEntries.map((education) => (
          <EducationCard key={education.id} education={education} />
        ))}
      </div>
    </Section>
  );
}