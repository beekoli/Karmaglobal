import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, MessageSquare } from 'lucide-react';

// Data & Helpers
import { blogPosts } from '@/lib/data/blog';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes for the blog posts at build time
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate dedicated SEO metadata for the blog post
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Post Not Found | Karma Globals',
    };
  }

  return {
    title: `${post.title} | Karma Globals Blog`,
    description: post.excerpt.substring(0, 155),
    alternates: {
      canonical: `https://www.karmaglobals.com/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author.name],
    }
  };
}

/**
 * A highly performant, zero-dependency Markdown renderer for React.
 * It parses basic markdown headers, bold, bullet points, and paragraphs
 * and applies premium Tailwind classes.
 */
function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.trim().split('\n');
  let inList = false;
  const listItems: string[] = [];
  const elements: React.ReactNode[] = [];

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${key}`} className="my-6 list-disc pl-6 space-y-2.5 text-sm md:text-base text-[#9999BB] light:text-[#555577]">
          {listItems.map((item, index) => (
            <li key={`item-${key}-${index}`} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
      listItems.length = 0; // clear array
    }
  };

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();

    // Parse Bold tags **text** -> <strong>text</strong>
    const parseFormatting = (text: string) => {
      return text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white light:text-black">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
        .replace(/`(.*?)`/g, '<code class="bg-white/5 px-1.5 py-0.5 rounded text-xs text-[#00D4FF] light:bg-black/5">$1</code>');
    };

    // 1. Header 1: # Title
    if (trimmedLine.startsWith('# ')) {
      flushList(String(index));
      inList = false;
      elements.push(
        <h1 key={index} className="font-display text-2xl font-extrabold text-white mt-10 mb-6 light:text-black md:text-3xl border-b border-white/5 pb-2">
          {parseFormatting(trimmedLine.slice(2))}
        </h1>
      );
    }
    // 2. Header 2: ## Subtitle
    else if (trimmedLine.startsWith('## ')) {
      flushList(String(index));
      inList = false;
      elements.push(
        <h2 key={index} className="font-display text-xl font-bold text-white mt-8 mb-4 light:text-black md:text-2xl">
          {parseFormatting(trimmedLine.slice(3))}
        </h2>
      );
    }
    // 3. Header 3: ### Title
    else if (trimmedLine.startsWith('### ')) {
      flushList(String(index));
      inList = false;
      elements.push(
        <h3 key={index} className="font-display text-lg font-semibold text-white mt-6 mb-3 light:text-black md:text-xl">
          {parseFormatting(trimmedLine.slice(4))}
        </h3>
      );
    }
    // 4. Bullet list items: * item
    else if (trimmedLine.startsWith('* ')) {
      inList = true;
      listItems.push(parseFormatting(trimmedLine.slice(2)));
    }
    // 5. Numbered items: 1. item
    else if (/^\d+\.\s/.test(trimmedLine)) {
      flushList(String(index));
      inList = false;
      const contentText = trimmedLine.replace(/^\d+\.\s/, '');
      elements.push(
        <div key={index} className="my-4 pl-4 border-l-2 border-[#6C63FF] py-1">
          <p className="text-sm md:text-base leading-relaxed text-[#9999BB] light:text-[#555577]" dangerouslySetInnerHTML={{ __html: parseFormatting(contentText) }} />
        </div>
      );
    }
    // 6. Empty Line
    else if (trimmedLine === '') {
      flushList(String(index));
      inList = false;
    }
    // 7. Regular paragraph
    else {
      if (inList) {
        flushList(String(index));
        inList = false;
      }
      elements.push(
        <p key={index} className="my-4 text-sm md:text-base leading-relaxed text-[#9999BB] light:text-[#555577]" dangerouslySetInnerHTML={{ __html: parseFormatting(trimmedLine) }} />
      );
    }
  });

  // Final flush in case file ends with list
  flushList('final');

  return <div className="article-body">{elements}</div>;
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Filter other articles to show as "recent posts"
  const recentPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3); // show top 3 recent ones

  // Generate BlogPosting Schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'datePublished': new Date(post.date).toISOString(),
    'author': {
      '@type': 'Person',
      'name': post.author.name,
      'jobTitle': post.author.role
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Karma Globals Digital Technology',
      'logo': 'https://www.karmaglobals.com/images/logo.png'
    },
    'mainEntityOfPage': `https://www.karmaglobals.com/blog/${slug}`
  };

  return (
    <div className="relative overflow-hidden pt-24">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Ambient background glows */}
      <div className="absolute top-20 right-0 -z-10 h-96 w-96 rounded-full bg-[#6C63FF]/5 blur-3xl" />
      <div className="absolute bottom-20 left-0 -z-10 h-96 w-96 rounded-full bg-[#00D4FF]/5 blur-3xl" />

      {/* breadcrumbs header */}
      <section className="py-12 bg-[#0A0A0F] light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-4xl px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#9999BB] hover:text-white mb-6 light:text-[#555577] light:hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>

          <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#6C63FF] uppercase mb-4">
            {post.category}
          </span>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white leading-tight sm:text-4xl md:text-5xl light:text-black">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-[#9999BB] border-t border-white/5 pt-6 light:border-black/5 light:text-[#555577]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Share2 className="h-4 w-4" />
              Share Article
            </span>
          </div>
        </div>
      </section>

      {/* Article content & Sidebar */}
      <section className="py-12 bg-[#0A0A0F] dot-grid light:bg-[#F8F8FC]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            
            {/* Left Column: Article Body (8 cols) */}
            <article className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#16161F]/60 p-8 shadow-xl backdrop-blur-sm light:bg-white light:border-black/5 light:shadow-md">
              {/* Custom renderer that styles raw markdown text */}
              <MarkdownRenderer content={post.content} />
            </article>

            {/* Right Column: Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                
                {/* Author Profile */}
                <div className="rounded-3xl border border-white/10 bg-[#16161F] p-6 text-center light:bg-white light:border-black/5">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] font-display text-lg font-black text-white shadow-md">
                    {post.author.avatarInitials}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-white light:text-black">
                    {post.author.name}
                  </h3>
                  <span className="text-xs text-[#9999BB] light:text-[#555577]">
                    {post.author.role}
                  </span>
                  
                  <p className="mt-4 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                    Rahul Dubey and his team oversee all performance campaigns at Karma Globals, ensuring absolute data compliance and ROI.
                  </p>
                </div>

                {/* Growth audit CTA widget */}
                <div className="rounded-3xl border border-[#6C63FF]/30 bg-[#16161F] p-8 text-center light:bg-white light:border-black/10 shadow-lg">
                  <span className="text-xs font-bold tracking-widest text-[#00D4FF] uppercase">
                    Free Consultation
                  </span>
                  <h3 className="mt-3 font-display text-base font-extrabold text-white light:text-black">
                    Want to Apply These Strategies?
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9999BB] light:text-[#555577]">
                    Let our senior architects audit your channels. We will build a customized action plan.
                  </p>
                  
                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="shimmer-button flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-display text-xs font-bold text-white shadow-md"
                    >
                      Book Free Strategy Call
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* Internal Linking: Recent Articles */}
      {recentPosts.length > 0 && (
        <section className="py-24 bg-[#111118] light:bg-[#EEEEF5] border-t border-white/5 light:border-black/5">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-12 flex flex-col md:flex-row justify-between md:items-end gap-4">
              <div>
                <span className="inline-block rounded-lg bg-[#FF6B35]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#FF6B35] uppercase mb-3">
                  Read More
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white light:text-black">
                  Other Practical Strategy Guides
                </h2>
              </div>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#00D4FF] uppercase hover:text-white light:text-[#6C63FF] light:hover:text-black"
              >
                View Insights Directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((rPost) => (
                <div 
                  key={rPost.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#16161F] p-6 light:bg-white light:border-black/5"
                >
                  <div>
                    <span className="inline-block rounded-lg bg-[#6C63FF]/15 px-2.5 py-0.5 text-[9px] font-bold tracking-wider text-[#6C63FF] uppercase mb-3">
                      {rPost.category}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors line-clamp-2 light:text-black light:group-hover:text-[#6C63FF]">
                      <Link href={`/blog/${rPost.slug}`}>
                        {rPost.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9999BB] line-clamp-2 light:text-[#555577]">
                      {rPost.excerpt}
                    </p>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <Link
                      href={`/blog/${rPost.slug}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors hover:bg-[#6C63FF] hover:border-[#6C63FF] light:text-black light:border-black/10 light:hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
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
