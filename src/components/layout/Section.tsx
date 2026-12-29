import type { ComponentPropsWithoutRef } from "react";
import Container from "./Container";

type SectionProps = ComponentPropsWithoutRef<"section">;

export default function Section({ children, className = "", ...props }: SectionProps) {
  return (
    <section className={`py-16 md:py-22 lg:py-30] ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}