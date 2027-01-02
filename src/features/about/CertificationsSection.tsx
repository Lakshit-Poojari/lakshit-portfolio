import Section from "@/components/layout/Section";
import SectionHeading from "@/components/shared/SectionHeading";
import { certifications } from "@/content/certifications";
import CertificationCard from "./CertificationCard";

export default function CertificationsSection() {
  const sortedCertifications = [...certifications].sort((a, b) =>
    (b.issuedOn ?? "").localeCompare(a.issuedOn ?? ""),
  );

  return (
    <Section
      aria-labelledby="certifications-heading"
      className="border-t border-border"
    >
      <SectionHeading
        id="certifications-heading"
        eyebrow="Certifications"
        title="Courses I've completed"
      />
      <ul className="mt-10 grid gap-grid md:grid-cols-2 lg:grid-cols-3">
        {sortedCertifications.map((certification) => (
          <li key={certification.id}>
            <CertificationCard certification={certification} />
          </li>
        ))}
      </ul>
    </Section>
  );
}