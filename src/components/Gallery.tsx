import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_IMAGES } from '../constants';
import { Maximize2 } from 'lucide-react';

export default function Gallery({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof PORTFOLIO_IMAGES[0] | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? PORTFOLIO_IMAGES 
    : PORTFOLIO_IMAGES.filter(img => img.category === activeCategory);

  const displayImages = limit ? filteredImages.slice(0, limit) : filteredImages;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const } }
  };

  return (
    <div className="w-full">
      {!limit && (
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all border ${
                activeCategory === cat 
                  ? 'bg-zinc-900 text-white border-zinc-900' 
                  : 'bg-transparent text-zinc-400 border-zinc-100 hover:border-gold hover:text-zinc-900'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {displayImages.map((img) => (
            <motion.div
              key={img.id}
              layout
              variants={item}
              className="relative aspect-[3/4] group cursor-pointer overflow-hidden bg-zinc-100"
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-zinc-900/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center text-center p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-6 text-gold">
                    <Maximize2 size={20} />
                  </div>
                  <h3 className="text-white font-serif text-2xl mb-2 tracking-tight">{img.title}</h3>
                  <div className="w-8 h-0.5 bg-gold mb-3" />
                  <p className="text-gold/80 text-[10px] font-bold uppercase tracking-[0.3em]">{img.category}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-full left-0 right-0 pt-4 text-center">
                <h3 className="text-white font-serif text-2xl mb-1">{selectedImage.title}</h3>
                <p className="text-gold text-sm uppercase tracking-widest">{selectedImage.category}</p>
              </div>
              <button 
                className="absolute -top-12 right-0 text-white hover:text-gold transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
