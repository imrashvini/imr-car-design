export interface Car {
  id: number;
  name: string;
  tagline: string;
  image: string;
  specs: {
    engine: string;
    hp: number;
    acceleration: string;
  };
}

export const cars: Car[] = [
  {
    id: 1,
    name: "IMR Phantom X",
    tagline: "Born to dominate",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800",
    specs: { engine: "V8 Twin Turbo", hp: 650, acceleration: "3.2s" }
  },
  {
    id: 2,
    name: "IMR Spectre GT",
    tagline: "Elegance meets power",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800",
    specs: { engine: "Electric Dual Motor", hp: 720, acceleration: "2.9s" }
  },
  {
    id: 3,
    name: "IMR Apex R",
    tagline: "Track-ready performance",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
    specs: { engine: "V10 Naturally Aspirated", hp: 810, acceleration: "2.7s" }
  },
  {
    id: 4,
    name: "IMR Nexus SUV",
    tagline: "Luxury without limits",
    image: "https://images.unsplash.com/photo-1503376760367-156093836d5a?auto=format&fit=crop&q=80&w=800",
    specs: { engine: "V8 Hybrid", hp: 580, acceleration: "4.1s" }
  }
];
