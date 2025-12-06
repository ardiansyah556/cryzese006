/**
 * ProblemSection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Problem statement with visual illustration and bullet points
 */
export default function ProblemSection() {
  const problems = [
    {
      title: "Centralized AI models operate without transparency",
      description:
        "Proprietary systems make decisions without public visibility or accountability mechanisms.",
    },
    {
      title: "No public auditing of datasets or model logic",
      description:
        "Training data and algorithms remain hidden, preventing independent verification.",
    },
    {
      title: "High risk of algorithmic bias",
      description:
        "Racial, gender, and socioeconomic biases can be propagated at scale without detection.",
    },
    {
      title: "Decisions affecting finance, health, and governance are unverifiable",
      description:
        "Critical decisions lack cryptographic proof and accountability mechanisms.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6">
            The Crisis of AI Black Box Systems
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Current AI infrastructure lacks the transparency and accountability needed for
            responsible deployment at scale.
          </p>
        </div>

        {/* Visual Illustration */}
        <div className="mb-16 flex justify-center">
          <div
            className="w-full max-w-2xl h-80 rounded-2xl shadow-xl overflow-hidden"
            style={{
              backgroundImage: "url('/images/problem-section-bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>

        {/* Problem Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-6">
                <span className="text-white text-xl font-bold">{index + 1}</span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-primary mb-3">{problem.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-foreground/70 mb-4">
            Cryzese solves these challenges with a decentralized accountability layer.
          </p>
        </div>
      </div>
    </section>
  );
}
