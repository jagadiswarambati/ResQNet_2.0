import { CapabilitiesSection } from "@/components/landing/CapabilitiesSection";
import { CTASection } from "@/components/landing/CTASection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { RoleSection } from "@/components/landing/RoleSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <HeroSection />

      <HowItWorks />
      <RoleSection />
      <CapabilitiesSection />
      <CTASection />
      <Footer />
    </main>
  );
}