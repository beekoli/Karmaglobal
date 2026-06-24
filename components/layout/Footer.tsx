'use client';

import Link from 'next/link';
import { 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Twitter, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  const whatsappNumber = '917379455500';
  const whatsappText = encodeURIComponent("Hi Rahul, I'd like to discuss digital marketing for my business.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <footer className="relative mt-auto border-t border-white/10 bg-[#0A0A0F] pt-20 pb-10 light:bg-white light:border-black/5">
      {/* Animated gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] w-full bg-gradient-to-r from-[#6C63FF] via-[#00D4FF] to-[#FF6B35] opacity-80" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Column 1: About & Socials */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col items-start">
              <span className="font-display text-xl font-black tracking-wider text-white light:text-black">
                KARMA<span className="text-[#6C63FF] font-light">GLOBALS</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.25em] text-[#9999BB] uppercase">
                Digital Technology
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
              Karma Globals is India&apos;s leading AI-powered performance marketing agency. We engineer high-yield client acquisition funnels for Real Estate and E-Commerce brands.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <Instagram className="h-4 w-4" />, href: 'https://instagram.com/karmaglobals' },
                { icon: <Facebook className="h-4 w-4" />, href: 'https://facebook.com/karmaglobals' },
                { icon: <Linkedin className="h-4 w-4" />, href: 'https://linkedin.com/company/karma-globals-digital-technology' },
                { icon: <Youtube className="h-4 w-4" />, href: 'https://youtube.com/@karmaglobals' },
                { icon: <Twitter className="h-4 w-4" />, href: 'https://twitter.com/karmaglobals' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9999BB] transition-all hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:text-white light:border-black/5 light:bg-black/5 light:text-black/60 light:hover:text-black"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-5">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase light:text-black">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Meta Advertising', href: '/services/meta-advertising' },
                { label: 'Google Ads', href: '/services/google-ads-management' },
                { label: 'Taboola Native Ads', href: '/services/taboola-native-ads' },
                { label: 'Social Media Organic', href: '/services/social-media-management' },
                { label: 'Search Engine SEO', href: '/services/search-engine-optimization' },
                { label: 'News PR & ORM', href: '/services/news-pr-orm' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-1 text-[#9999BB] hover:text-white light:text-[#555577] light:hover:text-black transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#00D4FF]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-5">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase light:text-black">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Our Story', href: '/about#story' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Insights Blog', href: '/blog' },
                { label: 'Frequently Asked', href: '/contact#faqs' },
                { label: 'Contact Us', href: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-1 text-[#9999BB] hover:text-white light:text-[#555577] light:hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info & CTA */}
          <div className="space-y-5">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase light:text-black">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#9999BB] light:text-[#555577]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6C63FF]" />
                <span>Sector 62, Noida, Uttar Pradesh 201301</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                <a href="tel:+917379455500" className="hover:text-white light:hover:text-black transition-colors">
                  +91-7379455500
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#FF6B35]" />
                <a href="mailto:rahul@karmaglobals.com" className="hover:text-white light:hover:text-black transition-colors">
                  rahul@karmaglobals.com
                </a>
              </li>
            </ul>

            {/* Footer WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-center font-display text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.25)] transition-all hover:bg-[#20ba59] active:scale-95"
            >
              <MessageSquare className="h-4 w-4 fill-white" />
              Chat on WhatsApp
            </a>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-[#9999BB] sm:flex-row light:border-black/5 light:text-[#555577]">
          <p>© 2025 Karma Globals Digital Technology. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white light:hover:text-black transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white light:hover:text-black transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
