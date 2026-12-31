import ContactCTA from "@/components/shared/ContactCTA";
import Approach from "@/features/home/Approach";
import BeyondWork from "@/features/home/BeyondWork";
import Capabilities from "@/features/home/Capabilities";
import Explorations from "@/features/home/Explorations";
import Hero from "@/features/home/Hero";
import Introduction from "@/features/home/Introduction";
import SelectedWork from "@/features/home/SelectedWork";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Introduction />
      <SelectedWork />
      <Approach />
      <Capabilities />
      <Explorations />
      <BeyondWork />
      <ContactCTA />
    </main>
  );
}
