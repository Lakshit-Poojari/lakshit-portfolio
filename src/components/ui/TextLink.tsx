import Link from "next/link";
import type { ReactNode } from "react";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function SmartLink({ href, children, className }: LinkProps) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  if (href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function TextLink({ className = "", ...props }: LinkProps) {
  return (
    <SmartLink
      className={`underline underline-offset-4 transition-colors duration-200 hover:text-accent ${className}`}
      {...props}
    />
  );
}