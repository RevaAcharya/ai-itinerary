'use client';

import { motion } from 'framer-motion';
import { useItineraryStore } from '@/store/useItineraryStore';
import { Clock, MapPin, DollarSign, Navigation } from 'lucide-react';
import MapPreview from './MapPreview';

export default function ItineraryTimeline() {
  const { itinerary, destination, duration } = useItineraryStore();

  if (!itinerary) return null;

  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-4">Your <span className="text-gradient">{destination || 'Custom'}</span> Itinerary</h2>
        <p className="text-zinc-400 text-lg">{duration} days of incredible experiences curated just for you.</p>
      </motion.div>

      <div className="space-y-12">
        {itinerary.map((day, dayIndex) => (
          <div key={day.day} className="relative">
            {/* Day Header */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="sticky top-4 z-20 mb-8 inline-block"
            >
              <div className="glass px-6 py-3 rounded-full border border-white/10 shadow-xl flex items-center gap-3">
                <span className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-bold px-3 py-1 rounded-full text-sm">
                  Day {day.day}
                </span>
                <span className="font-medium text-white">{day.theme}</span>
              </div>
            </motion.div>

            {/* Day Map Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="w-full h-64 md:h-80 mb-12"
            >
              <MapPreview activities={day.activities} />
            </motion.div>

            {/* Timeline Line */}
            <div className="absolute left-10 md:left-1/2 top-96 bottom-0 w-px bg-gradient-to-b from-blue-500/30 via-emerald-500/30 to-transparent transform -translate-x-1/2" />

            <div className="space-y-8 pl-16 md:pl-0">
              {day.activities.map((activity, actIndex) => {
                const isEven = actIndex % 2 === 0;
                return (
                  <motion.div
                    key={actIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: actIndex * 0.1 }}
                    className={`relative md:w-1/2 ${isEven ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'}`}
                  >
                    {/* Timeline Dot */}
                    <div className={`absolute top-6 left-[-1.5rem] -translate-x-1/2 md:left-auto md:top-6 ${isEven ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'} w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)] z-10`} />
                    {/* Card */}
                    <div className="glass group rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden border border-white/5">
                      {/* Gradient Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                            {activity.location}
                          </h4>
                          <span className="flex items-center gap-1 text-xs font-medium bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30 shrink-0">
                            <DollarSign className="w-3 h-3" />
                            {activity.costEstimate}
                          </span>
                        </div>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                          {activity.description}
                        </p>

                        <div className="flex items-center gap-6 text-xs text-zinc-500 mb-4">
                          <div className="flex items-center gap-1.5 font-medium text-zinc-300">
                            <Clock className="w-4 h-4 text-blue-400" />
                            {activity.time}
                          </div>
                          <div className="flex items-center gap-1.5 font-medium text-zinc-300">
                            <MapPin className="w-4 h-4 text-emerald-400" />
                            {activity.location ? 'Maps Integrated' : 'Location Not Found'}
                          </div>
                        </div>

                        {activity.location && (
                           <a
                             href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(activity.location)}&travelmode=driving&dir_action=navigate`}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-sm font-medium px-4 py-2 rounded-lg border border-emerald-500/20 transition-colors"
                           >
                             <Navigation className="w-4 h-4" />
                             Start Navigation
                           </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
