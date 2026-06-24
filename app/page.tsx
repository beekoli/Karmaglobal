'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Check, 
  Sparkles, 
  Building2, 
  ShoppingBag, 
  ChevronLeft, 
  ChevronRight,
  Star,
  Quote,
  Flame,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

// Custom Components
import InteractiveParticleCanvas from '@/components/animations/InteractiveParticleCanvas';
import StatCounter from '@/components/animations/StatCounter';
import ServiceCard from '@/components/animations/ServiceCard';
import ClientMarquee from '@/components/animations/ClientMarquee';
import { services } from '@/lib/data/services';
import { caseStudies } from '@/lib/data/caseStudies';
import { testimonials } from '@/lib/data/testimonials';

// PR Media Partners Logo List
const MEDIA_PARTNERS = [
  'Times of India', 'News18', 'NDTV', 'ZeeNews', 'Hindustan Times',
  'Global News', 'Forbes India', 'Mid-Day', 'Deccan Chronicle', 'Deccan Herald',
  'Google News', 'Dailyhunt', 'Instant Khabar', 'UCNews', 'News Network'
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <div className="relative overflow-hidden">
      
      {/* ========================================== */}
      {/* SECTION 1: HERO VIEWPORT                  */}
      {/* ========================================== */}
      <section className="relative flex min-h-screen items-center justify-center pt-28 pb-16 overflow-hidden">
        {/* Interactive 2D Canvas Mesh Background */}
        <InteractiveParticleCanvas />

        {/* Ambient Overlay to blend canvas */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent -z-10" />

        <div className="mx-auto max-w-7xl px-6 w-full relative z-10">
          <div className="flex flex-col items-center text-center">
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#6C63FF]/30 bg-[#6C63FF]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#00D4FF]"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
              🤖 AI-Driven Marketing
              <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
              📍 India | Noida
            </motion.div>

            {/* Staggered Heading Reveal (Option A) */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="mt-8 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl light:text-black"
            >
              <motion.span variants={itemVariants} className="block">
                India&apos;s Most Trusted
              </motion.span>
              <motion.span variants={itemVariants} className="block text-gradient-purple-cyan py-1">
                AI-Powered Digital Marketing Agency
              </motion.span>
              <motion.span variants={itemVariants} className="block">
                for Real Estate & E-Commerce
              </motion.span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-6 max-w-3xl text-base leading-relaxed text-[#9999BB] sm:text-lg md:text-xl light:text-[#555577]"
            >
              Partner with Karma Globals to build your digital presence, generate high-quality leads, and accelerate business growth — powered by artificial intelligence and proven performance marketing strategies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href="/contact"
                className="shimmer-button w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-8 py-4 font-display text-base font-bold text-white shadow-[0_4px_20px_rgba(255,107,53,0.4)] transition-transform active:scale-95"
              >
                Get Free Strategy Call
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/case-studies"
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-4 font-display text-base font-bold text-white transition-all hover:bg-white/10 hover:border-white/40 active:scale-95 light:border-black/20 light:text-black light:hover:bg-black/5"
              >
                View Our Work
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Sub-hero Project Ticker */}
        <div className="absolute bottom-0 left-0 right-0 w-full bg-[#111118]/50 py-4 border-y border-white/5 backdrop-blur-sm light:bg-white/50 light:border-black/5">
          <div className="mx-auto max-w-7xl px-6 flex items-center gap-4 overflow-hidden whitespace-nowrap text-xs font-bold tracking-widest text-[#9999BB]/60 uppercase">
            <span className="flex items-center gap-1.5 shrink-0 text-[#FF6B35]">
              <Flame className="h-4 w-4" /> Leading Campaigns:
            </span>
            <div className="animate-pulse flex gap-6">
              <span>Gulshan Dynasty</span> • <span>Godrej Noida</span> • <span>Mahagun Portico</span> • <span>Devika Group</span> • <span>Dunab</span> • <span>Sanfran Group</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 2: TRUST BAR & STATS               */}
      {/* ========================================== */}
      <section className="relative py-24 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-sm font-bold tracking-[0.25em] text-[#9999BB] uppercase light:text-[#555577]">
              Trusted by India&apos;s Leading Real Estate & E-Commerce Brands
            </h2>
          </div>

          {/* Scrolling Marquee */}
          <ClientMarquee />

          {/* 4 Stat Counters Grid */}
          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 rounded-3xl border border-white/10 bg-[#16161F]/50 py-10 px-4 backdrop-blur-sm light:bg-white light:border-black/5 light:shadow-sm">
            <StatCounter value={208} suffix="+" label="Active Campaigns" />
            <StatCounter value={2.5} prefix="" suffix="M+" label="Impressions Generated" />
            <StatCounter value={78} prefix="₹" suffix="L+" label="Ad Spend Managed" />
            <StatCounter value={15} suffix="+" label="Years Combined Experience" />
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 3: WHY CHOOSE US                   */}
      {/* ========================================== */}
      <section className="py-24 bg-[#111118] light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
              Where Strategy Meets Technology
            </h2>
            <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
              We merge deep industry expertise with state-of-the-art artificial intelligence to deliver exceptional performance marketing ROI.
            </p>
          </div>

          {/* 3x2 Grid of Feature Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Building2 className="h-6 w-6" />,
                title: 'Real Estate Specialists',
                desc: 'Deep expertise in residential, luxury & commercial real estate marketing. We know property buyers.'
              },
              {
                icon: <ShoppingBag className="h-6 w-6" />,
                title: 'E-Commerce Growth Engine',
                desc: 'From D2C brands to marketplace giants, we drive traffic, leads and sales at scale.'
              },
              {
                icon: <Sparkles className="h-6 w-6 text-[#00D4FF]" />,
                title: 'AI-First Approach',
                desc: 'Every campaign is powered by AI insights — smarter targeting, lower CPL, higher ROAS.'
              },
              {
                icon: <Flame className="h-6 w-6 text-[#FF6B35]" />,
                title: 'Full-Funnel Marketing',
                desc: 'From awareness to conversion — Meta, Google, SEO, WhatsApp, PR — one agency, one strategy.'
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: 'PR & News Network',
                desc: 'Get your brand featured on Times of India, NDTV, ZeeNews, Forbes, Hindustan Times & more.'
              },
              {
                icon: <Sparkles className="h-6 w-6" />,
                title: 'Omnichannel Presence',
                desc: 'Facebook, Instagram, YouTube, LinkedIn, Twitter, Pinterest, WhatsApp — we manage it all.'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#16161F] p-8 transition-all hover:-translate-y-1 hover:border-[#6C63FF]/30 light:bg-white light:border-black/5 light:hover:shadow-md"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#6C63FF]/10 text-[#6C63FF]">
                  {feature.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-white light:text-black">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 4: SERVICES OVERVIEW              */}
      {/* ========================================== */}
      <section className="py-24 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              Our Services
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
              Everything Your Brand Needs to Dominate Digitally
            </h2>
            <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
              9 core services. One unified strategy. Measurable ROI.
            </p>
          </div>

          {/* 3x3 Service Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                title={service.title}
                iconName={service.iconName}
                description={service.shortDescription}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 5: INDUSTRIES WE SERVE           */}
      {/* ========================================== */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Side: Real Estate */}
          <div className="relative flex flex-col justify-center bg-[#111118] px-8 py-24 sm:px-16 md:px-24 light:bg-[#EEEEF5]">
            {/* Ambient subtle image overlay or background */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-[#111118] opacity-60 -z-10" />
            
            <div className="max-w-xl">
              <span className="font-display text-xs font-bold tracking-[0.2em] text-[#6C63FF] uppercase">
                Specialized Sector
              </span>
              <h3 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl light:text-black">
                Real Estate Developers & Builders
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                We engineer high-performance customer acquisition funnels tailored specifically for residential developments, ultra-luxury high-rises, commercial retail complexes, and international NRI investors.
              </p>
              
              <ul className="mt-8 space-y-3">
                {[
                  'Lead Gen Campaigns for Luxury Properties',
                  'Sold-Out Project Launch Marketing',
                  'Multi-channel Retargeting Funnels',
                  'Cinematic Property Video Ads'
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-[#F0F0FF] light:text-black">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#6C63FF]/25 text-[#6C63FF]">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/services?industry=real-estate"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6C63FF] px-6 py-3.5 font-display text-sm font-bold text-white shadow-lg hover:bg-[#5b52ee] transition-all active:scale-95"
                >
                  Real Estate Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: E-Commerce */}
          <div className="relative flex flex-col justify-center bg-[#16161F] px-8 py-24 sm:px-16 md:px-24 light:bg-white border-l border-white/5 light:border-black/5">
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-[#16161F] opacity-60 -z-10" />
            
            <div className="max-w-xl">
              <span className="font-display text-xs font-bold tracking-[0.2em] text-[#00D4FF] uppercase">
                Specialized Sector
              </span>
              <h3 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl light:text-black">
                E-Commerce & D2C Brands
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                We scale direct-to-consumer digital revenue from initial launch to marketplace leadership. We optimize your store conversions, minimize CAC, and maximize lifetime customer value (LTV).
              </p>
              
              <ul className="mt-8 space-y-3">
                {[
                  'Performance Ads (Meta Advantage+ & Google PMax)',
                  'WhatsApp Automated Checkout Recovery (20%+ Saved)',
                  'Full-scale Amazon, Flipkart & Myntra Management',
                  'High-Converting Store Design & Speed Audits'
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-[#F0F0FF] light:text-black">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#00D4FF]/25 text-[#00D4FF]">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/services?industry=ecommerce"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00D4FF] px-6 py-3.5 font-display text-sm font-bold text-[#0A0A0F] shadow-lg hover:bg-[#00b2d6] transition-all active:scale-95"
                >
                  E-Commerce Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 6: RESULTS & CASE STUDIES PREVIEW  */}
      {/* ========================================== */}
      <section className="py-24 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-3">
                Proven Results
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
                Numbers That Speak for Themselves
              </h2>
            </div>
            <div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#00D4FF] hover:text-white transition-colors light:text-[#6C63FF] light:hover:text-black"
              >
                See All Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Case Studies Carousel Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {caseStudies.slice(0, 3).map((study, idx) => (
              <div 
                key={idx}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#16161F] p-8 transition-all hover:border-[#FF6B35]/30 light:bg-white light:border-black/5 light:hover:shadow-md"
              >
                <span className="text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577]">
                  {study.client} • {study.industry}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors light:text-black light:group-hover:text-[#6C63FF]">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9999BB] line-clamp-3 light:text-[#555577]">
                  {study.summary}
                </p>

                {/* Key Metric Spotlight */}
                <div className="mt-6 rounded-2xl bg-white/2 p-4 border border-white/5 flex flex-col items-center justify-center text-center light:bg-black/2 light:border-black/5">
                  <span className="font-display text-2xl font-black text-[#FF6B35]">
                    {study.metrics[0].value}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold text-[#9999BB] uppercase tracking-wider light:text-[#555577]">
                    {study.metrics[0].label}
                  </span>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between light:border-black/5">
                  <span className="text-xs text-[#9999BB] light:text-[#555577]">
                    Ad Spend: <span className="text-white font-semibold light:text-black">{study.details.spend}</span>
                  </span>
                  <Link
                    href={`/case-studies#${study.slug}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors hover:bg-[#FF6B35] hover:border-[#FF6B35] hover:text-white light:text-black light:border-black/10 light:hover:bg-[#6C63FF] light:hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 7: PR MEDIA PRESENCE              */}
      {/* ========================================== */}
      <section className="py-24 bg-[#111118] light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              Our Media Network
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
              Get Your Brand Featured in India&apos;s Top Publications
            </h2>
            <p className="mt-4 text-sm text-[#9999BB] light:text-[#555577]">
              Through our premium press release distribution network, your brand gets featured across 15+ premium national publications, boosting Google rankings and brand credibility.
            </p>
          </div>

          {/* Media Partners Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {MEDIA_PARTNERS.map((partner, idx) => (
              <div
                key={idx}
                className="flex h-16 items-center justify-center rounded-xl border border-white/5 bg-white/2 px-4 text-center font-display text-[10px] font-extrabold uppercase tracking-widest text-[#9999BB]/50 transition-all hover:border-[#00D4FF]/20 hover:text-white light:border-black/5 light:bg-black/2 light:text-[#555577]/50 light:hover:text-black"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 8: PROCESS (HOW WE WORK)           */}
      {/* ========================================== */}
      <section className="py-24 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              How We Work
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
              From Onboarding to ROI in 4 Steps
            </h2>
          </div>

          {/* Horizontal Timeline */}
          <div className="relative">
            {/* Animated connector line (desktop only) */}
            <div className="absolute top-1/2 left-0 right-0 hidden h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-[#6C63FF] via-[#00D4FF] to-[#FF6B35] opacity-20 md:block" />

            <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-6">
              {[
                { step: '01', title: 'Strategy & Research', desc: 'Audience analysis, competitor research, keyword mapping, and funnel planning.' },
                { step: '02', title: 'Setup & Launch', desc: 'Ad account configurations, landing pages development, and copywriting.' },
                { step: '03', title: 'Optimize & Scale', desc: 'Daily bid adjustments, creative A/B tests, and budget distribution.' },
                { step: '04', title: 'Report & Grow', desc: 'Comprehensive monthly performance analysis, growth audits, and expansion.' }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Timeline Circle */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#16161F] font-display text-xl font-black text-[#00D4FF] transition-all group-hover:scale-110 group-hover:border-[#6C63FF] group-hover:bg-[#6C63FF] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] light:bg-white light:border-black/10 light:text-[#6C63FF]">
                    {item.step}
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors light:text-black light:group-hover:text-[#6C63FF]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#9999BB] max-w-xs light:text-[#555577]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 9: CLIENT LOVE (TESTIMONIALS)      */}
      {/* ========================================== */}
      <section className="py-24 bg-[#111118] light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              Client Love
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
              What Our Clients Say
            </h2>
          </div>

          {/* Testimonial Box */}
          <div className="relative rounded-3xl border border-white/10 bg-[#16161F] p-8 md:p-12 shadow-xl light:bg-white light:border-black/5 light:shadow-md">
            {/* Ambient quotes icon */}
            <Quote className="absolute right-8 top-8 h-16 w-16 text-white/5 pointer-events-none fill-white/2" />
            
            <div className="flex items-center gap-1.5 mb-6 text-[#FF6B35]">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-[#FF6B35] text-[#FF6B35]" />
              ))}
            </div>

            <p className="font-display text-base md:text-lg leading-relaxed text-[#F0F0FF] italic light:text-black">
              &quot;{testimonials[activeTestimonial].quote}&quot;
            </p>

            <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 light:border-black/5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] font-display text-sm font-bold text-white shadow-md">
                  {testimonials[activeTestimonial].avatarInitials}
                </div>
                <div>
                  <span className="block font-display text-base font-extrabold text-white light:text-black">
                    {testimonials[activeTestimonial].name}
                  </span>
                  <span className="block text-xs text-[#9999BB] light:text-[#555577]">
                    {testimonials[activeTestimonial].designation}, <span className="text-white font-semibold light:text-black">{testimonials[activeTestimonial].company}</span>
                  </span>
                </div>
              </div>
              
              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevTestimonial}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9999BB] hover:bg-white/10 hover:text-white transition-colors light:border-black/10 light:text-black"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#9999BB] hover:bg-white/10 hover:text-white transition-colors light:border-black/10 light:text-black"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 10: CTA CALL TO ACTION             */}
      {/* ========================================== */}
      <section className="relative py-24 bg-[#0A0A0F] border-t border-white/5 light:bg-[#F8F8FC] light:border-black/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#6C63FF]/5 via-[#00D4FF]/2 to-transparent -z-10" />
        
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="relative rounded-3xl border border-[#6C63FF]/25 bg-[#16161F]/60 px-8 py-16 backdrop-blur-md md:px-16 md:py-20 light:bg-white light:border-black/5 light:shadow-lg overflow-hidden">
            <div className="absolute -right-24 -top-24 -z-10 h-48 w-48 rounded-full bg-[#6C63FF]/20 blur-3xl" />
            <div className="absolute -left-24 -bottom-24 -z-10 h-48 w-48 rounded-full bg-[#00D4FF]/10 blur-3xl" />

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl light:text-black">
              Ready to 10x Your Digital Growth?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-[#9999BB] light:text-[#555577]">
              Book a free 30-minute digital marketing audit and strategy call. No commitment. Just direct clarity from experts on how to scale your sales.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4">
              <Link
                href="/contact"
                className="shimmer-button w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-10 py-4.5 font-display text-base font-bold text-white shadow-[0_4px_25px_rgba(255,107,53,0.4)] transition-transform active:scale-95"
              >
                Book My Free Strategy Call
                <ArrowRight className="h-5 w-5" />
              </Link>
              
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 text-xs font-semibold text-[#9999BB] light:text-[#555577]">
                <span>📞 Call: +91-7379455500</span>
                <span className="hidden sm:inline">•</span>
                <span>✉ Email: rahul@karmaglobals.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
