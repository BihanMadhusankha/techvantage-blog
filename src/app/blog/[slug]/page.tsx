import { POSTS } from '@/lib/posts';
import {
  SITE_CONFIG,
  constructMetadata,
  generateBlogPostSchema,
  generateTechnicalArticleSchema,
  generateFAQSchema,
  generateHowToSchema,
} from '@/lib/seo';
import { notFound } from 'next/navigation';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) return constructMetadata({ title: 'Post Not Found', noIndex: true });

  return constructMetadata({
    title: post.title,
    description: post.description,
    image: post.image,
    path: `/blog/${post.slug}/`,
  });
}

// Simple markdown-to-html converter for markdown-authored guides
function formatContent(content: string) {
  return content
    .replace(/^# (.*$)/gm, '<h2 class="text-3xl font-bold my-6 tracking-tight">$1</h2>')
    .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold mt-12 mb-6 border-b pb-2">$1</h2>')
    .replace(/^### (.*$)/gm, '<h3 class="text-xl font-bold mt-8 mb-4">$1</h3>')
    .replace(/^\- (.*$)/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/^\> (.*$)/gm, '<blockquote class="border-l-4 border-blue-600 pl-4 py-2 my-6 italic bg-neutral-50 dark:bg-neutral-900">$1</blockquote>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.*?)`/g, '<code class="bg-neutral-100 dark:bg-neutral-800 px-1 rounded">$1</code>')
    .split('\n\n')
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) =>
      p.startsWith('<h') ||
        p.startsWith('<li') ||
        p.startsWith('<block') ||
        p.startsWith('<div') ||
        p.startsWith('<figure') ||
        p.startsWith('<img') ||
        p.startsWith('<table') ||
        p.startsWith('<ul')
        ? p
        : `<p class="mb-4 leading-relaxed">${p}</p>`
    )
    .join('\n');
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  const isLocalLlmGuide = post.slug === 'setup-run-local-llms-windows-2026-npu-gpu';
  const canonicalUrl = `${SITE_CONFIG.url}/blog/${post.slug}/`;
  const absoluteImageUrl = post.image.startsWith('http')
    ? post.image
    : `${SITE_CONFIG.url}${post.image}`;

  // Post-specific FAQs only where the post body itself does not embed its own HTML FAQ section
  const postFaqs: Record<string, { question: string; answer: string }[]> = {
    'gopro-mission-1-pro-review-8k-action-camera': [
      {
        question: 'Is the GoPro Mission 1 Pro worth the $699 price tag?',
        answer:
          'For **professional action sports creators**, yes — it delivers top-tier action camera video quality at 8K 60fps with a 1-inch sensor. For casual weekend shooters, the **DJI Osmo Action 6 at $426** is a more practical choice.',
      },
      {
        question: 'How does the GoPro Mission 1 Pro compare to the DJI Osmo Action 6?',
        answer:
          'The Mission 1 Pro leads in **sensor size (1-inch vs 1/1.15-inch), resolution (50MP vs 38MP), max video resolution (8K 60fps vs 4K 120fps), battery life, and low-light performance**. However, the Osmo Action 6 offers **50GB of built-in storage** and costs $273 less at $426.',
      },
      {
        question: 'Can the GoPro Mission 1 Pro shoot 8K for extended periods without overheating?',
        answer:
          'At **8K 60fps**, stationary thermal limits average around **35 minutes**. In moving outdoor conditions with airflow, runtime extends substantially longer before thermal throttling occurs.',
      },
      {
        question: 'Does the GoPro Mission 1 Pro have internal storage?',
        answer:
          '**No.** The Mission 1 Pro relies entirely on **microSD cards** for storage, unlike the DJI Osmo Action 6 which includes **50GB of built-in storage**. A fast V60 or V90 card is recommended for 8K 60fps capture.',
      },
      {
        question: 'What is the GoPro Mission 1 Pro ILS model?',
        answer:
          'The **Mission 1 Pro ILS** is a professional interchangeable-lens variant with a **Micro Four Thirds (MFT) mount** designed for specialized cinema and broadcast rigs.',
      },
    ],
    'setup-run-local-llms-windows-2026-npu-gpu': [
      {
        question: 'Is running a local LLM better than using ChatGPT?',
        answer:
          'In 2026, **local AI is superior for privacy and latency**, while cloud models maintain an edge in massive-scale broad reasoning. For sensitive documents and private coding workflows, local inference wins.',
      },
      {
        question: 'Do I need an internet connection to use Ollama or LM Studio?',
        answer:
          '**No internet connection is required** once the model weights are downloaded. Everything executes directly on your own hardware.',
      },
      {
        question: 'Can I run local AI on a laptop without a dedicated GPU?',
        answer:
          '**Yes**, thanks to **NPU acceleration** in modern AI PCs. Integrated NPUs can run quantized 7B models at usable speeds (15+ tokens/sec) without a discrete GPU.',
      },
      {
        question: 'What is the minimum RAM requirement for 7B or 14B models in 2026?',
        answer:
          'For **7B models, 32GB LPDDR5X** is the practical sweet spot. For **14B+ models, 64GB** is recommended to avoid disk swapping.',
      },
      {
        question: 'Does running local AI damage my hardware?',
        answer:
          '**No**, modern laptops and desktops are engineered with thermal throttling safeguards, though sustained inference generates notable heat and benefits from good airflow.',
      },
    ],
  };

  const faqs = postFaqs[post.slug];

  const schemas: Record<string, unknown>[] = [
    generateBlogPostSchema({
      title: post.title,
      description: post.description,
      date: post.date,
      url: canonicalUrl,
      image: absoluteImageUrl,
      author: post.author,
    }),
  ];

  if (isLocalLlmGuide) {
    schemas.push(
      generateTechnicalArticleSchema({
        title: post.title,
        description: post.description,
        date: post.date,
        url: canonicalUrl,
        image: absoluteImageUrl,
        author: post.author,
        dependencies: ['Windows 11/12', 'NPU Acceleration', '32GB+ RAM'],
      }),
      generateHowToSchema({
        name: post.title,
        description: post.description,
        image: absoluteImageUrl,
        steps: [
          { name: 'Hardware Audit', text: 'Verify you have 32GB+ RAM and a 45+ TOPS NPU.' },
          { name: 'Install LM Studio', text: 'Download the 2026 AI PC optimized version.' },
          { name: 'Configure NPU', text: 'Select QNN or OpenVINO acceleration in settings.' },
          { name: 'Run Inference', text: 'Load a quantized GGUF model and start chatting locally.' },
        ],
      })
    );
  }

  if (faqs && faqs.length > 0) {
    schemas.push(generateFAQSchema(faqs));
  }

  // Pick related posts from the same category first, falling back to latest posts
  const sameCategory = POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const fallbackPosts = POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const relatedPosts = [...sameCategory, ...fallbackPosts].slice(0, 2);

  const heroSrc = post.image.startsWith('/')
    ? post.image
    : `${post.image.split('?')[0]}?auto=format&fit=crop&q=75&w=1600`;

  return (
    <article className="container mx-auto px-4 py-12 md:px-6 lg:px-8 max-w-4xl">
      {schemas.map((schema, i) => (
        <script
          key={i}
          id={`json-ld-schema-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <header className="mb-12">
        <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-xs mb-4">
          <Link href={`/category/${post.category.toLowerCase()}`} className="hover:underline">
            {post.category}
          </Link>
          <span>•</span>
          <time dateTime={post.date}>{post.date}</time>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-bold text-blue-600">
            {post.author.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-bold">{post.author}</div>
            <div className="text-xs text-neutral-500">TechVantage Editorial</div>
          </div>
        </div>
      </header>

      <div className="relative aspect-[21/9] w-full mb-12 overflow-hidden rounded-xl bg-neutral-100 shadow-xl">
        <Image
          src={heroSrc}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
          className="object-cover"
        />
      </div>

      <AdPlaceholder type="header" />

      <div className="prose dark:prose-invert lg:prose-xl max-w-none">
        <div
          className="content-body"
          dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
        />

        <AdPlaceholder type="content" description="In-Post Advertisement" />

        {isLocalLlmGuide && (
          <>
            <h2 className="text-2xl font-bold mt-12 mb-6 border-b pb-2">
              Technical Verdict (2026 Edition)
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8 not-prose">
              <div className="p-6 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/30">
                <h4 className="font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" /> Key Advantages
                </h4>
                <ul className="text-sm space-y-2 text-neutral-600 dark:text-neutral-400">
                  <li>
                    <strong>Low Latency</strong>: Fast local token generation without API queues.
                  </li>
                  <li>
                    <strong>Complete Privacy</strong>: Zero external API calls or cloud logging.
                  </li>
                  <li>
                    <strong>Future-Proof</strong>: Scales well with unified memory architectures.
                  </li>
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/30">
                <h4 className="font-bold text-red-700 dark:text-red-400 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" /> Current Bottlenecks
                </h4>
                <ul className="text-sm space-y-2 text-neutral-600 dark:text-neutral-400">
                  <li>Large storage footprint when keeping multiple quantized model weights.</li>
                  <li>Thermal throttling under sustained loads on thin-and-light laptops.</li>
                </ul>
              </div>
            </div>
          </>
        )}

        {faqs && faqs.length > 0 && (
          <div className="my-16 p-8 md:p-12 border rounded-3xl bg-neutral-50/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
            <h2 className="mt-0 tracking-tight">Frequently Asked Questions</h2>
            <div className="space-y-8 mt-10">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b last:border-0 pb-6 last:pb-0 border-neutral-200 dark:border-neutral-800"
                >
                  <h4 className="text-xl font-bold mb-3 flex gap-3 text-blue-600">
                    <span className="opacity-30">Q{i + 1}:</span> {faq.question}
                  </h4>
                  <p
                    className="text-neutral-600 dark:text-neutral-400 leading-relaxed pl-10"
                    dangerouslySetInnerHTML={{
                      __html: faq.answer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AdPlaceholder type="content" description="Post-Article Advertisement" />

      <footer className="mt-24 pt-12 border-t">
        <h3 className="text-2xl font-bold mb-8">Related TechVantage Guides</h3>
        <div className="grid md:grid-cols-2 gap-10">
          {relatedPosts.map((recommended) => (
            <Link key={recommended.id} href={`/blog/${recommended.slug}`} className="group relative">
              <div className="relative aspect-[16/10] mb-6 overflow-hidden rounded-2xl bg-neutral-100 shadow-md">
                <Image
                  src={recommended.image}
                  alt={recommended.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h4 className="text-xl font-bold group-hover:text-blue-600 transition-colors leading-snug">
                {recommended.title}
              </h4>
            </Link>
          ))}
        </div>
      </footer>
    </article>
  );
}
