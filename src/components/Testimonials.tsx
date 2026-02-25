import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-gold/10">
        <Quote size={120} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="text-center relative z-10"
        >
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
              <Star key={i} size={18} className="fill-gold text-gold" />
            ))}
          </div>
          
          <p className="text-2xl md:text-3xl font-serif italic text-zinc-800 mb-10 leading-relaxed">
            "{TESTIMONIALS[current].content}"
          </p>
          
          <div>
            <h4 className="text-lg font-bold tracking-widest uppercase mb-1">
              {TESTIMONIALS[current].name}
            </h4>
            <p className="text-gold text-xs uppercase tracking-[0.2em]">
              {TESTIMONIALS[current].role}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-6 mt-12">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={next}
          className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
