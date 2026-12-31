import Approach from "@/features/home/Approach";
import Capabilities from "@/features/home/Capabilities";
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
    </main>
  );
}