import Section from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { socialLinks } from "@/content/social-links";

type ContactCTAProps = {
  title?: string;
};

export default function ContactCTA({
  title = "Let's build something meaningful.",
}: ContactCTAProps) {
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
                {title}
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
