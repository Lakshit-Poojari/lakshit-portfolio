import type { Education } from "@/types/content";

type EducationCardProps = {
  education: Education;
};

export default function EducationCard({ education }: EducationCardProps) {
  const { degree, field, institution, university, startYear, endYear } =
    education;

  return (
    <article className="grid gap-4 border-t border-border py-8 lg:grid-cols-12 lg:gap-x-grid">
      <p className="font-mono text-meta text-muted lg:col-span-4">
        {startYear ? `${startYear} – ${endYear}` : endYear}
      </p>
      <div className="lg:col-span-8">
        <h3 className="text-2xl font-semibold">
          {degree} in {field}
        </h3>
        <p className="mt-1 text-muted">
          {institution} · {university}
        </p>
      </div>
    </article>
  );
}