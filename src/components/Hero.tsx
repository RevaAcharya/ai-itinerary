'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToSearch = () => {
    document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=3548&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Design Your Dream <br />
            <span className="text-gradient">Journey</span>
          </h1>
          <p className="text-lg md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            AI-crafted itineraries tailored to your pace. Discover the world without the planning stress.
          </p>
        </motion.div>

        <motion.button
          onClick={scrollToSearch}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
        >
          <span className="relative z-10 text-lg">Explore Now</span>
          <ArrowDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-100 to-emerald-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></div>
        </motion.button>
      </div>
    </section>
  );
}
