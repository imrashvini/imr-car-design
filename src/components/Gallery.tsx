import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const images = [
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1503376760367-156093836d5a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800"
];

export function Gallery() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-heading text-white mb-4">PURE <span className="text-brand">ADRENALINE</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A visual journey through the design and engineering of IMR vehicles.
          </p>
        </div>

        <div 
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 opacity-0-initial ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          {images.map((src, index) => (
            <div 
              key={index}
              className={`relative overflow-hidden group cursor-pointer rounded-lg ${index === 0 || index === 3 ? 'lg:col-span-2' : ''}`}
              onClick={() => setLightboxImg(src)}
            >
              <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/40 transition-colors duration-500 z-10 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500 w-12 h-12" />
              </div>
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-64 md:h-80 object-cover transform transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-110"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4">
          <button 
            className="absolute top-6 right-6 text-white hover:text-brand transition-colors"
            onClick={() => setLightboxImg(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={lightboxImg} 
            alt="Enlarged gallery view" 
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
