import React from 'react';
import Gallery from '../components/Gallery';

export default function Portfolio() {
  return (
    <div className="pt-32 pb-24">
      <section className="px-6 mb-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-cyan font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Work</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 mb-8">Visual Portfolio</h1>
          <p className="max-w-2xl mx-auto text-zinc-500 leading-relaxed">
            Explore our collection of curated moments, from cinematic pre-weddings to artistic portraits and soulful wedding films.
          </p>
          <div className="w-24 h-1 bg-cyan mx-auto mt-12" />
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <Gallery />
        </div>
      </section>

      {/* Instagram Feed Teaser */}
      <section className="pt-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Follow Our Journey</h3>
          <a href="#" className="text-cyan font-bold tracking-widest uppercase text-xs hover:text-zinc-900 transition-colors">
            @snproduction_official
          </a>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mt-12">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/insta${i}/400/400`}
                  alt="Instagram"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
