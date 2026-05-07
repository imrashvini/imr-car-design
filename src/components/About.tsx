import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function About() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-24 bg-[#111] overflow-hidden">
      <div 
        ref={ref}
        className={`max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center opacity-0-initial ${isVisible ? 'animate-fade-in-up' : ''}`}
      >
        {/* Left: Stats */}
        <div className="grid grid-cols-2 gap-8 relative pl-6 border-l-4 border-brand">
          <div>
            <h3 className="text-5xl font-heading text-white">15+</h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest mt-2">Years of Excellence</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading text-white">50K+</h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest mt-2">Drivers Worldwide</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading text-white">30+</h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest mt-2">Design Awards</p>
          </div>
          <div>
            <h3 className="text-5xl font-heading text-brand">100%</h3>
            <p className="text-gray-400 text-sm uppercase tracking-widest mt-2">Pure Adrenaline</p>
          </div>
        </div>

        {/* Right: Brand Story */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-heading text-white">
            THE PURSUIT OF <span className="text-brand">PERFECTION</span>
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            At IMR, we don't just build cars; we engineer emotions. Founded on the belief that driving should be an exhilarating experience, our vehicles combine cutting-edge technology with timeless design. 
          </p>
          <p className="text-gray-400 leading-relaxed">
            Every curve, every piston, and every line of code is meticulously crafted to deliver unmatched performance and uncompromising luxury. Welcome to the future of automotive excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
