import { MapPin, Phone, Mail } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="contact" className="bg-[#111] pt-24 pb-10 border-t border-gray-800">
      <div 
        ref={ref}
        className={`max-w-7xl mx-auto px-6 opacity-0-initial ${isVisible ? 'animate-fade-in-up' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Contact Form */}
          <div>
            <h2 className="text-4xl font-heading text-white mb-8">GET IN <span className="text-brand">TOUCH</span></h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-dark border border-gray-700 rounded-none px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-dark border border-gray-700 rounded-none px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-dark border border-gray-700 rounded-none px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-brand hover:bg-red-700 text-white font-bold py-4 px-8 uppercase tracking-wider transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Company Info */}
          <div className="lg:pl-12 flex flex-col justify-center">
            <h3 className="text-2xl font-heading text-white mb-8">HEADQUARTERS</h3>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start">
                <MapPin className="text-brand mt-1 mr-4 shrink-0" />
                <div>
                  <p className="text-white font-semibold">1 IMR Plaza</p>
                  <p className="text-gray-400">Innovation District, Motor City 90210</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="text-brand mr-4 shrink-0" />
                <p className="text-gray-400">+1 (800) 555-0199</p>
              </div>
              <div className="flex items-center">
                <Mail className="text-brand mr-4 shrink-0" />
                <p className="text-gray-400">contact@imrcompany.com</p>
              </div>
            </div>

            <h3 className="text-xl font-heading text-white mb-6">FOLLOW US</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 bg-dark rounded-full flex items-center justify-center text-white hover:bg-brand transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-12 h-12 bg-dark rounded-full flex items-center justify-center text-white hover:bg-brand transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="w-12 h-12 bg-dark rounded-full flex items-center justify-center text-white hover:bg-brand transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 7.1 2 12 2 12s.5 4.9 2.5 4.9h15c2 0 2.5-4.9 2.5-4.9s.5-4.9-2.5-4.9h-15zm8.5 7.9V9l5 3-5 3z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-3xl font-heading text-brand tracking-widest mb-4 md:mb-0">IMR</p>
          <p className="text-gray-500 text-sm">© 2025 IMR Company. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
