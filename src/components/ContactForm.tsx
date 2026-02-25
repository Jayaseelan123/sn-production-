import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('success'), 1500);
  };

  if (status === 'success') {
    return (
      <div className="bg-zinc-50 p-12 text-center">
        <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center mx-auto mb-6">
          <Send size={24} />
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4">Message Sent!</h3>
        <p className="text-zinc-600 mb-8">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="text-gold font-bold tracking-widest uppercase text-xs border-b border-gold pb-1"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Full Name</label>
          <input
            required
            type="text"
            className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-gold outline-none transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Email Address</label>
          <input
            required
            type="email"
            className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-gold outline-none transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Phone Number</label>
          <input
            type="tel"
            className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-gold outline-none transition-colors"
            placeholder="+91 98765 43210"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Service Type</label>
          <select className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-gold outline-none transition-colors appearance-none">
            <option>Wedding Photography</option>
            <option>Portrait Session</option>
            <option>Event Coverage</option>
            <option>Commercial Shoot</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Your Message</label>
        <textarea
          required
          rows={5}
          className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-gold outline-none transition-colors resize-none"
          placeholder="Tell us about your project..."
        />
      </div>

      <button
        disabled={status === 'sending'}
        className="w-full bg-zinc-900 text-white py-4 font-bold tracking-widest uppercase text-xs hover:bg-gold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
