'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted/declined cookies
    const consent = localStorage.getItem('karma_cookies_consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000); // show after 2 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.getItem('karma_cookies_consent');
    localStorage.setItem('karma_cookies_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('karma_cookies_consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-20 left-4 right-4 z-[999] mx-auto max-w-lg rounded-2xl border border-white/10 bg-[#111118]/90 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md lg:bottom-6 lg:left-6 lg:right-auto lg:mx-0"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C63FF]/10 text-[#6C63FF]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-sm font-bold text-white">
                Cookie Consent & Privacy
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9999BB]">
                We use cookies to optimize your browsing experience, analyze site traffic, and deliver personalized ads. By clicking &quot;Accept&quot;, you consent to our use of cookies.
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              onClick={handleDecline}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#9999BB] hover:text-white transition-colors"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="rounded-lg bg-[#6C63FF] px-4 py-2 text-xs font-semibold text-white shadow-[0_2px_8px_rgba(108,99,255,0.3)] hover:bg-[#5b52ee] transition-colors active:scale-95"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
