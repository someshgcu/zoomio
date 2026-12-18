import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import FeaturesBento from "@/components/sections/FeaturesBento";
import SampleTours from "@/components/sections/SampleTours";
import FaqSection from "@/components/sections/FaqSection";
import FooterCta from "@/components/sections/FooterCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturesBento />
      <SampleTours />
      <FaqSection />
      <FooterCta />
    </>
  );
}
