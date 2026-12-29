import Link from "next/link";
import Container from "./Container";
import TextLink from "@/components/ui/TextLink";
import { navigationLinks } from "@/config/navigation";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social-links";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-heading text-card font-semibold">{profile.wordmark}</p>
          <p className="font-mono text-meta text-muted">{profile.role}</p>
          <p className="mt-4 max-w-xs text-muted">{profile.philosophy}</p>
        </div>

        <nav aria-label="Footer">
          <ul>
            {navigationLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul>
          {socialLinks.map(({ id, label, href }) => (
            <li key={id}>
              <TextLink href={href} className="inline-flex min-h-11 items-center">
                {label}
              </TextLink>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="border-t border-border py-6">
        <p className="font-mono text-meta text-muted">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  );
}