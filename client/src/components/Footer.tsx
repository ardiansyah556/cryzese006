/**
 * Footer Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Social icons, logo, copyright, quick links, and chain icon
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-16">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo-cryzese.png"
                alt="Cryzese Logo"
                className="w-12 h-12 rounded-lg"
              />
              <h3 className="text-xl font-bold">Cryzese</h3>
            </div>
            <p className="text-white/70 text-sm">
              The AI Accountability Protocol. Building transparent and ethical AI infrastructure
              on blockchain.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="text-white/70 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#problem" className="text-white/70 hover:text-white transition-colors">
                  Problem
                </a>
              </li>
              <li>
                <a href="#solution" className="text-white/70 hover:text-white transition-colors">
                  Solution
                </a>
              </li>
              <li>
                <a href="#tokenomics" className="text-white/70 hover:text-white transition-colors">
                  Tokenomics
                </a>
              </li>
              <li>
                <a href="#roadmap" className="text-white/70 hover:text-white transition-colors">
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#whitepaper"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Whitepaper
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/cryzese_official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/cryzese"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://www.cryzese.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Official Website
                </a>
              </li>
            </ul>
          </div>

          {/* Network Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Network</h4>
            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🔗</span>
                <span className="font-semibold">BNB Chain</span>
              </div>
              <p className="text-white/70 text-sm mb-3">BEP-20 Token Standard</p>
              <p className="text-white/70 text-sm">
                <span className="font-semibold">Ticker:</span> $CRZ
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="https://t.me/cryzese_official"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              title="Telegram"
            >
              <span className="text-lg">📱</span>
            </a>
            <a
              href="https://x.com/cryzese"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              title="Twitter / X"
            >
              <span className="text-lg">𝕏</span>
            </a>
            <a
              href="https://www.cryzese.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              title="Website"
            >
              <span className="text-lg">🌐</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-white/60 text-sm">
            <p>© {currentYear} Cryzese Protocol. All rights reserved.</p>
            <p className="mt-2">
              Built with transparency and accountability for the Web3 community.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
