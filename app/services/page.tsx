'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, ArrowRight, HelpCircle } from 'lucide-react';
import * as Icons from 'lucide-react';

// Data
import { services, Service } from '@/lib/data/services';

function ServicesContent() {
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<'all' | 'real-estate' | 'ecommerce'>('all');

  // Handle URL query parameters for industry filters
  useEffect(() => {
    const industryParam = searchParams.get('industry');
    if (industryParam === 'real-estate') {
      setFilter('real-estate');
    } else if (industryParam === 'ecommerce') {
      setFilter('ecommerce');
    } else {
      setFilter('all');
    }
  }, [searchParams]);

  // Filter services based on targetAudience keywords or custom rules
  const filteredServices = services.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'real-estate') {
      return service.targetAudience.toLowerCase().includes('real estate') || service.targetAudience.toLowerCase().includes('property');
    }
    if (filter === 'ecommerce') {
      return service.targetAudience.toLowerCase().includes('ecommerce') || service.targetAudience.toLowerCase().includes('d2c') || service.targetAudience.toLowerCase().includes('stores');
    }
    return true;
  });

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* Hero Header */}
      <section className="py-20 bg-[#0A0A0F] text-center light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-3xl px-6">
          <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
            Our Services
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
            Enterprise-Grade Marketing <br />
            <span className="text-gradient-purple-cyan">Engineered for Massive ROI.</span>
          </h1>
          <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
            9 core specialized services. One unified performance strategy. Powered by AI, measured by closed revenue.
          </p>

          {/* Industry Filter Buttons */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'real-estate', label: 'Real Estate Specials' },
              { id: 'ecommerce', label: 'E-Commerce & D2C' }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`rounded-xl border px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${
                  filter === btn.id
                    ? 'border-[#6C63FF] bg-[#6C63FF]/10 text-white light:text-[#6C63FF] light:bg-[#6C63FF]/5'
                    : 'border-white/10 bg-white/2 text-[#9999BB] hover:border-white/20 hover:text-white light:border-black/5 light:bg-black/2 light:text-[#555577]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="py-16 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-5xl px-6 space-y-12">
          {filteredServices.map((service: Service, index: number) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const IconComponent = (Icons as any)[service.iconName] || HelpCircle;
            
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="group relative rounded-3xl border border-white/10 bg-[#16161F]/80 p-8 shadow-xl backdrop-blur-sm transition-all hover:border-[#6C63FF]/25 light:bg-white light:border-black/5 light:shadow-md"
              >
                {/* Visual Glow Spotlight */}
                <div className="absolute -right-12 -top-12 -z-10 h-32 w-32 rounded-full bg-[#6C63FF]/5 blur-2xl group-hover:bg-[#6C63FF]/10 transition-all" />

                <div className="flex flex-col md:flex-row gap-8">
                  {/* Left Column: Icon & Title */}
                  <div className="md:w-1/3 shrink-0">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] mb-6 group-hover:bg-gradient-to-r group-hover:from-[#6C63FF] group-hover:to-[#00D4FF] group-hover:text-white transition-all duration-300">
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-white light:text-black">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-xs font-semibold text-[#00D4FF] uppercase tracking-wider">
                      Ideal For:
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                      {service.targetAudience}
                    </p>
                  </div>

                  {/* Right Column: Description & Checklist */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                        {service.description}
                      </p>
                      
                      <h3 className="mt-6 text-xs font-bold tracking-wider text-white uppercase light:text-black">
                        What&apos;s Included:
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.details.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#9999BB] light:text-[#555577]">
                            <Check className="h-4 w-4 shrink-0 text-[#6C63FF] mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 light:border-black/5">
                      <div className="flex flex-wrap gap-2">
                        {service.features?.map((feat, fIdx) => (
                          <span 
                            key={fIdx}
                            className="inline-block rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase light:bg-black/5 light:text-black"
                          >
                            {feat.title}
                          </span>
                        ))}
                      </div>
                      
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6C63FF] px-5 py-3 font-display text-xs font-bold text-white shadow-md hover:bg-[#5b52ee] transition-all active:scale-95"
                      >
                        Inquire About Service
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Consultation Section */}
      <section className="py-20 bg-[#111118] text-center light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
            Not Sure Which Services You Need?
          </h2>
          <p className="mt-4 text-sm text-[#9999BB] light:text-[#555577]">
            We help you map your marketing channels and build a custom omnichannel strategy based on your business type, scale, and targets.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="shimmer-button inline-flex items-center gap-2 rounded-xl px-8 py-4 font-display text-sm font-bold text-white shadow-lg"
            >
              Request Custom Strategy Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center text-white">
        Loading Services...
      </div>
    }>
      <ServicesContent />
    </Suspense>
  );
}
