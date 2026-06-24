import { MetadataRoute } from 'next';
import { services } from '@/lib/data/services';
import { blogPosts } from '@/lib/data/blog';

const SITE_URL = 'https://www.karmaglobals.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Core static pages
  const staticPages = [
    '',
    '/about',
    '/services',
    '/case-studies',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // 2. Dynamic Service detail pages
  const servicePages = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // 3. Dynamic Blog detail pages
  const blogPages = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...blogPages];
}
