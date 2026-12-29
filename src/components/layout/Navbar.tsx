import Link from "next/link";
import Container from "./Container";
import MobileNavigation from "./MobileNavigation";
import NavigationLinks from "./NavigationLinks";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { profile } from "@/content/profile";

export default function Navbar() {
  return (
    <header className="relative border-b border-border">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-background focus:p-3"
      >
        Skip to content
      </a>

      <Container className="flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex flex-col">
          <span className="font-heading text-card font-semibold">{profile.wordmark}</span>
          <span className="font-mono text-meta text-muted">{profile.role}</span>
        </Link>

        <div className="flex items-center gap-4">
          <nav aria-label="Main" className="hidden lg:block">
            <NavigationLinks className="flex gap-8" />
          </nav>
          <ThemeSwitcher />
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}