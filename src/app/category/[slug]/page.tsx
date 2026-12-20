import { POSTS } from '@/lib/posts';
import { constructMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const CATEGORY_LABELS: Record<string, string> = {
  ai: 'Artificial Intelligence',
  software: 'Software',
  hardware: 'Hardware',
  tutorials: 'Tutorials & Guides',
};

export async function generateStaticParams() {
  const categories = ['software', 'hardware', 'ai', 'tutorials'];
  return categories.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categoryName =
    CATEGORY_LABELS[slug.toLowerCase()] ?? slug.charAt(0).toUpperCase() + slug.slice(1);
  return constructMetadata({
    title: `${categoryName} Tech Guides`,
    description: `Explore the latest ${categoryName} tech trends, fact-checked breakdowns, and tutorials on TechVantage.`,
    path: `/category/${slug.toLowerCase()}/`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categoryName =
    CATEGORY_LABELS[slug.toLowerCase()] ?? slug.charAt(0).toUpperCase() + slug.slice(1);
  const filteredPosts = POSTS.filter(
    (post) => post.category.toLowerCase() === slug.toLowerCase()
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
      <header className="mb-12 border-b pb-8">
        <h1 className="text-4xl font-bold uppercase tracking-tight text-blue-600 mb-2">
          {categoryName}
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Showing {filteredPosts.length} guides in {categoryName}
        </p>
      </header>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-12 lg:grid-cols-2">
          {filteredPosts.map((post, index) => (
            <article key={post.id} className="grid grid-cols-1 md:grid-cols-2 gap-6 group">
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] overflow-hidden rounded-lg bg-neutral-100 block"
              >
                <Image
                  src={post.image.startsWith('/') ? post.image : `${post.image.split('?')[0]}?auto=format&fit=crop&q=75&w=800`}
                  alt={post.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-col justify-center">
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm line-clamp-3 mb-4">
                  {post.description}
                </p>
                <div className="flex items-center text-xs text-neutral-400">
                  <time dateTime={post.date}>{post.date}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">No guides found in this category.</h2>
          <Link href="/" className="text-blue-600 hover:underline">Return Home</Link>
        </div>
      )}
    </div>
  );
}
