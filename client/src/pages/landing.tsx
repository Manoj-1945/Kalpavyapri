import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValuePropositions from "@/components/ValuePropositions";
import AIFeatures from "@/components/AIFeatures";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <ValuePropositions />
      <AIFeatures />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <Footer />
      <ThemeToggle />
    </div>
  );
}
