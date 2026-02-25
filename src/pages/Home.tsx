import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import { ArrowRight, Camera, Award, Users, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />

      {/* Featured Work */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8"
          >
            <div>
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Selected Works</span>
              <h2 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 leading-tight">Artistry in <br />Every Frame</h2>
            </div>
            <Link to="/portfolio" className="group flex items-center gap-4 text-zinc-900 font-bold tracking-widest uppercase text-[10px] hover:text-gold transition-all">
              Explore All Stories <div className="w-12 h-0.5 bg-zinc-900 group-hover:bg-gold group-hover:w-16 transition-all" />
            </Link>
          </motion.div>
          <Gallery limit={4} />
        </div>
      </section>

      {/* Creative About Teaser */}
      <section className="py-32 px-6 bg-zinc-50 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="aspect-[3/4] overflow-hidden shadow-2xl translate-y-12"
              >
                <img 
                  src="https://picsum.photos/seed/rain-collage/800/1000" 
                  alt="Rainy Romance" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 }}
                className="aspect-[3/4] overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://picsum.photos/seed/scooter-collage/800/1000" 
                  alt="Vintage Ride" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute -bottom-10 -right-10 hidden md:block w-72 h-72 bg-zinc-900 p-12 shadow-2xl z-10"
            >
              <div className="border border-gold/30 h-full flex flex-col items-center justify-center text-center">
                <span className="text-5xl font-serif font-bold text-gold mb-2">SN</span>
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/50">Production</span>
              </div>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-6 block">The Vision</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-zinc-900 mb-10 leading-tight">Capturing the <br />Unspoken</h2>
              <p className="text-zinc-500 leading-relaxed mb-10 text-lg font-light">
                "Rain becomes more beautiful when I am with you." We don't just take photos; we preserve feelings. Our cinematic approach ensures that every smile, every tear, and every glance is captured with the depth it deserves.
              </p>
              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <Heart size={20} />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-800">Emotionally Driven</span>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <Camera size={20} />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-800">Cinematic Style</span>
                </div>
              </div>
              <Link to="/about" className="group relative inline-block px-12 py-5 bg-zinc-900 text-white font-bold tracking-widest uppercase text-xs overflow-hidden transition-all">
                <span className="relative z-10">Our Full Story</span>
                <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Width Quote */}
      <section className="py-40 bg-white px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-5xl md:text-8xl font-serif italic text-zinc-900 leading-tight mb-12">
            "Together is a beautiful place to be."
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto" />
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900">What Our Clients Say</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/cta/1920/600" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-zinc-900/90" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Ready to Capture Your Story?</h2>
          <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
            Whether it's your wedding day, a professional portrait, or a special event, we're here to make it unforgettable.
          </p>
          <Link to="/contact" className="inline-block px-12 py-5 bg-gold text-white font-bold tracking-widest uppercase text-sm hover:bg-white hover:text-zinc-900 transition-all">
            Book Your Session Now
          </Link>
        </div>
      </section>
    </div>
  );
}
