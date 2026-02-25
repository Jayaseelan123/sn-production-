import React from 'react';
import { motion } from 'motion/react';
import { Camera, Award, Heart, Star, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-cyan font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 mb-8">Behind the Lens</h1>
          <div className="w-24 h-1 bg-cyan mx-auto" />
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-zinc-900 mb-6">A Passion for Visual Storytelling</h2>
            <p className="text-zinc-600 leading-relaxed mb-6 text-lg">
              Based in the heart of Tamil Nadu, serving Chennai and Trichy, SN Production began with a simple mission: to capture the beauty of the human experience through an artistic lens. We specialize in cinematic weddings and pre-wedding stories that feel like a dream.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-8">
              Our lead photographer and team bring over a decade of experience and a unique cinematic style to every project. Whether it's the rainy romance of "Akila & Chandru" or a vintage drive in a classic Beetle, we turn your moments into timeless masterpieces.
            </p>
            <div className="flex gap-8">
              <div>
                <h4 className="text-2xl font-serif font-bold text-cyan">10+</h4>
                <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Years Experience</p>
              </div>
              <div>
                <h4 className="text-2xl font-serif font-bold text-cyan">500+</h4>
                <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Weddings Captured</p>
              </div>
              <div>
                <h4 className="text-2xl font-serif font-bold text-cyan">15+</h4>
                <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Awards Won</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-[4/5] overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/about1/800/1000"
                alt="Studio"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-zinc-900 text-white px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-cyan font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Values</span>
            <h2 className="text-4xl font-serif font-bold">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 border border-zinc-800 hover:border-cyan transition-colors">
              <div className="w-16 h-16 bg-zinc-800 text-cyan rounded-full flex items-center justify-center mx-auto mb-6">
                <Camera size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Artistic Excellence</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                We strive for perfection in every frame, combining technical mastery with creative intuition.
              </p>
            </div>
            <div className="text-center p-8 border border-zinc-800 hover:border-cyan transition-colors">
              <div className="w-16 h-16 bg-zinc-800 text-cyan rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Authentic Emotion</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                We focus on capturing real, unscripted moments that reflect the true essence of our subjects.
              </p>
            </div>
            <div className="text-center p-8 border border-zinc-800 hover:border-cyan transition-colors">
              <div className="w-16 h-16 bg-zinc-800 text-cyan rounded-full flex items-center justify-center mx-auto mb-6">
                <Star size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Premium Experience</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                From the first consultation to the final delivery, we provide a seamless and professional service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-cyan font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Recognition</span>
            <h2 className="text-4xl font-serif font-bold text-zinc-900">Awards & Experience</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              'Best Wedding Photographer 2023',
              'International Photo Award 2022',
              'Excellence in Portraiture 2021',
              'Creative Vision Award 2020',
              'Top Studios in Chennai',
              'Vogue Wedding Choice 2022',
              'Pre-Wedding Specialist Award',
              'Wedding Film of the Year'
            ].map((award, i) => (
              <div key={i} className="p-6 bg-zinc-50 border border-zinc-100 text-center flex flex-col items-center justify-center gap-4">
                <Award className="text-cyan" size={32} />
                <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-700">{award}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The Team</span>
            <h2 className="text-4xl font-serif font-bold text-zinc-900">Meet the Creatives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Sameer Nair', role: 'Lead Photographer', img: 'https://picsum.photos/seed/team1/600/800' },
              { name: 'Ananya Rao', role: 'Senior Editor', img: 'https://picsum.photos/seed/team2/600/800' },
              { name: 'Vikram Singh', role: 'Cinematographer', img: 'https://picsum.photos/seed/team3/600/800' },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a href="#" className="text-white hover:text-gold transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="text-white hover:text-gold transition-colors"><Facebook size={20} /></a>
                  </div>
                </div>
                <h4 className="text-xl font-serif font-bold mb-1">{member.name}</h4>
                <p className="text-gold text-xs uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
