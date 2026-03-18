'use client';

import { motion } from 'framer-motion';
import { Plane, Luggage } from 'lucide-react';

export default function Loading() {
  return (
    <div className="w-full py-32 flex flex-col items-center justify-center min-h-[50vh]">
      <div className="relative w-32 h-32 mb-8">
        {/* Animated circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/30"
        />
        
        {/* Plane flying around */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-emerald-400 rotate-90">
            <Plane className="w-8 h-8 fill-emerald-400/20" />
          </div>
        </motion.div>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, -5, 5, 0]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Luggage className="w-12 h-12 text-blue-400" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <h3 className="text-2xl font-semibold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Packing your bags...
        </h3>
        <p className="text-zinc-400 max-w-sm">
          Our AI travel concierges are scouring the globe to curate your perfect itinerary. This will just take a moment.
        </p>

        {/* Animated dots */}
        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 rounded-full bg-blue-500/50"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
