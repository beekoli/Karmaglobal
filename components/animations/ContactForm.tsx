'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactInput {
  name: string;
  email: string;
  phone: string;
  businessType: 'Real Estate' | 'E-Commerce' | 'Other';
  serviceInterest: string;
  message: string;
}

const BUDGET_STEPS = [
  'Under ₹1 Lakh',
  '₹1 Lakh - ₹3 Lakhs',
  '₹3 Lakhs - ₹5 Lakhs',
  '₹5 Lakhs - ₹10 Lakhs',
  '₹10 Lakhs+'
];

export default function ContactForm() {
  const [budgetIndex, setBudgetIndex] = useState(2); // default: 3L - 5L
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<ContactInput>({
    defaultValues: {
      businessType: 'Real Estate',
      serviceInterest: 'meta-advertising'
    }
  });

  const selectedBusinessType = watch('businessType');

  const onSubmit = (data: ContactInput) => {
    setIsSubmitting(true);
    
    // Package budget step with form data
    const finalData = {
      ...data,
      budgetRange: BUDGET_STEPS[budgetIndex]
    };
    
    console.log('Form Submitted successfully:', finalData);

    // Simulate sending email via SMTP/API
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#16161F]/80 p-6 shadow-2xl backdrop-blur-md md:p-8 light:bg-white light:border-black/5 light:shadow-xl">
      {/* Background ambient glows inside form card */}
      <div className="absolute -right-24 -top-24 -z-10 h-48 w-48 rounded-full bg-[#00D4FF]/10 blur-3xl" />
      <div className="absolute -left-24 -bottom-24 -z-10 h-48 w-48 rounded-full bg-[#6C63FF]/10 blur-3xl" />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Business Type Selector (Capsules) */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-3">
                Business Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Real Estate', 'E-Commerce', 'Other'] as const).map((type) => {
                  const active = selectedBusinessType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setValue('businessType', type)}
                      className={`rounded-xl border py-3 text-center font-display text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${
                        active
                          ? 'border-[#6C63FF] bg-[#6C63FF]/10 text-white light:text-[#6C63FF] light:bg-[#6C63FF]/5'
                          : 'border-white/10 bg-white/2 text-[#9999BB] hover:border-white/20 hover:text-white light:border-black/5 light:bg-black/2 light:text-[#555577]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Email Fields */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  {...register('name', { required: 'Name is required' })}
                  className={`w-full rounded-xl border bg-white/2 px-4 py-3.5 text-sm text-white placeholder-[#9999BB]/50 focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-black/2 light:border-black/5 light:text-black light:placeholder-black/30 ${
                    errors.name ? 'border-red-500/60' : 'border-white/10'
                  }`}
                />
                {errors.name && (
                  <span className="mt-1 block text-xs text-red-400">{errors.name.message}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-2">
                  Business Email
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className={`w-full rounded-xl border bg-white/2 px-4 py-3.5 text-sm text-white placeholder-[#9999BB]/50 focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-black/2 light:border-black/5 light:text-black light:placeholder-black/30 ${
                    errors.email ? 'border-red-500/60' : 'border-white/10'
                  }`}
                />
                {errors.email && (
                  <span className="mt-1 block text-xs text-red-400">{errors.email.message}</span>
                )}
              </div>
            </div>

            {/* Phone & Service Interest */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g., +91-7379455500"
                  {...register('phone', { 
                    required: 'Phone is required',
                    pattern: {
                      value: /^[0-9+\-\s]{10,15}$/,
                      message: 'Invalid phone number'
                    }
                  })}
                  className={`w-full rounded-xl border bg-white/2 px-4 py-3.5 text-sm text-white placeholder-[#9999BB]/50 focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-black/2 light:border-black/5 light:text-black light:placeholder-black/30 ${
                    errors.phone ? 'border-red-500/60' : 'border-white/10'
                  }`}
                />
                {errors.phone && (
                  <span className="mt-1 block text-xs text-red-400">{errors.phone.message}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-2">
                  Service of Interest
                </label>
                <select
                  {...register('serviceInterest')}
                  className="w-full rounded-xl border border-white/10 bg-[#16161F] px-4 py-3.5 text-sm text-white focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-white light:border-black/5 light:text-black"
                >
                  <option value="meta-advertising">Meta Advertising (FB & IG)</option>
                  <option value="google-ads-management">Google Ads (Search/PMax)</option>
                  <option value="taboola-native-ads">Taboola Native Advertising</option>
                  <option value="social-media-management">Social Media Organic</option>
                  <option value="search-engine-optimization">Search Engine SEO</option>
                  <option value="news-pr-orm">News PR & Reputation</option>
                  <option value="whatsapp-marketing-automation">WhatsApp API & Automation</option>
                  <option value="e-commerce-development">E-Commerce Development</option>
                  <option value="crm-custom-development">CRM & Custom Systems</option>
                </select>
              </div>
            </div>

            {/* Monthly Marketing Budget Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577]">
                  Monthly Ad Budget
                </label>
                <span className="font-display text-sm font-bold text-[#00D4FF]">
                  {BUDGET_STEPS[budgetIndex]}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="4"
                value={budgetIndex}
                onChange={(e) => setBudgetIndex(parseInt(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#6C63FF] light:bg-black/10"
              />
              <div className="mt-2 flex justify-between text-[10px] font-semibold text-[#9999BB] light:text-[#555577] px-1">
                <span>&lt; ₹1L</span>
                <span>₹1L-3L</span>
                <span>₹3L-5L</span>
                <span>₹5L-10L</span>
                <span>₹10L+</span>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-[#9999BB] uppercase light:text-[#555577] mb-2">
                Tell Us About Your Project
              </label>
              <textarea
                rows={4}
                placeholder="Briefly describe your business goals, target audience, or challenges..."
                {...register('message')}
                className="w-full rounded-xl border border-white/10 bg-white/2 px-4 py-3.5 text-sm text-white placeholder-[#9999BB]/50 focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-black/2 light:border-black/5 light:text-black light:placeholder-black/30"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="shimmer-button flex w-full items-center justify-center gap-2 rounded-xl py-4 font-display text-sm font-bold text-white shadow-[0_4px_15px_rgba(255,107,53,0.3)] disabled:opacity-50 transition-all duration-300 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <span>Securing Strategy Call...</span>
              ) : (
                <>
                  Get My Free Strategy Call
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00D4FF]/15 text-[#00D4FF] mb-6">
              <CheckCircle className="h-10 w-10 animate-bounce" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-white light:text-black">
              Strategy Call Booked!
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#9999BB] max-w-md mx-auto light:text-[#555577]">
              Awesome! Your marketing strategy inquiry has been submitted. 
              Founder <span className="text-white font-bold light:text-black">Rahul Dubey</span> will review your details and reach out within 4 business hours to schedule your session.
            </p>
            <div className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold text-[#00D4FF] uppercase tracking-wider">
              <Sparkles className="h-4 w-4 text-[#FF6B35]" />
              Preparing Growth Audits
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
