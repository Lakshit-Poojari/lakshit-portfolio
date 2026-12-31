import type { ApproachStep as ApproachStepData } from "@/types/content";

type ApproachStepProps = {
  step: ApproachStepData;
  number: number;
};

export default function ApproachStep({ step, number }: ApproachStepProps) {
  return (
    <li className="border-t border-border-strong pt-4">
      <span aria-hidden="true" className="font-mono text-meta text-accent">
        {String(number).padStart(2, "0")}
      </span>
      <h3 className="mt-2 text-card font-semibold">{step.title}</h3>
      {step.description && (
        <p className="mt-2 text-muted">{step.description}</p>
      )}
    </li>
  );
}