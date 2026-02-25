import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Camera } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { cn } from '../lib/utils';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
        scrolled
          ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm'
          : 'bg-transparent py-8'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="relative z-50 flex items-center gap-3 group">
          <Logo size={48} className="transition-all duration-500" />
          <div className="flex flex-col">
            <span className={cn(
              "text-lg md:text-xl font-serif font-bold tracking-tighter transition-colors duration-500",
              scrolled || isOpen ? 'text-zinc-900' : 'text-white'
            )}>
              SN <span className="text-cyan">Production</span>
            </span>
            <div className={cn(
              "h-0.5 bg-cyan transition-all duration-500",
              scrolled || isOpen ? 'w-full' : 'w-0 group-hover:w-full'
            )} />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'relative text-[10px] font-bold tracking-[0.3em] uppercase transition-colors duration-500 group',
                location.pathname === link.href
                  ? 'text-gold'
                  : scrolled ? 'text-zinc-500 hover:text-zinc-900' : 'text-white/70 hover:text-white'
              )}
            >
              {link.label}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-500",
                location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
              )} />
            </Link>
          ))}
          <Link
            to="/contact"
            className={cn(
              'px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 border',
              scrolled
                ? 'bg-zinc-900 text-white border-zinc-900 hover:bg-gold hover:border-gold'
                : 'bg-white text-zinc-900 border-white hover:bg-transparent hover:text-white'
            )}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="text-zinc-900" size={28} />
          ) : (
            <Menu className={scrolled ? 'text-zinc-900' : 'text-white'} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col items-center gap-10">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      "text-3xl font-serif font-bold tracking-tight",
                      location.pathname === link.href ? 'text-gold' : 'text-zinc-900'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.1 + 0.2 }}
              >
                <Link
                  to="/contact"
                  className="mt-4 px-12 py-5 bg-zinc-900 text-white font-bold tracking-widest uppercase text-xs"
                >
                  Book a Session
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
