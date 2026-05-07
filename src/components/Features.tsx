import { Zap, ShieldCheck, Gem, Cpu, Leaf, Wrench } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: <Zap size={32} className="text-brand" />,
    title: "Unrivaled Performance",
    description: "Aerodynamic perfection meets raw horsepower for breathtaking acceleration."
  },
  {
    icon: <ShieldCheck size={32} className="text-brand" />,
    title: "Advanced Safety",
    description: "Next-gen AI monitoring and reinforced chassis to protect what matters most."
  },
  {
    icon: <Gem size={32} className="text-brand" />,
    title: "Luxury Interior",
    description: "Hand-stitched leather and premium materials crafted for ultimate comfort."
  },
  {
    icon: <Cpu size={32} className="text-brand" />,
    title: "Smart Tech",
    description: "Seamless integration with your digital life and autonomous driving capabilities."
  },
  {
    icon: <Leaf size={32} className="text-brand" />,
    title: "Efficiency",
    description: "Hybrid and electric options delivering maximum range with zero compromise."
  },
  {
    icon: <Wrench size={32} className="text-brand" />,
    title: "10-Year Warranty",
    description: "Peace of mind with our comprehensive global service network."
  }
];

export function Features() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-dark">
      {/* Dot Grid Pattern Background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#E8001D 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-heading text-white mb-4">THE IMR <span className="text-brand">ADVANTAGE</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Every IMR vehicle is built on six core pillars of engineering excellence.
          </p>
        </div>

        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 opacity-0-initial ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-xl bg-[#111] border border-gray-800 hover:border-brand/50 transition-colors duration-300 group"
            >
              <div className="mb-6 p-4 bg-dark inline-block rounded-lg shadow-[0_0_15px_rgba(232,0,29,0.15)] group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-heading text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
