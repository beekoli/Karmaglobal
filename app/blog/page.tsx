'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Components & Data
import BlogCard from '@/components/animations/BlogCard';
import { blogPosts, BlogPost } from '@/lib/data/blog';

type CategoryType = 'all' | 'Real Estate Marketing' | 'E-Commerce' | 'Google Ads' | 'Social Media' | 'SEO Tips';

const CATEGORIES: { id: CategoryType; label: string }[] = [
  { id: 'all', label: 'All Insights' },
  { id: 'Real Estate Marketing', label: 'Real Estate' },
  { id: 'E-Commerce', label: 'E-Commerce & D2C' },
  { id: 'Google Ads', label: 'Google Ads' },
  { id: 'Social Media', label: 'Social Media' },
  { id: 'SEO Tips', label: 'SEO Tips' }
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');

  // Identify featured post (usually the first one, marked featured)
  const featuredPost = blogPosts.find(post => post.featured) || blogPosts[0];

  // Filter posts based on selected category, excluding the featured post in the grid if category is 'all'
  // (so it doesn't duplicate right under the featured hero!)
  const filteredPosts = blogPosts.filter((post) => {
    // If category filter is active, match it exactly
    if (selectedCategory !== 'all') {
      return post.category === selectedCategory;
    }
    // If 'all', return all posts except the featured post to avoid duplication
    return post.slug !== featuredPost.slug;
  });

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Ambient background glows */}
      <div className="absolute top-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* Page Header */}
      <section className="py-16 bg-[#0A0A0F] text-center light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-3xl px-6">
          <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
            Insights Hub
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl light:text-black">
            Data-Driven Marketing <br />
            <span className="text-gradient-purple-cyan">Strategies & Industry Insights.</span>
          </h1>
          <p className="mt-4 text-base text-[#9999BB] light:text-[#555577]">
            Actionable strategies and tactical updates to scale your Meta Ads, Google Ads, SEO, and WhatsApp automation.
          </p>
        </div>
      </section>

      {/* Featured Post Hero (visible on all/initial state) */}
      {selectedCategory === 'all' && featuredPost && (
        <section className="pb-16 bg-[#0A0A0F] light:bg-[#F8F8FC]">
          <div className="mx-auto max-w-5xl px-6">
            <div className="relative rounded-3xl border border-white/10 bg-[#16161F] p-8 md:p-12 shadow-2xl light:bg-white light:border-black/5 light:shadow-lg overflow-hidden group">
              {/* Background spotlight */}
              <div className="absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#6C63FF]/10 blur-3xl group-hover:bg-[#6C63FF]/15 transition-all" />
              
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Visual Graphic Representation */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-gradient-to-tr from-[#6C63FF]/20 to-[#00D4FF]/20 flex items-center justify-center p-6 light:border-black/5">
                    <BookOpen className="h-16 w-16 text-[#00D4FF] animate-pulse" />
                    <span className="absolute bottom-4 left-4 text-[10px] font-bold tracking-wider text-white/50 uppercase">
                      Featured Publication
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
                    {featuredPost.category}
                  </span>
                  
                  <div className="flex items-center gap-4 text-xs text-[#9999BB] mb-3 light:text-[#555577]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-black text-white leading-tight group-hover:text-[#00D4FF] transition-colors light:text-black light:group-hover:text-[#6C63FF] md:text-3xl">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] font-display text-xs font-bold text-white shadow-md">
                        {featuredPost.author.avatarInitials}
                      </div>
                      <div>
                        <span className="block font-display text-sm font-extrabold text-white light:text-black">
                          {featuredPost.author.name}
                        </span>
                        <span className="block text-[10px] text-[#9999BB] light:text-[#555577]">
                          {featuredPost.author.role}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6C63FF] px-6 py-3.5 font-display text-xs font-bold text-white shadow-md hover:bg-[#5b52ee] transition-all active:scale-95"
                    >
                      Read Featured Article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Directory */}
      <section className="py-12 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-5xl px-6">
          
          {/* Category Filter Pills */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${
                  selectedCategory === cat.id
                    ? 'border-[#6C63FF] bg-[#6C63FF]/10 text-white light:text-[#6C63FF] light:bg-[#6C63FF]/5'
                    : 'border-white/10 bg-white/2 text-[#9999BB] hover:border-white/20 hover:text-white light:border-black/5 light:bg-black/2 light:text-[#555577]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <AnimatePresence mode="popLayout">
            {filteredPosts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredPosts.map((post: BlogPost) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={post.slug}
                  >
                    <BlogCard
                      slug={post.slug}
                      title={post.title}
                      excerpt={post.excerpt}
                      category={post.category}
                      date={post.date}
                      readTime={post.readTime}
                      authorName={post.author.name}
                      authorInitials={post.author.avatarInitials}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="py-20 text-center rounded-3xl border border-white/5 bg-white/2 light:bg-black/2">
                <p className="text-sm text-[#9999BB] light:text-[#555577]">
                  No articles found under this category yet. Check back soon!
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-[#111118] text-center light:bg-[#EEEEF5]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl light:text-black">
            Subscribe to Our Performance Letter
          </h2>
          <p className="mt-4 text-sm text-[#9999BB] light:text-[#555577]">
            Get the latest algorithmic changes, ad network updates, and conversion strategies delivered straight to your inbox.
          </p>
          
          <form className="mt-8 mx-auto max-w-md flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              placeholder="Enter your work email"
              className="flex-1 rounded-xl border border-white/10 bg-white/2 px-4 py-3.5 text-sm text-white placeholder-[#9999BB]/50 focus:border-[#6C63FF] focus:outline-none focus:ring-1 focus:ring-[#6C63FF] transition-all light:bg-white light:border-black/5 light:text-black"
            />
            <button
              type="submit"
              onClick={(e) => {
                e.preventDefault();
                alert('Subscribed successfully!');
              }}
              className="shimmer-button rounded-xl px-6 py-3.5 font-display text-sm font-bold text-white shadow-md active:scale-95 transition-transform"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-[10px] text-[#9999BB]/50">
            🔒 Unsubscribe anytime. We protect your privacy.
          </p>
        </div>
      </section>

    </div>
  );
}
