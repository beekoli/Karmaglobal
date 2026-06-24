'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send } from 'lucide-react';

export default function ExitIntent() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Only trigger on desktop/mouse devices
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // Check if mouse left the top of the window
      if (e.clientY < 5) {
        const hasSeen = localStorage.getItem('karma_exit_intent_seen');
        if (!hasSeen) {
          setIsOpen(true);
          localStorage.setItem('karma_exit_intent_seen', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);
    }, 800);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#0A0A0F]/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#111118] p-8 shadow-[0_20px_50px_rgba(108,99,255,0.2)] md:p-10"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#6C63FF]/20 blur-3xl" />
            <div className="absolute -left-24 -bottom-24 h-48 w-48 rounded-full bg-[#00D4FF]/10 blur-3xl" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 p-1.5 text-[#9999BB] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white">
                  <Sparkles className="h-6 w-6 animate-pulse" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold text-white md:text-3xl">
                  Wait! Before You Leave...
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9999BB]">
                  Get a <span className="text-white font-semibold">Free 360° Digital Marketing & SEO Audit</span> for your business (worth ₹15,000). We will analyze your website speed, search engine rankings, and ad performance, and send you a custom growth plan.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your business email"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 pr-12 text-sm text-white placeholder-[#9999BB] focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all"
                    />
                    <button
                      type="submit"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-[#6C63FF] p-2 text-white hover:bg-[#5b52ee] transition-colors"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-center text-[#9999BB]/50">
                    🔒 No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative py-8 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00D4FF]/10 text-[#00D4FF]">
                  <Sparkles className="h-8 w-8 animate-bounce" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-white">
                  Audit Requested!
                </h3>
                <p className="mt-3 text-sm text-[#9999BB]">
                  Thank you! Our digital marketing engineers are already analyzing your presence. We will email your custom audit report within 24 hours.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
