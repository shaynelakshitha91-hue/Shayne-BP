import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { ValueSection } from "@/components/ValueSection";
import { CTASection } from "@/components/CTASection";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-['Inter']">
      <Hero />
      <SocialProof />
      <ValueSection />
      <Testimonials />
      <CTASection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
