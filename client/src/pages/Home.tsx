import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import TokenomicsSection from "@/components/TokenomicsSection";
import RoadmapSection from "@/components/RoadmapSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

/**
 * Home Page - Cryzese Website
 * Design: Elegant Corporate with Metallic Accents
 * A comprehensive one-page website showcasing the Cryzese AI Accountability Protocol
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Problem Section */}
      <section id="problem">
        <ProblemSection />
      </section>

      {/* Solution Section */}
      <section id="solution">
        <SolutionSection />
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics">
        <TokenomicsSection />
      </section>

      {/* Roadmap Section */}
      <section id="roadmap">
        <RoadmapSection />
      </section>

      {/* CTA Section */}
      <section id="cta">
        <CTASection />
      </section>

      {/* Footer */}
      <Footer />

      {/* Whitepaper Section (placeholder) */}
      <div id="whitepaper" className="py-20 bg-gray-50 text-center">
        <div className="container max-w-4xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-primary mb-4">Whitepaper</h3>
          <p className="text-foreground/70 mb-6">
            The complete Cryzese whitepaper is available for download.
          </p>
          <a
            href="/whitepaper.pdf"
            download
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            Download Whitepaper (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
