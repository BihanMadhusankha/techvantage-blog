import Link from 'next/link';
import Image from 'next/image';
import { POSTS } from '@/lib/posts';
import { constructMetadata } from '@/lib/seo';

export const metadata = constructMetadata({
  title: 'All Tech Articles & Guides',
  description:
    'Browse the complete archive of TechVantage articles, fact-checked tech news, hardware reviews, AI analysis, and practical tutorials.',
  path: '/blog/',
});

const CATEGORY_LINKS = [
  { label: 'All Articles', href: '/blog' },
  { label: 'AI', href: '/category/ai' },
  { label: 'Hardware', href: '/category/hardware' },
  { label: 'Software', href: '/category/software' },
  { label: 'Tutorials', href: '/category/tutorials' },
];

export default function BlogArchivePage() {
  const sortedPosts = [...POSTS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8 max-w-6xl">
      <header className="mb-10 border-b pb-8 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
          All <span className="text-blue-600">Articles</span>
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Explore all {sortedPosts.length} fact-checked technology guides, AI breakdowns, hardware reviews, and software updates published on TechVantage.
        </p>
        <nav aria-label="Article categories" className="flex flex-wrap gap-2 pt-2">
          {CATEGORY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                item.href === '/blog'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-neutral-200 dark:border-neutral-800 hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {sortedPosts.map((post, index) => (
          <article
            key={post.id}
            className="flex flex-col rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-blue-500/40 transition-all shadow-sm hover:shadow-md group"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 block"
            >
              <Image
                src={
                  post.image.startsWith('/')
                    ? post.image
                    : `${post.image.split('?')[0]}?auto=format&fit=crop&q=75&w=800`
                }
                alt={post.title}
                fill
                priority={index < 3}
                loading={index < 3 ? undefined : 'lazy'}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between text-xs mb-3">
                <Link
                  href={`/category/${post.category.toLowerCase()}`}
                  className="font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {post.category}
                </Link>
                <time dateTime={post.date} className="text-neutral-500">
                  {post.date}
                </time>
              </div>
              <Link href={`/blog/${post.slug}`} className="mb-3 block">
                <h2 className="text-lg font-bold leading-snug text-neutral-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
              </Link>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3 mb-4 flex-grow">
                {post.description}
              </p>
              <div className="text-xs font-medium text-neutral-500 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                By {post.author}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
