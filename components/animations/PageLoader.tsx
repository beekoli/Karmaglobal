'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            document.body.style.overflow = 'unset';
          }, 400);
          return 100;
        }
        // Increment progress faster at the beginning and slower at the end
        const diff = Math.random() * 15;
        return Math.min(prev + diff, 100);
      });
    }, 100);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%',
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0A0F] text-white"
        >
          <div className="w-full max-w-md px-6 text-center">
            {/* Logo Area */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex flex-col items-center"
            >
              <div className="relative flex items-center justify-center">
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] opacity-30 blur-xl animate-pulse-slow"></div>
                <span className="relative font-display text-4xl font-extrabold tracking-tight">
                  KARMA<span className="text-gradient-purple-cyan font-light">GLOBALS</span>
                </span>
              </div>
              <span className="mt-2 text-xs font-medium tracking-[0.3em] text-[#9999BB] uppercase">
                Digital Technology
              </span>
            </motion.div>

            {/* Progress Bar & Percentage */}
            <div className="relative mt-12">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold tracking-wider text-[#9999BB] uppercase">
                  Initializing Experience
                </span>
                <span className="font-display text-sm font-bold text-[#00D4FF]">
                  {Math.round(progress)}%
                </span>
              </div>
              
              {/* Outer Bar */}
              <div className="h-[2px] w-full overflow-hidden bg-white/10 rounded-full">
                {/* Inner Fill */}
                <motion.div
                  className="h-full bg-gradient-to-r from-[#6C63FF] via-[#00D4FF] to-[#FF6B35]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Sub-text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-center text-xs text-[#9999BB]"
            >
              Data-Driven. AI-Powered. Results-Obsessed.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
