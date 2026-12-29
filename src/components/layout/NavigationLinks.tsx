"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/config/navigation";

type NavigationLinksProps = {
  className?: string;
  onNavigate?: () => void;
};

export default function NavigationLinks({ className = "", onNavigate }: NavigationLinksProps) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navigationLinks.map(({ label, href }) => {
        const isActive =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex min-h-11 items-center underline-offset-8 transition-colors duration-200 hover:text-foreground ${
                isActive ? "text-foreground underline decoration-accent-decorative" : "text-muted"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}