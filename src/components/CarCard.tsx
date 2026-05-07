import { Car } from '../data/cars';
import { ArrowRight } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <div className="group relative bg-[#111] rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(232,0,29,0.3)]">
      {/* Image Container */}
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10"></div>
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6 relative z-20 -mt-10">
        <h3 className="text-3xl font-heading text-white mb-1">{car.name}</h3>
        <p className="text-brand text-sm tracking-widest uppercase mb-6">{car.tagline}</p>

        {/* Specs Row */}
        <div className="grid grid-cols-3 gap-4 border-y border-gray-800 py-4 mb-6">
          <div className="text-center">
            <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Engine</span>
            <span className="block text-sm text-white font-semibold">{car.specs.engine}</span>
          </div>
          <div className="text-center border-l border-r border-gray-800">
            <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">HP</span>
            <span className="block text-sm text-white font-semibold">{car.specs.hp}</span>
          </div>
          <div className="text-center">
            <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">0-100</span>
            <span className="block text-sm text-white font-semibold">{car.specs.acceleration}</span>
          </div>
        </div>

        {/* Action */}
        <button className="flex items-center text-white hover:text-brand transition-colors text-sm uppercase tracking-wider font-semibold group/btn">
          View Details
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
