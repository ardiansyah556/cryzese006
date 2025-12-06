import { useEffect, useState } from "react";

/**
 * SolutionSection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: 4-stage auditable AI cycle with interactive cards and animations
 */
export default function SolutionSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const stages = [
    {
      number: 1,
      title: "Data Provenance",
      subtitle: "On-chain dataset proof",
      description:
        "Every dataset used to train or refine an AI model is tracked, verified, and accounted for on-chain. Cryptographic hashes establish immutable links to data origins.",
      features: [
        "Hashing and verification",
        "Incentivized ethical data providers",
        "Immutable digital identity for training data",
      ],
      icon: "📊",
    },
    {
      number: 2,
      title: "Model Commitment",
      subtitle: "Executable code hashing",
      description:
        "The AI model's executable code undergoes cryptographic hashing, creating a unique fingerprint. Developers stake tokens to ensure integrity and prevent unauthorized alterations.",
      features: [
        "Immutable algorithm fingerprint",
        "Staking requirement for integrity",
        "Automatic slashing for violations",
      ],
      icon: "🔐",
    },
    {
      number: 3,
      title: "Execution Auditing",
      subtitle: "Real-time cryptographic logging",
      description:
        "All AI decisions are logged with cryptographic signatures, stripped of PII but containing input hashes, model version identifiers, and decision outputs. Immutable on-chain records.",
      features: [
        "Input-output hashing",
        "Time-stamped transactions",
        "Accountability enforced by $CRZ gas fees",
      ],
      icon: "⚡",
    },
    {
      number: 4,
      title: "Decentralized Verification",
      subtitle: "Validator staking",
      description:
        "Community members become validators by staking tokens. They verify execution logs and model commitments, earning rewards for honesty and facing slashing for violations.",
      features: [
        "Randomized auditing",
        "Rewards for honest verification",
        "Slashing for dishonesty",
      ],
      icon: "✓",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            A 4-Stage Auditable AI Cycle
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            The Cryzese Protocol ensures algorithmic integrity through four interconnected stages
            of verification and accountability.
          </p>
        </div>

        {/* Visual Representation */}
        <div className="mb-16 flex justify-center">
          <div
            className="w-full max-w-2xl h-80 rounded-2xl shadow-xl overflow-hidden"
            style={{
              backgroundImage: "url('/images/solution-cycle-bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>

        {/* Stage Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {stages.map((stage, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl border-2 border-gray-100 overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-xl cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Gradient overlay on hover */}
              {hoveredCard === index && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none" />
              )}

              <div className="p-8 relative z-10">
                {/* Stage Number and Icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-2xl font-bold text-white">
                      {stage.number}
                    </div>
                    <div className="text-4xl">{stage.icon}</div>
                  </div>
                </div>

                {/* Title and Subtitle */}
                <h3 className="text-2xl font-bold text-primary mb-2">{stage.title}</h3>
                <p className="text-accent font-semibold mb-4">{stage.subtitle}</p>

                {/* Description */}
                <p className="text-foreground/70 mb-6 leading-relaxed">{stage.description}</p>

                {/* Features */}
                <div className="space-y-3">
                  {stage.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                      </div>
                      <p className="text-foreground/70">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="h-1 bg-gradient-to-r from-primary to-accent" />
            </div>
          ))}
        </div>

        {/* Connection Info */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 border border-primary/10">
          <h3 className="text-2xl font-bold text-primary mb-4">How It Works Together</h3>
          <p className="text-foreground/70 leading-relaxed mb-4">
            These four stages form an interconnected cycle that ensures complete AI accountability.
            Data provenance establishes trust in inputs, model commitment locks algorithm integrity,
            execution auditing creates immutable records, and decentralized verification ensures
            honest enforcement through economic incentives.
          </p>
          <p className="text-foreground/70 leading-relaxed">
            The Cryzese Token ($CRZ) serves as the economic fuel throughout this entire system,
            incentivizing participation, rewarding honest actors, and penalizing dishonesty through
            automated slashing mechanisms.
          </p>
        </div>
      </div>
    </section>
  );
}
