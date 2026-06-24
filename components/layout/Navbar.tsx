'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const pathname = usePathname();

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle theme load and toggle
  useEffect(() => {
    const savedTheme = localStorage.getItem('karma_theme') as 'dark' | 'light' | null;
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.add('light');
    } else {
      setTheme('dark');
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
      document.documentElement.classList.add('light');
      localStorage.setItem('karma_theme', 'light');
    } else {
      setTheme('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('karma_theme', 'dark');
    }
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[990] w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-[#0A0A0F]/80 py-4 shadow-lg backdrop-blur-md light:bg-white/80 light:border-black/5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link 
          href="/" 
          onClick={closeMenu}
          className="group relative z-[1000] flex flex-col items-start"
        >
          <span className="font-display text-xl font-black tracking-wider text-white light:text-black transition-colors group-hover:text-[#00D4FF]">
            KARMA<span className="text-[#6C63FF] font-light">GLOBALS</span>
          </span>
          <span className="text-[9px] font-semibold tracking-[0.25em] text-[#9999BB] uppercase transition-colors group-hover:text-white light:group-hover:text-black">
            Digital Technology
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-display text-sm font-medium tracking-wide transition-colors hover:text-white light:hover:text-black ${
                  isActive 
                    ? 'text-white font-semibold light:text-black' 
                    : 'text-[#9999BB] light:text-[#555577]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 h-[2px] w-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons (Theme Toggle + CTA) */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9999BB] transition-all hover:bg-white/10 hover:text-white light:border-black/5 light:bg-black/5 light:text-black/60 light:hover:text-black"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="shimmer-button flex items-center gap-2 rounded-xl px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_4px_15px_rgba(255,107,53,0.3)] transition-transform active:scale-95"
          >
            Free Strategy Call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9999BB] transition-all light:border-black/5 light:bg-black/5 light:text-black/60"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-[1000] flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white light:border-black/5 light:bg-black/5 light:text-black"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[980] flex h-screen w-screen flex-col bg-[#0A0A0F] px-6 pt-28 text-white"
          >
            {/* Ambient Background Glow inside Mobile Menu */}
            <div className="absolute top-1/4 right-0 h-72 w-72 rounded-full bg-[#6C63FF]/15 blur-3xl" />
            <div className="absolute bottom-1/4 left-0 h-72 w-72 rounded-full bg-[#00D4FF]/10 blur-3xl" />

            <nav className="relative flex flex-col gap-6 text-center">
              {NAV_ITEMS.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={item.href}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className={`font-display text-2xl font-bold tracking-wide transition-colors ${
                        isActive 
                          ? 'text-gradient-purple-cyan' 
                          : 'text-[#9999BB] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_ITEMS.length * 0.05 }}
              className="relative mt-12 flex flex-col gap-4 items-center"
            >
              <Link
                href="/contact"
                onClick={closeMenu}
                className="shimmer-button w-full max-w-sm rounded-xl py-4 text-center font-display text-base font-bold text-white shadow-[0_4px_15px_rgba(255,107,53,0.3)]"
              >
                Free Strategy Call
              </Link>
              <div className="mt-6 text-center text-xs text-[#9999BB] space-y-1">
                <p>📞 +91-7379455500 | +91-6387039338</p>
                <p>✉ rahul@karmaglobals.com</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
