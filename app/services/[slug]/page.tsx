import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ArrowRight, HelpCircle, ArrowLeft } from 'lucide-react';
import * as Icons from 'lucide-react';

// Data & Helpers
import { services } from '@/lib/data/services';
import { caseStudies } from '@/lib/data/caseStudies';
import { getServiceSchema } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for the 9 services at build time
export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Generate dedicated SEO metadata for the service page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  
  if (!service) {
    return {
      title: 'Service Not Found | Karma Globals',
    };
  }

  return {
    title: `${service.title} | Karma Globals | AI Digital Marketing India`,
    description: service.description.substring(0, 155),
    alternates: {
      canonical: `https://www.karmaglobals.com/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[service.iconName] || HelpCircle;

  // Filter case studies related to this service or industry
  const relatedCaseStudies = caseStudies.filter((study) => {
    // Basic heuristics: match by industry keywords or specific slugs
    if (service.slug.includes('meta') && study.slug.includes('luxury')) return true;
    if (service.slug.includes('ecommerce') && study.industry === 'E-Commerce') return true;
    if (service.slug.includes('whatsapp') && study.slug.includes('fashion')) return true;
    if (service.slug.includes('google') && study.slug.includes('nri')) return true;
    return false;
  }).slice(0, 2); // show max 2 related cases

  // Get JSON-LD Schema
  const schema = getServiceSchema({
    title: service.title,
    description: service.description,
    slug: service.slug
  });

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Ambient backgrounds */}
      <div className="absolute top-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* Breadcrumbs & Header */}
      <section className="py-12 bg-[#0A0A0F] light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          
          {/* Back button */}
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#9999BB] hover:text-white mb-6 light:text-[#555577] light:hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
                Service Details
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
                {service.title}
              </h1>
            </div>
            
            {/* Big Icon */}
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#6C63FF]/10 text-[#6C63FF] shadow-lg">
              <IconComponent className="h-10 w-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Content Grid */}
      <section className="py-16 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            
            {/* Left Column: Details (8 cols) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Overview */}
              <div className="rounded-3xl border border-white/10 bg-[#16161F]/80 p-8 light:bg-white light:border-black/5">
                <h2 className="font-display text-xl font-bold text-white mb-4 light:text-black">
                  Service Overview
                </h2>
                <p className="text-base leading-relaxed text-[#9999BB] light:text-[#555577]">
                  {service.description}
                </p>
              </div>

              {/* What's Included */}
              <div className="rounded-3xl border border-white/10 bg-[#16161F]/80 p-8 light:bg-white light:border-black/5">
                <h2 className="font-display text-xl font-bold text-white mb-4 light:text-black">
                  What We Deliver
                </h2>
                <ul className="space-y-4">
                  {service.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#9999BB] light:text-[#555577]">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#6C63FF]/25 text-[#6C63FF]">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features (AI-first advantages) */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {service.features.map((feat, idx) => (
                  <div 
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#16161F]/50 p-6 light:bg-white light:border-black/5"
                  >
                    <span className="inline-block rounded-lg bg-[#00D4FF]/15 px-2 py-1 text-[9px] font-extrabold tracking-wider text-[#00D4FF] uppercase mb-3">
                      AI Edge
                    </span>
                    <h3 className="font-display text-sm font-bold text-white light:text-black">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Sticky Widget (4 cols) */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                
                {/* Inquiry Widget */}
                <div className="rounded-3xl border border-[#6C63FF]/30 bg-[#16161F] p-8 text-center light:bg-white light:border-black/10 shadow-lg">
                  <span className="text-xs font-bold tracking-widest text-[#00D4FF] uppercase">
                    Target Profile
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-white light:text-black">
                    Ideal For
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                    {service.targetAudience}
                  </p>
                  
                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="shimmer-button flex w-full items-center justify-center gap-2 rounded-xl py-4 font-display text-sm font-bold text-white shadow-md"
                    >
                      Book Free Consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Localized trust widget */}
                <div className="rounded-3xl border border-white/5 bg-[#16161F]/50 p-6 light:bg-white light:border-black/5 text-center">
                  <span className="text-[10px] font-bold text-[#9999BB] uppercase tracking-wider light:text-[#555577]">
                    Campaign Integrity
                  </span>
                  <p className="mt-2 text-xs text-[#9999BB] light:text-[#555577]">
                    All campaigns are overseen by founder Rahul Dubey. Guaranteed 48-hour onboarding.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Case Studies Section (if any are mapped) */}
      {relatedCaseStudies.length > 0 && (
        <section className="py-24 bg-[#111118] light:bg-[#EEEEF5]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12">
              <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-3">
                Proven Results
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white light:text-black">
                How We Scaled Similar Campaigns
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedCaseStudies.map((study) => (
                <div 
                  key={study.slug}
                  className="rounded-3xl border border-white/10 bg-[#16161F] p-8 light:bg-white light:border-black/5 shadow-md"
                >
                  <span className="text-xs font-bold text-[#9999BB] uppercase light:text-[#555577]">
                    {study.client} • {study.industry}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white light:text-black">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9999BB] line-clamp-2 light:text-[#555577]">
                    {study.summary}
                  </p>
                  
                  <div className="mt-6 flex justify-between items-center bg-white/2 border border-white/5 p-4 rounded-2xl light:bg-black/2 light:border-black/5">
                    <span className="text-xs text-[#9999BB] light:text-[#555577]">
                      Core Metric:
                    </span>
                    <span className="font-display text-lg font-black text-[#FF6B35]">
                      {study.metrics[0].value} ({study.metrics[0].label})
                    </span>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <Link
                      href={`/case-studies#${study.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#00D4FF] uppercase hover:text-white light:text-[#6C63FF]"
                    >
                      View Case Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
