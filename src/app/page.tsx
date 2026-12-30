import Hero from "@/features/home/Hero";
import Introduction from "@/features/home/Introduction";
import SelectedWork from "@/features/home/SelectedWork";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Introduction />
      <SelectedWork />
    </main>
  );
}