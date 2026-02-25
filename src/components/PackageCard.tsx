import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface PackageProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isFeatured?: boolean;
}

export default function PackageCard({ title, price, description, features, isFeatured }: PackageProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "relative p-8 border transition-all duration-500",
        isFeatured 
          ? "bg-zinc-900 border-zinc-900 text-white shadow-2xl scale-105 z-10" 
          : "bg-white border-zinc-100 text-zinc-900 hover:border-gold"
      )}
    >
      {isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
          Most Popular
        </div>
      )}
      
      <div className="mb-8">
        <h3 className="text-2xl font-serif font-bold mb-2">{title}</h3>
        <p className={cn("text-sm mb-6", isFeatured ? "text-zinc-400" : "text-zinc-500")}>
          {description}
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-serif font-bold text-gold">{price}</span>
        </div>
      </div>

      <ul className="space-y-4 mb-10">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3 text-sm">
            <Check size={16} className="text-gold shrink-0" />
            <span className={isFeatured ? "text-zinc-300" : "text-zinc-600"}>{feature}</span>
          </li>
        ))}
      </ul>

      <button className={cn(
        "w-full py-4 text-xs font-bold tracking-widest uppercase transition-all",
        isFeatured 
          ? "bg-gold text-white hover:bg-white hover:text-zinc-900" 
          : "bg-zinc-900 text-white hover:bg-gold"
      )}>
        Book Package
      </button>
    </motion.div>
  );
}
