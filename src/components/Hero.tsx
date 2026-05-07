export function Hero() {
  return (
    <section id="home" className="relative w-full h-screen flex items-center overflow-hidden">
      {/* Background with Red Gradient Overlay */}
      <div className="absolute inset-0 bg-dark z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent mix-blend-overlay"></div>
        {/* Optional: Add a subtle texture or noise pattern here if desired */}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="inline-block px-4 py-1 rounded-full border border-brand/50 bg-brand/10 text-brand text-xs font-bold tracking-widest uppercase animate-pulse">
            New 2025 Lineup
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading leading-none drop-shadow-xl">
            <span className="text-yellow-400">DRIVE THE</span> <span className="text-brand">FUTURE</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 font-light max-w-lg">
            IMR — Engineered for Dominance. Experience the pinnacle of automotive luxury and performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#models" 
              className="px-8 py-4 bg-brand text-white font-bold tracking-wider uppercase text-sm hover:bg-red-700 transition-colors text-center"
            >
              Explore Models
            </a>
            <a 
              href="#film" 
              className="px-8 py-4 border border-white text-white font-bold tracking-wider uppercase text-sm hover:bg-white hover:text-dark transition-colors text-center"
            >
              Watch Film
            </a>
          </div>
        </div>

        {/* Right Content - Car Image */}
        <div className="hidden lg:block relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {/* We use a stunning placeholder car image, potentially a side profile with transparent background or integrated beautifully into the dark background */}
          <div className="relative w-full h-[500px] flex items-center justify-center">
             <div className="absolute w-[120%] h-[120%] bg-brand/10 rounded-full blur-[100px] -z-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000&ixlib=rb-4.0.3" 
               alt="IMR Concept Car" 
               className="w-full object-cover object-center rounded-xl shadow-2xl brightness-90 contrast-125"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
