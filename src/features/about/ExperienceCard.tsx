import TechnologyBadge from "@/components/shared/TechnologyBadge";
import { formatMonthYear } from "@/lib/dates";
import type { EmploymentType, Experience } from "@/types/content";

const EMPLOYMENT_LABELS: Record<EmploymentType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  internship: "Internship",
  contract: "Contract",
};

type ExperienceCardProps = {
  experience: Experience;
};

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const {
    title,
    company,
    employmentType,
    startDate,
    endDate,
    responsibilities,
    technologyIds,
  } = experience;

  return (
    <article className="grid gap-4 border-t border-border py-8 lg:grid-cols-12 lg:gap-x-grid">
      <p className="font-mono text-meta text-muted lg:col-span-4">
        <time dateTime={startDate}>{formatMonthYear(startDate)}</time>
        {" – "}
        {endDate ? (
          <time dateTime={endDate}>{formatMonthYear(endDate)}</time>
        ) : (
          "Present"
        )}
      </p>

      <div className="lg:col-span-8">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-1 text-muted">
          {company}
          {employmentType && ` · ${EMPLOYMENT_LABELS[employmentType]}`}
        </p>

        <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5">
          {responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {technologyIds.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {technologyIds.map((id) => (
              <TechnologyBadge key={id} id={id} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}