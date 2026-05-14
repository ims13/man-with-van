import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import ServicesCards from "@/components/home/ServicesCards";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import CoverageAreas from "@/components/home/CoverageAreas";
import FAQ from "@/components/home/FAQ";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesCards />
      <HowItWorks />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <CoverageAreas />
      <FAQ />
      <CTABanner />
    </>
  );
}
