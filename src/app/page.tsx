'use client';

import { useItineraryStore } from '@/store/useItineraryStore';
import Hero from '@/components/Hero';
import SearchCard from '@/components/SearchCard';
import Loading from '@/components/Loading';
import ItineraryTimeline from '@/components/ItineraryTimeline';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { isLoading, itinerary, error } = useItineraryStore();

  return (
    <main className="min-h-screen bg-background relative selection:bg-emerald-500/30">
      <Hero />
      <SearchCard />

      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <Loading />
          </motion.div>
        )}

        {error && !isLoading && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl mx-auto mt-8 p-6 glass border-red-500/30 text-center rounded-2xl"
          >
            <p className="text-red-400 font-medium">{error}</p>
          </motion.div>
        )}

        {itinerary && !isLoading && (
          <motion.div
            key="itinerary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <ItineraryTimeline />
          </motion.div>
        )}
      </AnimatePresence>
      
      <footer className="w-full py-8 text-center text-zinc-600 border-t border-white/5 mt-32">
        <p>Crafted by AI, for your perfect trip.</p>
      </footer>
    </main>
  );
}
