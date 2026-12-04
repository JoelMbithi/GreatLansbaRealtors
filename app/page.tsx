
import HeroSection from "@/features/hero/HeroSection";
import IntroSection from "@/features/intro/IntroSection.tsx";
import ListingsPreviewSection from "@/features/listings-preview/ListingsPreviewSection";
import PropertyCategoriesSection from "@/features/property-categories/PropertyCategoriesSection";
import WhyChooseSection from "@/features/why-choose/WhyChooseSection";
 import ClientsSection from "@/features/clients/ClientsSection";
import TestimonialsSection from "@/features/testimonials/TestimonialsSection";
import LocationsSection from "@/features/locations/LocationsSection";
import FinalCtaSection from "@/features/final-cta/FinalCtaSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
     
      <IntroSection/>
      <PropertyCategoriesSection/>
      <ListingsPreviewSection/> 
      <WhyChooseSection />
      <ClientsSection />
      <TestimonialsSection />
      <LocationsSection />
      <FinalCtaSection /> 
    </main>
  );
}