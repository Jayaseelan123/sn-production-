import React from 'react';
import PackageCard from '../components/PackageCard';
import FAQ from '../components/FAQ';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Services & Pricing</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 mb-8">Investment</h1>
          <p className="max-w-2xl mx-auto text-zinc-500 leading-relaxed">
            We offer transparent pricing and comprehensive packages tailored to your specific needs. Quality photography is an investment that lasts a lifetime.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto mt-12" />
        </div>
      </section>

      {/* Packages */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <PackageCard
              key={service.id}
              title={service.title}
              price={service.price}
              description={service.description}
              features={service.features}
              isFeatured={i === 0}
            />
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-6 mb-32 overflow-x-auto">
        <div className="max-w-7xl mx-auto min-w-[800px]">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-zinc-900">Package Comparison</h2>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-zinc-900">
                <th className="py-6 text-left font-serif text-xl">Features</th>
                <th className="py-6 text-center font-serif text-xl">Portraits</th>
                <th className="py-6 text-center font-serif text-xl">Events</th>
                <th className="py-6 text-center font-serif text-xl">Weddings</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                ['Coverage Hours', '1 Hour', 'Hourly', '8-12 Hours'],
                ['Photographers', '1', '1-2', '2'],
                ['Digital Gallery', 'Yes', 'Yes', 'Yes'],
                ['Retouched Images', '10', 'All Good', 'All Good'],
                ['Print Release', 'Yes', 'Yes', 'Yes'],
                ['Engagement Session', '-', '-', 'Included'],
                ['Physical Album', 'Optional', 'Optional', 'Included'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-zinc-100">
                  <td className="py-6 font-bold tracking-widest uppercase text-zinc-500 text-[10px]">{row[0]}</td>
                  <td className="py-6 text-center text-zinc-600">{row[1]}</td>
                  <td className="py-6 text-center text-zinc-600">{row[2]}</td>
                  <td className="py-6 text-center text-zinc-600 font-medium text-zinc-900">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 bg-zinc-50 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Common Questions</span>
            <h2 className="text-4xl font-serif font-bold text-zinc-900">Frequently Asked Questions</h2>
          </div>
          <FAQ />
        </div>
      </section>
    </div>
  );
}
