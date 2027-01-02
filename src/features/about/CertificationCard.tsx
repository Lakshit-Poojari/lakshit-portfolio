import { formatMonthYear } from "@/lib/dates";
import type { Certification } from "@/types/content";

type CertificationCardProps = {
  certification: Certification;
};

export default function CertificationCard({
  certification,
}: CertificationCardProps) {
  const { name, issuer, issuedOn } = certification;

  return (
    <article className="h-full rounded-sm border border-border p-5">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-1 text-muted">{issuer}</p>
      {issuedOn && (
        <p className="mt-4 font-mono text-meta text-muted">
          <time dateTime={issuedOn}>{formatMonthYear(issuedOn)}</time>
        </p>
      )}
    </article>
  );
}