import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Services } from "@/components/home/services";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { WhyChoose } from "@/components/home/why-choose";
import { CallToAction } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <PortfolioPreview />
      <WhyChoose />
      <CallToAction />
    </>
  );
}
