import { Background } from "@/components/landing/background";
import { Features } from "@/components/landing/features";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Languages, RoadmapCta } from "@/components/landing/languages";
import { Navbar } from "@/components/landing/navbar";

export default function HomePage() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Languages />
        <RoadmapCta />
      </main>
      <Footer />
    </>
  );
}
