import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { PopularPackagesSection } from "@/components/sections/popular-packages-section";
import { GalleryPreviewSection } from "@/components/sections/gallery-preview-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CTASection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <PopularPackagesSection />
      <GalleryPreviewSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
