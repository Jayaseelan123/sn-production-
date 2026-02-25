import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=1920',
    title: 'Rain becomes more beautiful when I am with you',
    subtitle: 'Cinematic Pre-Wedding Stories',
  },
  {
    image: 'https://images.unsplash.com/photo-1610136649349-0f646f318053?auto=format&fit=crop&q=80&w=1920',
    title: 'Vintage Ride, Eternal Love',
    subtitle: 'Classic & Timeless Aesthetics',
  },
  {
    image: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&q=80&w=1920',
    title: 'Your Love Story, Our Artistic Vision',
    subtitle: 'Professional Photography in Chennai & Trichy',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src={SLIDES[current].image}
            alt={SLIDES[current].title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-5xl"
        >
          <motion.span
            key={`subtitle-${current}`}
            initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.4em' }}
            transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
            className="text-cyan font-medium uppercase text-xs md:text-sm mb-8 block"
          >
            {SLIDES[current].subtitle}
          </motion.span>

          <motion.h1
            key={`title-${current}`}
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
            className="text-white text-5xl md:text-8xl lg:text-9xl font-serif font-bold mb-12 leading-[0.9] tracking-tighter"
          >
            {SLIDES[current].title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link
              to="/portfolio"
              className="group relative px-12 py-5 bg-white text-zinc-900 font-bold tracking-widest uppercase text-xs overflow-hidden transition-all"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">View Portfolio</span>
              <div className="absolute inset-0 bg-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </Link>
            <Link
              to="/contact"
              className="group relative px-12 py-5 border border-white text-white font-bold tracking-widest uppercase text-xs overflow-hidden transition-all"
            >
              <span className="relative z-10 group-hover:text-zinc-900 transition-colors duration-500">Book a Session</span>
              <div className="absolute inset-0 bg-white -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-cyan/30 w-full z-30">
        <motion.div
          key={current}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 8, ease: 'linear' }}
          className="h-full bg-cyan"
        />
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 right-12 z-40 hidden md:flex items-center gap-6">
        <button onClick={prev} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-zinc-900 transition-all">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-zinc-900 transition-all">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}

