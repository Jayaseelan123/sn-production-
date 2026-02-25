import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 mb-8">Contact Us</h1>
          <p className="max-w-2xl mx-auto text-zinc-500 leading-relaxed">
            Ready to start your visual journey? Fill out the form below or reach out directly. We'd love to hear from you.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto mt-12" />
        </div>
      </section>

      <section className="px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-50 text-gold flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase mb-1">Our Studio</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      123 Studio Lane, Creative District,<br />Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-50 text-gold flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase mb-1">Phone</h4>
                    <p className="text-zinc-500 text-sm">+91 98765 43210</p>
                    <p className="text-zinc-500 text-sm">+91 22 1234 5678</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-50 text-gold flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase mb-1">Email</h4>
                    <p className="text-zinc-500 text-sm">hello@snproduction.com</p>
                    <p className="text-zinc-500 text-sm">bookings@snproduction.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-50 text-gold flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase mb-1">Working Hours</h4>
                    <p className="text-zinc-500 text-sm">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    <p className="text-zinc-500 text-sm">Sunday: By Appointment Only</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-serif font-bold mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-zinc-900 text-white flex items-center justify-center hover:bg-gold transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-zinc-900 text-white flex items-center justify-center hover:bg-gold transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-zinc-900 text-white flex items-center justify-center hover:bg-gold transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 border border-zinc-100 shadow-sm">
              <h3 className="text-2xl font-serif font-bold mb-8">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="mt-24 px-6">
        <div className="max-w-7xl mx-auto h-[450px] bg-zinc-100 relative overflow-hidden group">
          <img 
            src="https://picsum.photos/seed/map/1200/450?grayscale" 
            alt="Map Placeholder" 
            className="w-full h-full object-cover opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-6 shadow-xl text-center">
              <MapPin className="text-gold mx-auto mb-2" size={32} />
              <h4 className="font-serif font-bold text-lg">Our Studio Location</h4>
              <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">Visit us for a coffee and a chat</p>
              <button className="mt-4 px-6 py-2 bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-gold transition-colors">
                Open in Google Maps
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
