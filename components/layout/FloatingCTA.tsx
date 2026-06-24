'use client';

import { Phone, MessageSquare } from 'lucide-react';

export default function FloatingCTA() {
  const whatsappNumber = '917379455500';
  const whatsappText = encodeURIComponent("Hi Rahul, I'd like to discuss digital marketing for my business.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
  const phoneUrl = 'tel:+917379455500';

  return (
    <>
      {/* Desktop Floating WhatsApp Button (visible on screens >= lg) */}
      <div className="fixed right-6 bottom-6 z-50 hidden lg:block">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-115 hover:shadow-[0_0_30px_rgba(37,211,102,0.7)]"
          aria-label="Chat on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-1 animate-ping rounded-full bg-[#25D366]/30 opacity-75"></span>
          
          {/* Glowing gradient border */}
          <span className="absolute inset-0 rounded-full border-2 border-white/20 transition-all duration-300 group-hover:border-white/40"></span>
          
          <MessageSquare className="h-7 w-7 fill-white transition-transform duration-300 group-hover:rotate-12" />
        </a>
      </div>

      {/* Mobile Sticky Bar (visible only on mobile/tablet < lg) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0A0A0F]/80 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3">
          {/* Call Button */}
          <a
            href={phoneUrl}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/5 py-3.5 text-center font-display text-sm font-bold text-white border border-white/10 active:scale-95 transition-transform"
          >
            <Phone className="h-4 w-4 text-[#00D4FF]" />
            Call Now
          </a>

          {/* WhatsApp Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-center font-display text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.3)] active:scale-95 transition-transform"
          >
            <MessageSquare className="h-4 w-4 fill-white" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
