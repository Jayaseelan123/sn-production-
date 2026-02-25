import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Camera } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-6 group">
            <Logo size={40} className="bg-white rounded-sm p-1" />
            <span className="text-xl font-serif font-bold tracking-widest uppercase">
              SN Production
            </span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            Preserving your most precious moments with artistic vision and technical excellence. Based in Mumbai, serving worldwide.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-cyan hover:border-cyan transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-cyan hover:border-cyan transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-cyan hover:border-cyan transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 tracking-wider">Quick Links</h4>
          <ul className="space-y-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-zinc-400 hover:text-cyan transition-colors text-sm uppercase tracking-widest">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 tracking-wider">Services</h4>
          <ul className="space-y-4">
            <li><Link to="/services" className="text-zinc-400 hover:text-cyan transition-colors text-sm uppercase tracking-widest">Weddings</Link></li>
            <li><Link to="/services" className="text-zinc-400 hover:text-cyan transition-colors text-sm uppercase tracking-widest">Portraits</Link></li>
            <li><Link to="/services" className="text-zinc-400 hover:text-cyan transition-colors text-sm uppercase tracking-widest">Pre-Wedding</Link></li>
            <li><Link to="/services" className="text-zinc-400 hover:text-cyan transition-colors text-sm uppercase tracking-widest">Cinematic Film</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 tracking-wider">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-zinc-400 text-sm">
              <MapPin size={18} className="text-cyan shrink-0" />
              <span>Chennai & Trichy, Tamil Nadu</span>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Phone size={18} className="text-cyan shrink-0" />
              <span>+91 98424 95795</span>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Mail size={18} className="text-cyan shrink-0" />
              <span>hello@snproduction.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-500 text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} SN Production. All Rights Reserved.
        </p>
        <div className="flex gap-6 text-zinc-500 text-xs uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
