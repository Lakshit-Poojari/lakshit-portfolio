import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { SmartLink } from "./TextLink";

type ButtonVariant = "primary" | "secondary" | "inverted" | "invertedOutline";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-sm border px-5 font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground",
  secondary: "border-border-strong text-foreground hover:border-foreground",
    inverted:
    "border-background bg-background text-foreground hover:bg-transparent hover:text-background",
  invertedOutline:
    "border-background text-background hover:bg-background hover:text-foreground",
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
};

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <SmartLink href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </SmartLink>
  );
}