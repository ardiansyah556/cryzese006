import { useEffect, useState } from "react";

/**
 * RoadmapSection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Vertical timeline with phase milestones and animations
 */
export default function RoadmapSection() {
  const [visiblePhases, setVisiblePhases] = useState<number[]>([]);

  const phases = [
    {
      id: 1,
      title: "Phase 1: Foundation",
      timeframe: "September 2025",
      status: "In Progress",
      milestones: [
        "Finalization of the Whitepaper and Tokenomics structure",
        "Launch of the Testnet Alpha on BNB Chain Testnet",
        "External Security Audit of core Solidity contracts",
      ],
    },
    {
      id: 2,
      title: "Phase 2: Token Launch & Genesis",
      timeframe: "October - December 2025",
      status: "Upcoming",
      milestones: [
        "Finalization of Core Token Contracts (BEP-20)",
        "Lockup of Team/Developer/Reserve tokens (Vesting Initiation)",
        "Launch of the CRYZESE Staking Mechanism for liquidity providers",
        "Token Generation Event (TGE) and Initial liquidity provision on BNB Chain DEXs",
        "Full Community Airdrop & Distribution focused on Testnet users and early adopters",
        "Initial integration partnerships and community expansion programs",
        "Release of the Cryzese Development Blog and early look at the Audit Log Interface",
      ],
    },
    {
      id: 3,
      title: "Phase 3: Mainnet & Core Utility",
      timeframe: "January - June 2026",
      status: "Planned",
      milestones: [
        "Mainnet Beta Launch of the Cryzese Protocol on BNB Chain",
        "Activation of Model Commitment (Stage 3.2) and initial Decentralized Verification (Stage 3.4) for Validators",
        "Integration of Auditing Tools for Execution Logging (Stage 3.3)",
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const phaseId = parseInt(entry.target.getAttribute("data-phase-id") || "0");
            setVisiblePhases((prev) => {
              if (!prev.includes(phaseId)) {
                return [...prev, phaseId];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll("[data-phase-id]");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6">Project Roadmap</h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            A phased, audited approach to ensure security and rapid market adoption.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary transform md:-translate-x-1/2" />

          {/* Phases */}
          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div
                key={phase.id}
                data-phase-id={phase.id}
                className={`relative transition-all duration-700 ${
                  visiblePhases.includes(phase.id)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className={`md:grid md:grid-cols-2 gap-8 ${index % 2 === 1 ? "md:direction-rtl" : ""}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-white border-4 border-primary rounded-full transform md:-translate-x-1/2 -translate-x-1.5 z-10" />

                  {/* Content */}
                  <div className={`pl-12 md:pl-0 ${index % 2 === 1 ? "md:text-right" : ""}`}>
                    <div className="bg-white rounded-xl p-8 border-2 border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-300">
                      {/* Header */}
                      <div className="mb-6">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                          <h3 className="text-2xl md:text-3xl font-bold text-primary">
                            {phase.title}
                          </h3>
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                              phase.status === "In Progress"
                                ? "bg-green-100 text-green-700"
                                : phase.status === "Upcoming"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {phase.status}
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-accent">{phase.timeframe}</p>
                      </div>

                      {/* Milestones */}
                      <div className="space-y-3">
                        {phase.milestones.map((milestone, milestoneIndex) => (
                          <div key={milestoneIndex} className="flex gap-3">
                            <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2" />
                            <p className="text-foreground/70 leading-relaxed">{milestone}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block" />
                </div>
              </div>
            ))}
          </div>

          {/* Final milestone */}
          <div className="relative mt-12 pl-12 md:pl-0 md:text-center">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-8 border-2 border-primary/30">
              <p className="text-2xl md:text-3xl font-bold text-primary">
                🚀 Mainnet Launch: Q1 2026
              </p>
              <p className="text-foreground/70 mt-4">
                Full deployment of the Cryzese Protocol on BNB Chain with complete auditable AI
                cycle functionality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
