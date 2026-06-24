'use client';

import Link from 'next/link';
import { ArrowRight, Star, Target, Compass, Users } from 'lucide-react';
import { motion } from 'framer-motion';

// Components
import StatCounter from '@/components/animations/StatCounter';

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden pt-24">
      {/* Ambient background glows */}
      <div className="absolute top-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/10 blur-3xl" />
      <div className="absolute bottom-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* ========================================== */}
      {/* HERO SECTION WITH FOUNDER BIO             */}
      {/* ========================================== */}
      <section className="py-20 bg-[#0A0A0F] light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column: Visual representation of Founder */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border border-[#6C63FF]/30 bg-[#16161F] p-8 flex flex-col justify-between shadow-2xl light:bg-white light:border-black/10">
                {/* Decorative particles inside founder card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#6C63FF]/10 via-transparent to-transparent pointer-events-none" />
                
                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6C63FF]/10 text-[#6C63FF]">
                    <Target className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-[#00D4FF] uppercase">
                    Founder Profile
                  </span>
                </div>

                {/* Typographic avatar placeholder */}
                <div className="my-8 text-center">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] font-display text-4xl font-black text-white shadow-xl">
                    RD
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-white light:text-black">
                    Rahul Dubey
                  </h3>
                  <p className="text-xs text-[#9999BB] mt-1 uppercase tracking-widest light:text-[#555577]">
                    Founder & Performance Architect
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 text-center text-xs text-[#9999BB] light:border-black/5 light:text-[#555577]">
                  &quot;Shaping Digital Presence with Intelligent Performance.&quot;
                </div>
              </div>
            </div>

            {/* Right Column: Founder's Story Bio */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
                Our Story
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
                Engineering Growth, <br />
                <span className="text-gradient-purple-cyan">Not Just Running Ads.</span>
              </h1>
              
              <div className="mt-6 space-y-6 text-base leading-relaxed text-[#9999BB] light:text-[#555577]">
                <p>
                  Karma Globals Digital Technology is an AI-driven digital marketing agency founded by Rahul Dubey — a performance marketing expert with deep expertise in real estate and e-commerce. We specialize in helping property developers generate qualified leads at scale and helping D2C brands grow their digital revenue.
                </p>
                <p>
                  From running 200+ campaigns across Meta and Google, managing ₹78L+ in ad spend, to getting brands featured in Times of India, Forbes, and NDTV — we bring enterprise-grade marketing to ambitious Indian brands. Our approach is data-first, AI-augmented, and ROI-obsessed.
                </p>
                <p>
                  We manage your Meta Ads, Google Ads, Taboola campaigns, SEO, social media, WhatsApp marketing, press releases, and more — all under one roof. Whether you&apos;re a real estate developer launching a new project or an e-commerce brand ready to scale, Karma Globals is your complete digital growth partner.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 2: OUR MISSION                    */}
      {/* ========================================== */}
      <section className="py-20 bg-[#111118] light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00D4FF]/10 text-[#00D4FF] mb-6">
            <Compass className="h-6 w-6 animate-spin-slow" />
          </div>
          <h2 className="font-display text-sm font-bold tracking-[0.25em] text-[#9999BB] uppercase mb-3 light:text-[#555577]">
            Our Mission
          </h2>
          <p className="font-display text-2xl font-extrabold leading-relaxed text-white md:text-3xl lg:text-4xl light:text-black">
            &quot;To make <span className="text-gradient-purple-cyan">AI-powered digital marketing</span> accessible for every ambitious brand in India.&quot;
          </p>
          <p className="mt-6 text-sm text-[#9999BB] max-w-2xl mx-auto light:text-[#555577]">
            We bridge the gap between complex machine learning algorithms and real-world commercial sales, bringing institutional-grade strategy to growing companies.
          </p>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 3: MILESTONES TIMELINE            */}
      {/* ========================================== */}
      <section id="story" className="py-24 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-3">
              Milestones
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
              Our Journey of Digital Dominance
            </h2>
          </div>

          {/* Vertical Milestone Timeline */}
          <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12 light:border-black/5">
            {[
              {
                year: '2018',
                title: 'The Consulting Era',
                desc: 'Founder Rahul Dubey begins independent performance marketing consulting, designing highly targeted funnels for local real estate brokers in Noida.'
              },
              {
                year: '2021',
                title: 'Niche Expansion & Specialization',
                desc: 'Narrowed agency focus exclusively to high-yield Real Estate developments and D2C E-Commerce scaling, aligning services with direct commercial ROI.'
              },
              {
                year: '2023',
                title: 'The AI-First Transformation',
                desc: 'Integrated predictive bidding algorithms, custom API pipelines, and automated WhatsApp nurturing chatbots, cutting average CPL for clients by 35%.'
              },
              {
                year: '2025',
                title: 'Consolidation as Karma Globals',
                desc: 'Fully structured as Karma Globals Digital Technology, managing over ₹78L+ in ad budgets and providing national media PR distribution for tier-1 builders.'
              }
            ].map((milestone, idx) => (
              <div key={idx} className="relative pl-8 md:pl-16 group">
                {/* Timeline Dot & Year */}
                <div className="absolute -left-4 md:-left-[100px] top-0 flex items-center gap-4">
                  <div className="hidden md:block font-display text-lg font-black text-[#6C63FF] w-16 text-right">
                    {milestone.year}
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16161F] border border-white/10 text-xs font-bold text-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#0A0A0F] group-hover:shadow-[0_0_15px_rgba(0,212,255,0.4)] transition-all light:bg-white light:border-black/10">
                    ✓
                  </div>
                </div>
                
                {/* Mobile Year Badge */}
                <span className="inline-block md:hidden font-display text-xs font-bold text-[#6C63FF] uppercase mb-1">
                  Year {milestone.year}
                </span>

                <div className="rounded-2xl border border-white/5 bg-[#16161F]/50 p-6 backdrop-blur-sm group-hover:border-white/10 transition-all light:bg-white light:border-black/5">
                  <h3 className="font-display text-lg font-bold text-white light:text-black">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 4: REPEAT STATS                    */}
      {/* ========================================== */}
      <section className="py-20 bg-[#111118] light:bg-[#EEEEF5] border-t border-white/5 light:border-black/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <StatCounter value={208} suffix="+" label="Active Campaigns" />
            <StatCounter value={2.5} suffix="M+" label="Impressions Generated" />
            <StatCounter value={78} prefix="₹" suffix="L+" label="Ad Spend Managed" />
            <StatCounter value={15} suffix="+" label="Years Combined Experience" />
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* SECTION 5: CONTACT CTA                    */}
      {/* ========================================== */}
      <section className="py-24 bg-[#0A0A0F] text-center light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
            Want to Collaborate with Our Founder?
          </h2>
          <p className="mt-4 text-sm text-[#9999BB] light:text-[#555577]">
            Get direct consulting from Rahul Dubey and our senior performance architects to scale your commercial campaigns.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="shimmer-button inline-flex items-center gap-2 rounded-xl px-8 py-4 font-display text-sm font-bold text-white shadow-lg"
            >
              Consult Our Founder
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
