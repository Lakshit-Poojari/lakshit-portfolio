import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  as?: "h1" | "h2";
  id?: string;
};

export default function SectionHeading({
  title,
  eyebrow,
  description,
  as: Heading = "h2",
  id,
}: SectionHeadingProps) {
  return (
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading id={id} className="mt-2 text-section font-semibold">
        {title}
      </Heading>
      {description && <p className="mt-4 max-w-prose text-muted">{description}</p>}
    </div>
  );
}