'use client';

import { motion } from 'framer-motion';
import { useItineraryStore } from '@/store/useItineraryStore';
import { MapPin, Calendar, Sparkles } from 'lucide-react';

export default function SearchCard() {
  const { destination, duration, setDestination, setDuration, generateItinerary, isLoading } = useItineraryStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim() || !duration) return;
    generateItinerary();
  };

  return (
    <section id="search-section" className="w-full py-20 px-6 flex justify-center relative z-20 -mt-32">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel w-full max-w-4xl rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Subtle decorative glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 mb-8 text-center md:text-left">
          <h2 className="text-3xl font-semibold mb-2">Where to next?</h2>
          <p className="text-zinc-400">Let AI craft the perfect itinerary for your adventure.</p>
        </div>

        <form onSubmit={handleSearch} className="relative z-10 flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="flex-1 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-400 transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="e.g. Paris, Tokyo, London..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              disabled={isLoading}
              className="w-full bg-white/5 border border-white/10 text-white rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-zinc-500 md:text-lg"
              required
            />
          </div>

          <div className="w-full md:w-48 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-400 transition-colors">
              <Calendar className="w-5 h-5" />
            </div>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              disabled={isLoading}
              className="w-full bg-[#141416] bg-opacity-80 border border-white/10 text-white rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all md:text-lg appearance-none cursor-pointer"
            >
              {[...Array(14)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? 'Day' : 'Days'}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading || !destination.trim()}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-medium rounded-2xl shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 md:text-lg"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                Generating <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}><Sparkles className="w-4 h-4" /></motion.span>
              </span>
            ) : (
              <>Craft Itinerary <Sparkles className="w-5 h-5" /></>
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
