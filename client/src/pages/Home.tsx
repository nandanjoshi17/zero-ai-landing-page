/**
 * Home Page
 * Premium AI landing page with all sections
 */

import { HeroSection } from "@/components/HeroSection";
import { BentoAccordion } from "@/components/BentoAccordion";
import { PricingSection } from "@/components/PricingSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { FAQSection } from "@/components/FAQSection";
import { FooterSection } from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <BentoAccordion />
      <SocialProofSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}
