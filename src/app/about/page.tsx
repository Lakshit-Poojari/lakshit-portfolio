import type { Metadata } from "next";
import { profile } from "@/content/profile";
import AboutHero from "@/features/about/AboutHero";
import PersonalIntroduction from "@/features/about/PersonalIntroduction";
import JourneyTimeline from "@/features/about/JourneyTimeline";
import ExperienceSection from "@/features/about/ExperienceSection";
import EducationSection from "@/features/about/EducationSection";
import CertificationsSection from "@/features/about/CertificationsSection";
import MindsetGrid from "@/features/about/MindsetGrid";
import CurrentFocus from "@/features/about/CurrentFocus";
import PhilosophyStatement from "@/components/shared/PhilosophyStatement";
import ContactCTA from "@/components/shared/ContactCTA";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: profile.about.introduction,
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <AboutHero />
      <PersonalIntroduction />
      <JourneyTimeline />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <MindsetGrid />
      <CurrentFocus />
      <PhilosophyStatement />
      <ContactCTA title={profile.about.ctaHeading} />
    </main>
  );
}
