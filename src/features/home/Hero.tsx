import Section from "@/components/layout/Section";
import Eyebrow from "@/components/shared/Eyebrow";
import GeometricIllustration from "@/components/shared/GeometricIllustration";
import TechnologyBadge from "@/components/shared/TechnologyBadge";
import { profile } from "@/content/profile";

export default function Hero() {
  const { identity, heroHeading, introduction, currentFocus } = profile;

  return (
    <Section aria-labelledby="hero-heading">
      <div className="grid grid-cols-4 gap-x-grid gap-y-12 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-8">
          <Eyebrow>{identity}</Eyebrow>
          <h1
            id="hero-heading"
            className="mt-4 text-hero font-semibold tracking-tight"
          >
            {heroHeading}
          </h1>
          <p className="mt-6 max-w-prose text-muted">{introduction}</p>
        </div>

        <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:border-l lg:border-border lg:pl-6">
          <GeometricIllustration />

          <dl className="mt-8 space-y-5">
            <div>
              <dt className="font-mono text-meta text-muted">Current focus</dt>
              <dd className="mt-1">{currentFocus.primary}</dd>
            </div>
            <div>
              <dt className="font-mono text-meta text-muted">Working with</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {currentFocus.technologies.map((id) => (
                  <TechnologyBadge key={id} id={id} />
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-meta text-muted">
                Currently exploring
              </dt>
              <dd className="mt-1">
                <ul>
                  {currentFocus.exploring.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}