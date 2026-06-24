'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  authorName: string;
  authorInitials: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  category,
  date,
  readTime,
  authorName,
  authorInitials
}: BlogCardProps) {
  return (
    <article className="group flex flex-col h-full rounded-2xl border border-white/10 bg-[#16161F] p-6 transition-all duration-300 hover:border-[#6C63FF]/30 hover:shadow-[0_10px_25px_rgba(108,99,255,0.1)] light:bg-white light:border-black/5 light:hover:shadow-md">
      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase">
          {category}
        </span>
      </div>

      {/* Meta info */}
      <div className="mb-3 flex items-center gap-4 text-xs text-[#9999BB] light:text-[#555577]">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {date}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {readTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-display text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors line-clamp-2 light:text-black light:group-hover:text-[#6C63FF]">
        <Link href={`/blog/${slug}`}>
          {title}
        </Link>
      </h3>

      {/* Excerpt */}
      <p className="mt-3 text-sm leading-relaxed text-[#9999BB] line-clamp-3 light:text-[#555577]">
        {excerpt}
      </p>

      {/* Author & Read Link */}
      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between light:border-black/5">
        <div className="flex items-center gap-2.5">
          {/* Avatar Initials */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] font-display text-xs font-bold text-white shadow-sm">
            {authorInitials}
          </div>
          <span className="text-xs font-semibold text-white light:text-black">
            {authorName}
          </span>
        </div>

        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-1 font-display text-xs font-bold tracking-wider text-[#00D4FF] uppercase group-hover:text-white transition-colors light:group-hover:text-[#6C63FF]"
        >
          Read More
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
