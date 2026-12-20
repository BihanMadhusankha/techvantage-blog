export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/posts';
import { SITE_CONFIG } from '@/lib/seo';

const BASE_URL = SITE_CONFIG.url; // https://www.techvantage.blog

function getLatestDate(posts: typeof POSTS, fallback = '2026-10-22'): Date {
  if (posts.length === 0) return new Date(fallback);
  const latest = posts.reduce((max, p) =>
    new Date(p.date).getTime() > new Date(max.date).getTime() ? p : max
  );
  return new Date(latest.date);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestOverall = getLatestDate(POSTS);
  const latestByCategory = (cat: string) =>
    getLatestDate(POSTS.filter((p) => p.category.toLowerCase() === cat));

  // All URLs include trailing slashes to match `trailingSlash: true` in next.config.ts
  // and eliminate "Page with redirect" issues in Google Search Console.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: latestOverall,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog/`,
      lastModified: latestOverall,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/ai/`,
      lastModified: latestByCategory('ai'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/software/`,
      lastModified: latestByCategory('software'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/hardware/`,
      lastModified: latestByCategory('hardware'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/category/tutorials/`,
      lastModified: latestByCategory('tutorials'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about/`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact/`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy/`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms/`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const blogPosts: MetadataRoute.Sitemap = POSTS
    .filter((post) => post.slug && post.date)
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  return [...staticPages, ...blogPosts];
}
