import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
};

export default function Eyebrow({ children }: EyebrowProps) {
  return <p className="font-mono text-meta text-accent">{children}</p>;
}