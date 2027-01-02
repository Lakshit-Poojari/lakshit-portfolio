import type { Metadata } from "next";
import { profile } from "@/content/profile";
import AboutHero from "@/features/about/AboutHero";
import PersonalIntroduction from "@/features/about/PersonalIntroduction";
import JourneyTimeline from "@/features/about/JourneyTimeline";
import ExperienceSection from "@/features/about/ExperienceSection";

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
    </main>
  );
}
