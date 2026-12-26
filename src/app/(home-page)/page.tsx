import { BentoFeatures } from "@/components/landing/BentoFeatures";
import { Footer } from "@/components/landing/Footer";
import { FooterCTA } from "@/components/landing/FooterCTA";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navbar } from "@/components/landing/Navbar";
import { OutcomesSection } from "@/components/landing/OutcomesSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { ProductPreview } from "@/components/landing/ProductPreview";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BentoFeatures />
        <ProductPreview />
        <HowItWorks />
        <OutcomesSection />
        <PricingSection />
        <FooterCTA />
      </main>
      <Footer />
    </>
  );
}
