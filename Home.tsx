/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Home Page: Full landing page assembling all luxury sections.
 * Design: Dark noir cinematographic with gold accents.
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PlansSection from "@/components/PlansSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.085 0.005 60)" }}
    >
      <Navbar />
      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      <PlansSection />
      <TestimonialsSection />
      <CTASection />
      <FAQSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
