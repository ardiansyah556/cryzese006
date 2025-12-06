import { Button } from "@/components/ui/button";

/**
 * CTASection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Large centered call-to-action segment with multiple CTAs
 */
export default function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container max-w-4xl mx-auto px-4 text-center">
        {/* Main Headline */}
        <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
          Join the Movement for Transparent and Ethical AI
        </h2>

        {/* Subheadline */}
        <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Become part of the Cryzese community and help build the future of accountable AI
          infrastructure on blockchain.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a href="https://t.me/cryzese_official" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
            >
              Join Telegram
            </Button>
          </a>
          <a href="https://x.com/cryzese" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 w-full sm:w-auto"
            >
              Follow on X
            </Button>
          </a>
          <a href="#whitepaper" className="inline-block w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent/10 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 w-full sm:w-auto"
            >
              Download Whitepaper
            </Button>
          </a>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
          <p className="text-foreground/70 mb-4">
            <span className="font-semibold text-primary">Token Launch:</span> Q1 2026
          </p>
          <p className="text-foreground/70">
            <span className="font-semibold text-primary">Network:</span> BNB Chain (BEP-20)
          </p>
        </div>
      </div>
    </section>
  );
}
