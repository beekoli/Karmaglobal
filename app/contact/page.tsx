'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';

// Components
import ContactForm from '@/components/animations/ContactForm';

// FAQs List
const FAQS = [
  {
    question: 'What industries do you specialize in?',
    answer: 'Karma Globals specializes exclusively in high-ticket Real Estate (residential, commercial, luxury villas, NRI targeting) and E-Commerce/D2C brands (apparel, wellness, electronics, niche retail). This niche focus allows us to deploy pre-optimized campaign blueprints, saving you thousands in initial testing budgets.'
  },
  {
    question: 'What is your typical campaign onboarding timeline?',
    answer: 'Once we finalize our strategy agreement, we can fully configure your ad accounts, build custom high-converting landing pages, draft ad copy, produce creative assets, and launch your campaigns within 48 to 72 business hours.'
  },
  {
    question: 'How do you handle ad networks billing and budgets?',
    answer: 'Complete transparency is our core values. We do not markup ad spend. You link your corporate credit card directly to your Google and Meta ad accounts, paying the networks directly. Karma Globals charges a flat monthly management fee or a performance commission depending on the scale of the account.'
  },
  {
    question: 'Can you integrate our leads directly with our CRM?',
    answer: 'Yes! We specialize in custom API webhooks. We can route your Meta, Google, and website leads directly into Salesforce, Zoho, HubSpot, or any proprietary CRM with full UTM parameters, ensuring your sales team gets notified via WhatsApp/Email within 5 seconds of lead submission.'
  },
  {
    question: 'How does your WhatsApp marketing automation work?',
    answer: 'We set up your official Green Tick WhatsApp Business API. We build automated chatbots to qualify real estate buyers (budget, timing, intent) and trigger automated recovery alerts for e-commerce cart abandonments (saving up to 22% of lost checkouts) and shipping updates.'
  }
];

export default function ContactPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenFAQ(openFAQ === idx ? null : idx);
  };

  const whatsappNumber = '917379455500';
  const whatsappText = encodeURIComponent("Hi Rahul, I'd like to discuss digital marketing for my business.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  // Generate FAQ Page Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ambient background glows */}
      <div className="absolute top-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#FF6B35]/5 blur-3xl" />

      {/* Hero Header */}
      <section className="py-16 bg-[#0A0A0F] text-center light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-3xl px-6">
          <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-4">
            Contact Us
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
            Let&apos;s Build Your <br />
            <span className="text-gradient-orange-gold">Digital Dominance Engine.</span>
          </h1>
          <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
            Schedule a free 30-minute growth audit with our senior architects. No obligations. Just pure commercial clarity.
          </p>
        </div>
      </section>

      {/* Main Contact Split Layout */}
      <section className="py-12 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            
            {/* Left Column: Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right Column: Info & Map (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Contact Info Card */}
              <div className="rounded-3xl border border-white/10 bg-[#16161F] p-8 light:bg-white light:border-black/5 shadow-md">
                <h3 className="font-display text-xl font-bold text-white mb-6 light:text-black">
                  Agency Details
                </h3>
                
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C63FF]/10 text-[#6C63FF]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[#9999BB] uppercase tracking-wider light:text-[#555577]">
                        Headquarters
                      </span>
                      <span className="mt-1 block text-sm text-white light:text-black">
                        Sector 62, Noida, Uttar Pradesh 201301
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/10 text-[#00D4FF]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[#9999BB] uppercase tracking-wider light:text-[#555577]">
                        Call / WhatsApp
                      </span>
                      <span className="mt-1 block text-sm text-white light:text-black space-y-0.5">
                        <a href="tel:+917379455500" className="hover:underline">+91-7379455500</a> <br />
                        <a href="tel:+916387039338" className="hover:underline">+91-6387039338</a>
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B35]/10 text-[#FF6B35]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[#9999BB] uppercase tracking-wider light:text-[#555577]">
                        Email Inquiry
                      </span>
                      <a 
                        href="mailto:rahul@karmaglobals.com"
                        className="mt-1 block text-sm text-white hover:underline light:text-black"
                      >
                        rahul@karmaglobals.com
                      </a>
                    </div>
                  </li>
                </ul>

                {/* Live WhatsApp Callout */}
                <div className="mt-8 border-t border-white/5 pt-6 light:border-black/5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-4 text-center font-display text-sm font-bold text-white shadow-md hover:bg-[#20ba59] active:scale-[0.98] transition-transform"
                  >
                    <MessageSquare className="h-4.5 w-4.5 fill-white" />
                    Chat Directly on WhatsApp
                  </a>
                </div>
              </div>

              {/* Noida Location Map */}
              <div className="rounded-3xl border border-white/10 bg-[#16161F] p-4 light:bg-white light:border-black/5 overflow-hidden shadow-sm h-72">
                <iframe
                  title="Karma Globals Noida Office"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.408713180295!2d77.3699313!3d28.6273413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce544d673bc23%3A0xe10a6245e4125b2f!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '1.25rem' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* FAQ SECTION (ACCORDION STYLE)            */}
      {/* ========================================== */}
      <section id="faqs" className="py-24 bg-[#111118] light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
              FAQ
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Accordion Container */}
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFAQ === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#16161F] overflow-hidden transition-all light:bg-white light:border-black/5"
                >
                  {/* Header Button */}
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="flex w-full items-center justify-between p-6 text-left font-display text-base font-bold text-white hover:text-[#00D4FF] transition-colors light:text-black light:hover:text-[#6C63FF]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-[#00D4FF] light:text-[#6C63FF]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#9999BB] light:text-[#555577]" />
                    )}
                  </button>

                  {/* Body Content */}
                  {isOpen && (
                    <div className="px-6 pb-6 border-t border-white/5 pt-4 light:border-black/5">
                      <p className="text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
