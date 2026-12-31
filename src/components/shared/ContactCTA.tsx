import Section from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { socialLinks } from "@/content/social-links";

export default function ContactCTA() {
  const email = socialLinks.find((link) => link.id === "email");

  return (
    <Section
      aria-labelledby="contact-cta-heading"
      className="bg-foreground text-background **:focus-visible:outline-background"
    >
      <h2
        id="contact-cta-heading"
        className="max-w-3xl text-section font-semibold"
      >
        Let&apos;s build something meaningful.
      </h2>
      <div className="mt-8 flex flex-wrap gap-4">
        <ButtonLink href="/contact" variant="inverted">
          Get in touch
        </ButtonLink>
        {email && (
          <ButtonLink href={email.href} variant="invertedOutline">
            Email me
          </ButtonLink>
        )}
      </div>
    </Section>
  );
}