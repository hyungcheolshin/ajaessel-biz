import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import ValueSection from "./components/ValueSection";
import ServiceSection from "./components/ServiceSection";
import ProcessSection from "./components/ProcessSection";
import DifferentiationSection from "./components/DifferentiationSection";
import FounderSection from "./components/FounderSection";
import UseCaseSection from "./components/UseCaseSection";
import PartnershipSection from "./components/PartnershipSection";
import CTASection from "./components/CTASection";
import FooterSection from "./components/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <HeroSection />
      <ProblemSection />
      <ValueSection />
      <ServiceSection />
      <ProcessSection />
      <DifferentiationSection />
      <FounderSection />
      <UseCaseSection />
      <PartnershipSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
