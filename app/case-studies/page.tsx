'use client';

import { useState } from 'react';
import { Check, MessageSquare, Sparkles, TrendingUp } from 'lucide-react';

// Data
import { caseStudies, CaseStudy } from '@/lib/data/caseStudies';

export default function CaseStudiesPage() {
  const [filter, setFilter] = useState<'all' | 'real-estate' | 'ecommerce'>('all');

  const filteredStudies = caseStudies.filter((study) => {
    if (filter === 'all') return true;
    if (filter === 'real-estate') return study.industry === 'Real Estate';
    if (filter === 'ecommerce') return study.industry === 'E-Commerce';
    return true;
  });

  const getWhatsAppLink = (clientName: string) => {
    const whatsappNumber = '917379455500';
    const message = `Hi Rahul, I'd like to discuss a digital marketing strategy similar to your ${clientName} campaign.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* Hero Header */}
      <section className="py-20 bg-[#0A0A0F] text-center light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-3xl px-6">
          <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-4">
            Proven Results
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
            Data-Driven Performance. <br />
            <span className="text-gradient-orange-gold">Transparent Metrics.</span>
          </h1>
          <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
            Explore how we engineer growth, lower acquisition costs, and maximize ROI across the Indian Real Estate and E-Commerce sectors.
          </p>

          {/* Filters */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {[
              { id: 'all', label: 'All Campaigns' },
              { id: 'real-estate', label: 'Real Estate Campaigns' },
              { id: 'ecommerce', label: 'E-Commerce & D2C' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`rounded-xl border px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${
                  filter === btn.id
                    ? 'border-[#FF6B35] bg-[#FF6B35]/10 text-white light:text-[#FF6B35] light:bg-[#FF6B35]/5'
                    : 'border-white/10 bg-white/2 text-[#9999BB] hover:border-white/20 hover:text-white light:border-black/5 light:bg-black/2 light:text-[#555577]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies detailed cards */}
      <section className="py-16 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-5xl px-6 space-y-16">
          {filteredStudies.map((study: CaseStudy) => (
            <div
              key={study.slug}
              id={study.slug}
              className="group relative rounded-3xl border border-white/10 bg-[#16161F]/80 p-8 shadow-2xl backdrop-blur-sm transition-all hover:border-[#FF6B35]/35 light:bg-white light:border-black/5 light:shadow-lg"
            >
              {/* Top Row: Client Meta & Badges */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#00D4FF]" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#9999BB] light:text-[#555577]">
                    {study.client} • {study.industry}
                  </span>
                </div>
                <span className="inline-block rounded-lg bg-[#FF6B35]/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FF6B35] uppercase">
                  Verified Case Study
                </span>
              </div>

              {/* Title & Summary */}
              <h2 className="font-display text-2xl font-black text-white leading-tight group-hover:text-[#00D4FF] transition-colors light:text-black light:group-hover:text-[#6C63FF] md:text-3xl">
                {study.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                {study.summary}
              </p>

              {/* 4-column performance metrics strip */}
              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-gradient-to-r from-[#6C63FF]/5 to-[#00D4FF]/5 p-6 border border-white/5 md:grid-cols-4 light:from-[#6C63FF]/2 light:to-[#00D4FF]/2 light:border-black/5">
                {[
                  { label: 'Total Ad Spend', value: study.details.spend },
                  { label: 'Total Impressions', value: study.details.impressions },
                  { label: 'Campaign Volume', value: study.details.leadsOrSales },
                  { label: study.industry === 'Real Estate' ? 'Avg. Cost Per Lead' : 'Average ROAS', value: study.details.efficiency, highlight: true }
                ].map((item, idx) => (
                  <div key={idx} className="text-center">
                    <span className="block text-[10px] font-bold text-[#9999BB] uppercase tracking-wider light:text-[#555577] mb-1">
                      {item.label}
                    </span>
                    <span className={`font-display text-lg font-black tracking-tight ${item.highlight ? 'text-[#FF6B35] md:text-xl' : 'text-white light:text-black'}`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution details */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/5 pt-8 md:grid-cols-2 light:border-black/5">
                <div>
                  <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider light:text-black">
                    The Challenge
                  </h4>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider light:text-black">
                    The Solution
                  </h4>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                    {study.solution}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 border-t border-white/5 pt-8 light:border-black/5">
                <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider light:text-black mb-4">
                  Technical Highlights & Implementations
                </h4>
                <ul className="space-y-3">
                  {study.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#9999BB] light:text-[#555577]">
                      <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#6C63FF]/15 text-[#6C63FF] mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between gap-4 light:border-black/5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#00D4FF] uppercase tracking-wider">
                  <Sparkles className="h-4.5 w-4.5 text-[#FF6B35]" />
                  Campaign Results Audited
                </div>
                
                <a
                  href={getWhatsAppLink(study.client)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-display text-xs font-bold text-white shadow-md hover:bg-[#20ba59] transition-all active:scale-95"
                >
                  <MessageSquare className="h-4 w-4 fill-white" />
                  Discuss Similar Strategy
                </a>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Global Consultation Footer */}
      <section className="py-20 bg-[#111118] text-center light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
            Want to Replicate These Results?
          </h2>
          <p className="mt-4 text-sm text-[#9999BB] light:text-[#555577]">
            Schedule your free strategy call and let our engineers audit your current funnels and outline a clear, step-by-step roadmap to scale.
          </p>
          <div className="mt-8">
            <a
              href={getWhatsAppLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-button inline-flex items-center gap-2 rounded-xl px-8 py-4 font-display text-sm font-bold text-white shadow-lg"
            >
              Get Free Custom Audit
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
