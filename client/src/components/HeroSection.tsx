import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

/**
 * HeroSection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Animated logo, gradient background, CTA buttons, parallax effects
 */
export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [logoRotation, setLogoRotation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const logoInterval = setInterval(() => {
      setLogoRotation((prev) => (prev + 0.5) % 360);
    }, 50);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(logoInterval);
    };
  }, []);

  const parallaxOffset = scrollY * 0.5;

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: "url('/images/hero-bg-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/20 pointer-events-none" />

      {/* Animated background elements */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #1E3A5F, transparent)",
          transform: `translateY(${parallaxOffset * 0.3}px)`,
        }}
      />

      <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center">
        {/* Animated Logo */}
        <div className="mb-12 flex justify-center">
          <div
            className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center"
            style={{
              transform: `rotate(${logoRotation}deg)`,
              transition: "transform 0.1s linear",
            }}
          >
            <img
              src="/images/logo-cryzese.png"
              alt="Cryzese Logo"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight">
          Cryzese
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            The AI Accountability Protocol
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
          Solving the AI Black Box crisis through decentralized transparency and
          cryptographic auditing.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a href="#whitepaper" className="inline-block">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Whitepaper
            </Button>
          </a>
          <a href="https://t.me/cryzese_official" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300"
            >
              Join Telegram
            </Button>
          </a>
          <a href="https://x.com/cryzese" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent/10 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300"
            >
              Follow on X
            </Button>
          </a>
        </div>

        {/* Tagline Strip */}
        <div className="inline-block bg-white/80 backdrop-blur-sm border border-secondary/30 rounded-full px-8 py-4 shadow-lg">
          <p className="text-primary font-semibold text-lg">
            🚀 Mainnet Launch: Q1 2026 — Built on BNB Chain
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <p className="text-primary/60 text-sm font-medium">Scroll to explore</p>
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-primary/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
