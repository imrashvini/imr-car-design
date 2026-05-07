import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Models } from './components/Models';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-dark text-white font-body selection:bg-brand selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Models />
        <Features />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}

export default App;
