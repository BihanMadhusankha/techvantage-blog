import Link from 'next/link';
import { POSTS } from '@/lib/posts';

const CATEGORIES = [
  { name: 'Artificial Intelligence', slug: 'ai', count: POSTS.filter((p) => p.category === 'AI').length },
  { name: 'Hardware & Reviews', slug: 'hardware', count: POSTS.filter((p) => p.category === 'Hardware').length },
  { name: 'Software & Security', slug: 'software', count: POSTS.filter((p) => p.category === 'Software').length },
  { name: 'Tutorials & Guides', slug: 'tutorials', count: POSTS.filter((p) => p.category === 'Tutorials').length },
];

export function Sidebar() {
  const trendingPosts = [...POSTS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <aside className="space-y-8">
      <div>
        <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-blue-600">
          Trending Now
        </h3>
        <div className="space-y-4">
          {trendingPosts.map((post) => (
            <div key={post.id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase">
                  {post.category}
                </span>
                <h4 className="text-md font-bold leading-tight group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h4>
                <time dateTime={post.date} className="text-xs text-neutral-500 mt-1 block">
                  {post.date}
                </time>
              </Link>
              <div className="h-px bg-neutral-100 dark:bg-neutral-800 mt-4" />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
          Browse by Topic
        </h3>
        <ul className="space-y-2.5 text-sm">
          {CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <Link
                href={`/category/${cat.slug}`}
                className="flex items-center justify-between py-1.5 px-3 rounded-lg hover:bg-white dark:hover:bg-neutral-800 transition-colors group"
              >
                <span className="font-medium text-neutral-700 dark:text-neutral-300 group-hover:text-blue-600">
                  {cat.name}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  {cat.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/blog"
          className="mt-4 block text-center text-sm font-bold text-blue-600 hover:text-blue-700 py-2 rounded-lg border border-blue-200 dark:border-blue-900/40 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
        >
          View All {POSTS.length} Articles →
        </Link>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30 space-y-3">
        <h3 className="font-bold text-neutral-900 dark:text-white">About TechVantage</h3>
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          Independent, fact-checked coverage of AI, software engineering, and next-gen hardware edited by Bihan Madhusankha.
        </p>
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Email:{' '}
          <a
            href="mailto:techvantage@techvantage.blog"
            className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            techvantage@techvantage.blog
          </a>
        </p>
        <div className="flex items-center gap-4 text-xs font-bold pt-1">
          <Link href="/about" className="text-blue-600 hover:underline">
            Editorial Standards
          </Link>
          <span className="text-neutral-400" aria-hidden="true">•</span>
          <Link href="/contact" className="text-blue-600 hover:underline">
            Contact Us
          </Link>
        </div>
      </div>
    </aside>
  );
}
