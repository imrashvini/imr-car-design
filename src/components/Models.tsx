import { cars } from '../data/cars';
import { CarCard } from './CarCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Models() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="models" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-heading text-white mb-4">OUR <span className="text-brand">MODELS</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover the perfect synergy of power, elegance, and cutting-edge innovation across our exclusive lineup.
          </p>
        </div>

        <div 
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 opacity-0-initial ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
