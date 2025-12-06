import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useEffect, useState } from "react";

/**
 * TokenomicsSection Component
 * Design: Elegant Corporate with Metallic Accents
 * Features: Tokenomics distribution chart, allocation details, vesting schedule
 */
export default function TokenomicsSection() {
  const [animatedValues, setAnimatedValues] = useState({
    totalSupply: 0,
    validatorRewards: 0,
    community: 0,
    liquidity: 0,
    treasury: 0,
    team: 0,
    developer: 0,
  });

  const tokenomicsData = [
    { name: "Validator Rewards", value: 35, amount: "19,600,000", color: "#1E3A5F" },
    { name: "Community & Ecosystem", value: 25, amount: "14,000,000", color: "#2E5090" },
    { name: "Liquidity & Exchanges", value: 15, amount: "8,400,000", color: "#3D68B8" },
    { name: "Treasury / DAO Reserve", value: 15, amount: "8,400,000", color: "#4D7FD4" },
    { name: "Core Team & Advisors", value: 9, amount: "5,040,000", color: "#5D96F0" },
    { name: "Developer (Nomos Hex)", value: 1, amount: "560,000", color: "#8AB4F8" },
  ];

  const vestingSchedule = [
    {
      allocation: "Validator Rewards",
      percentage: "35%",
      amount: "19,600,000",
      schedule: "Distributed over 5 years via protocol emissions",
    },
    {
      allocation: "Community & Ecosystem",
      percentage: "25%",
      amount: "14,000,000",
      schedule: "3-year release schedule for data providers, bounties, and grants",
    },
    {
      allocation: "Liquidity & Exchanges",
      percentage: "15%",
      amount: "8,400,000",
      schedule: "50% unlocked at TGE; 50% locked for 12 months",
    },
    {
      allocation: "Treasury / DAO Reserve",
      percentage: "15%",
      amount: "8,400,000",
      schedule: "6-month cliff, 4-year linear release (DAO governance)",
    },
    {
      allocation: "Core Team & Advisors",
      percentage: "9%",
      amount: "5,040,000",
      schedule: "12-month cliff, 3-year linear release",
    },
    {
      allocation: "Developer (Nomos Hex)",
      percentage: "1%",
      amount: "560,000",
      schedule: "18-month cliff, 4-year linear release",
    },
  ];

  // Animate counter values on mount
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    const animateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setAnimatedValues({
        totalSupply: Math.floor(56000000 * progress),
        validatorRewards: Math.floor(19600000 * progress),
        community: Math.floor(14000000 * progress),
        liquidity: Math.floor(8400000 * progress),
        treasury: Math.floor(8400000 * progress),
        team: Math.floor(5040000 * progress),
        developer: Math.floor(560000 * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      }
    };

    animateCounter();
  }, []);

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6">Tokenomics</h2>
          <div className="inline-block bg-white border-2 border-primary rounded-lg px-6 py-3 mb-6">
            <p className="text-2xl font-bold text-primary">
              Total Supply: <span className="text-accent">56,000,000 $CRZ</span>
            </p>
          </div>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            BEP-20 Token Standard on BNB Chain. Deflationary model with slashing burn mechanism.
          </p>
        </div>

        {/* Token Details Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <p className="text-foreground/70 text-sm font-semibold mb-2">NETWORK</p>
            <p className="text-3xl font-bold text-primary">BNB Chain</p>
            <p className="text-foreground/60 text-sm mt-2">EVM Compatible, Ultra-Low Fees</p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <p className="text-foreground/70 text-sm font-semibold mb-2">TOKEN STANDARD</p>
            <p className="text-3xl font-bold text-primary">BEP-20</p>
            <p className="text-foreground/60 text-sm mt-2">Native BNB Chain Standard</p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <p className="text-foreground/70 text-sm font-semibold mb-2">TICKER</p>
            <p className="text-3xl font-bold text-accent">$CRZ</p>
            <p className="text-foreground/60 text-sm mt-2">Cryzese Protocol Token</p>
          </div>
        </div>

        {/* Distribution Chart and Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Pie Chart */}
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md flex flex-col items-center justify-center">
            <h3 className="text-2xl font-bold text-primary mb-8">Token Distribution</h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={tokenomicsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tokenomicsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name, props) => [
                    `${value}% (${props.payload.amount})`,
                    props.payload.name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Allocation Summary */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary mb-6">Allocation Breakdown</h3>
            {tokenomicsData.map((item, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-primary">{item.name}</h4>
                  <span className="text-lg font-bold text-accent">{item.value}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-foreground/70 text-sm">{item.amount} $CRZ</p>
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vesting Schedule */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 border border-primary/10">
          <h3 className="text-2xl font-bold text-primary mb-8">Vesting Schedule</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-primary/20">
                  <th className="text-left py-4 px-4 font-semibold text-primary">Allocation</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">Percentage</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">Amount</th>
                  <th className="text-left py-4 px-4 font-semibold text-primary">Vesting Schedule</th>
                </tr>
              </thead>
              <tbody>
                {vestingSchedule.map((item, index) => (
                  <tr key={index} className="border-b border-primary/10 hover:bg-white/50">
                    <td className="py-4 px-4 text-foreground font-medium">{item.allocation}</td>
                    <td className="py-4 px-4 text-center text-accent font-semibold">
                      {item.percentage}
                    </td>
                    <td className="py-4 px-4 text-center text-foreground/70">{item.amount}</td>
                    <td className="py-4 px-4 text-foreground/70 text-sm">{item.schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Token Utility */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white text-xl font-bold mb-4">
              ⚙️
            </div>
            <h4 className="text-xl font-bold text-primary mb-3">Gas for Auditing</h4>
            <p className="text-foreground/70">
              $CRZ serves as the gas fee for execution logging transactions, monetizing the cost of
              integrity.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white text-xl font-bold mb-4">
              🔒
            </div>
            <h4 className="text-xl font-bold text-primary mb-3">Validator Staking</h4>
            <p className="text-foreground/70">
              Token holders stake $CRZ to become validators and earn rewards for honest verification.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-md">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white text-xl font-bold mb-4">
              🗳️
            </div>
            <h4 className="text-xl font-bold text-primary mb-3">Governance Voting</h4>
            <p className="text-foreground/70">
              $CRZ holders participate in DAO governance and protocol decisions through voting rights.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
