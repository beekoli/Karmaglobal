'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, TrendingUp, Zap, MessageSquare } from 'lucide-react';

interface ToastMessage {
  id: number;
  text: string;
  subtext: string;
  iconType: 'sparkle' | 'trend' | 'zap' | 'whatsapp';
}

const TOASTS: ToastMessage[] = [
  {
    id: 1,
    text: "A real estate developer from Noida just booked a strategy call!",
    subtext: "1 minute ago",
    iconType: 'sparkle'
  },
  {
    id: 2,
    text: "An e-commerce brand from Delhi NCR scaled to 4.2x ROAS today!",
    subtext: "15 minutes ago",
    iconType: 'trend'
  },
  {
    id: 3,
    text: "A luxury builder from Gurgaon launched their pre-book campaign!",
    subtext: "2 hours ago",
    iconType: 'zap'
  },
  {
    id: 4,
    text: "D2C brand from Mumbai automated their cart recovery on WhatsApp!",
    subtext: "4 hours ago",
    iconType: 'whatsapp'
  }
];

export default function SocialProofToast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Initial delay before first toast
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 8000); // show after 8 seconds

    // Rotation interval: every 30 seconds, show a new toast
    const rotationInterval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % TOASTS.length);
        setIsVisible(true);
      }, 600); // wait for exit animation to finish before showing next
      
    }, 30000); // 30 seconds

    // Auto-hide current toast after 6 seconds to not clutter screen
    let hideTimer: NodeJS.Timeout;
    if (isVisible) {
      hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, 7000); // hide after 7 seconds, then wait for next interval
    }

    return () => {
      clearTimeout(initialTimer);
      clearInterval(rotationInterval);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const currentToast = TOASTS[currentIndex];

  const getIcon = (type: string) => {
    switch (type) {
      case 'sparkle':
        return <Sparkles className="h-4 w-4 text-[#FF6B35]" />;
      case 'trend':
        return <TrendingUp className="h-4 w-4 text-[#00D4FF]" />;
      case 'zap':
        return <Zap className="h-4 w-4 text-[#6C63FF]" />;
      case 'whatsapp':
        return <MessageSquare className="h-4 w-4 text-[#25D366]" />;
      default:
        return <Sparkles className="h-4 w-4 text-[#FF6B35]" />;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -100, opacity: 0, scale: 0.9 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: -100, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 left-4 z-[998] flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/10 bg-[#16161F]/90 p-4 shadow-[0_10px_25px_rgba(0,0,0,0.4)] backdrop-blur-md lg:bottom-6 lg:left-6"
        >
          {/* Icon */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10">
            {getIcon(currentToast.iconType)}
          </div>

          {/* Content */}
          <div className="flex-1 pr-4">
            <p className="text-xs font-medium leading-relaxed text-white">
              {currentToast.text}
            </p>
            <span className="mt-1 block text-[10px] text-[#9999BB]">
              {currentToast.subtext}
            </span>
          </div>

          {/* Close */}
          <button
            onClick={handleClose}
            className="rounded-md text-[#9999BB] hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
