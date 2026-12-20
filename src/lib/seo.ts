import { Metadata } from 'next';

export const SITE_CONFIG = {
  name: 'TechVantage',
  description:
    'Independent, fact-checked analysis of AI models, next-gen hardware, software security, and practical developer guides.',
  url: 'https://www.techvantage.blog',
  ogImage: '/hero/tech_hero_banner.webp',
  email: 'techvantage@techvantage.blog',
};

function normalizeTrailingUrl(url: string): string {
  if (!url) return `${SITE_CONFIG.url}/`;
  if (url.includes('#') || url.includes('?')) return url;
  return url.endsWith('/') ? url : `${url}/`;
}

function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function optimizeMetaTitle(rawTitle: string): { text: string; useBrandSuffix: boolean } {
  const cleaned = rawTitle
    .replace(/\s*[—–\-:|]\s*(?:Full\s+)?Fact-Checked\s+(?:Breakdown|Analysis|Review|Guide)\s*$/i, '')
    .replace(/\s*\|\s*TechVantage\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  const maxTotal = 68;
  const suffixLen = ` | ${SITE_CONFIG.name}`.length; // 14

  if (cleaned.length + suffixLen <= maxTotal) {
    return { text: cleaned, useBrandSuffix: true };
  }

  if (cleaned.length <= maxTotal) {
    return { text: cleaned, useBrandSuffix: false };
  }

  // Trim cleanly at word boundary (preferring natural colon/dash pause when available)
  const slice = cleaned.slice(0, maxTotal - 1);
  const pauseIdx = Math.max(slice.lastIndexOf(': '), slice.lastIndexOf(' — '), slice.lastIndexOf(' - '));
  if (pauseIdx >= 36) {
    return { text: slice.slice(0, pauseIdx).trim(), useBrandSuffix: false };
  }
  const spaceIdx = slice.lastIndexOf(' ');
  const trimmed = (spaceIdx > 36 ? slice.slice(0, spaceIdx) : slice).replace(/[,:;\-—–]+$/, '').trim();
  return { text: `${trimmed}…`, useBrandSuffix: false };
}

function optimizeMetaDescription(rawDesc: string): string {
  const cleaned = rawDesc.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 158) return cleaned;

  // Prefer ending cleanly at a sentence boundary between 95 and 158 chars
  const slice = cleaned.slice(0, 158);
  const sentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (sentenceEnd >= 95) {
    return slice.slice(0, sentenceEnd + 1).trim();
  }

  const trimSlice = cleaned.slice(0, 155);
  const spaceIdx = trimSlice.lastIndexOf(' ');
  const base = (spaceIdx > 90 ? trimSlice.slice(0, spaceIdx) : trimSlice).replace(/[,:;\-—–]+$/, '').trim();
  return `${base}…`;
}

export function constructMetadata({
  title = SITE_CONFIG.name,
  description = SITE_CONFIG.description,
  image = SITE_CONFIG.ogImage,
  icons = '/icon.png',
  noIndex = false,
  path,
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  noIndex?: boolean;
  path?: string;
} = {}): Metadata {
  const normalizedPath = path
    ? path === '/'
      ? '/'
      : `/${path.replace(/^\/+|\/+$/g, '')}/`
    : undefined;

  const isRootDefault = title === SITE_CONFIG.name;
  const optimizedTitle = isRootDefault ? null : optimizeMetaTitle(title);
  const metaDescription = optimizeMetaDescription(description);
  const resolvedOgTitle = isRootDefault
    ? `${SITE_CONFIG.name} — AI, Hardware & Software Analysis`
    : optimizedTitle!.text;

  return {
    title: isRootDefault
      ? {
          default: `${SITE_CONFIG.name} — AI, Hardware & Software Analysis`,
          template: `%s | ${SITE_CONFIG.name}`,
        }
      : optimizedTitle!.useBrandSuffix
        ? optimizedTitle!.text
        : { absolute: optimizedTitle!.text },
    description: metaDescription,
    ...(normalizedPath && {
      alternates: {
        canonical: normalizedPath,
      },
    }),
    openGraph: {
      title: resolvedOgTitle,
      description: metaDescription,
      ...(normalizedPath && {
        url: `${SITE_CONFIG.url}${normalizedPath}`,
      }),
      images: [
        {
          url: image,
        },
      ],
      type: 'website',
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: metaDescription,
      images: [image],
    },
    icons,
    metadataBase: new URL(SITE_CONFIG.url),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}/logo.png`,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Moratuwa',
      addressRegion: 'Western Province',
      addressCountry: 'LK',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'editorial',
        email: SITE_CONFIG.email,
        url: `${SITE_CONFIG.url}/contact/`,
        availableLanguage: ['English', 'Sinhala'],
      },
    ],
    founder: {
      '@type': 'Person',
      name: 'Bihan Madhusankha',
      url: `${SITE_CONFIG.url}/about/`,
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    inLanguage: 'en',
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function generateHomepageCollectionSchema(
  posts: {
    title: string;
    slug: string;
    description: string;
    date: string;
    image: string;
    author: string;
  }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.url}/#webpage`,
    name: `${SITE_CONFIG.name} — Latest Tech News, AI & Hardware Guides`,
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    about: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          url: `${SITE_CONFIG.url}/blog/${post.slug}/`,
          datePublished: post.date,
          image: post.image.startsWith('http')
            ? post.image
            : `${SITE_CONFIG.url}${post.image}`,
          author: {
            '@type': 'Person',
            name: post.author,
            url: `${SITE_CONFIG.url}/about/`,
          },
          publisher: {
            '@id': `${SITE_CONFIG.url}/#organization`,
          },
        },
      })),
    },
  };
}

export function generateBlogPostSchema({
  title,
  description,
  date,
  dateModified,
  url,
  image,
  author = 'Bihan Madhusankha',
}: {
  title: string;
  description: string;
  date: string;
  dateModified?: string;
  url: string;
  image: string;
  author?: string;
}) {
  const normalizedUrl = normalizeTrailingUrl(url);
  const absoluteImage = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': normalizedUrl,
    },
    headline: title,
    description: description,
    image: absoluteImage,
    datePublished: date,
    dateModified: dateModified ?? date,
    url: normalizedUrl,
    author: {
      '@type': 'Person',
      name: author,
      url: `${SITE_CONFIG.url}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
  };
}

export function generateTechnicalArticleSchema({
  title,
  description,
  date,
  dateModified,
  url,
  image,
  author = 'Bihan Madhusankha',
  dependencies = [],
  proficiencyLevel = 'Intermediate',
}: {
  title: string;
  description: string;
  date: string;
  dateModified?: string;
  url: string;
  image: string;
  author?: string;
  dependencies?: string[];
  proficiencyLevel?: string;
}) {
  const normalizedUrl = normalizeTrailingUrl(url);
  const absoluteImage = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': normalizedUrl,
    },
    headline: title,
    description: description,
    image: absoluteImage,
    datePublished: date,
    dateModified: dateModified ?? date,
    url: normalizedUrl,
    author: {
      '@type': 'Person',
      name: author,
      url: `${SITE_CONFIG.url}/about/`,
    },
    proficiencyLevel: proficiencyLevel,
    dependencies: dependencies.join(', '),
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/logo.png`,
      },
    },
  };
}

export function generateProductReviewSchema({
  title,
  itemReviewed,
  reviewRating,
  author = 'Bihan Madhusankha',
  pros = [],
  cons = [],
}: {
  title: string;
  itemReviewed: string;
  reviewRating: number;
  author?: string;
  pros?: string[];
  cons?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    headline: title,
    itemReviewed: {
      '@type': 'Thing',
      name: itemReviewed,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: reviewRating,
      bestRating: 5,
    },
    author: {
      '@type': 'Person',
      name: author,
      url: `${SITE_CONFIG.url}/about/`,
    },
    positiveNotes: {
      '@type': 'ItemList',
      itemListElement: pros.map((pro, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: pro,
      })),
    },
    negativeNotes: {
      '@type': 'ItemList',
      itemListElement: cons.map((con, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: con,
      })),
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: stripMarkdownFormatting(faq.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripMarkdownFormatting(faq.answer),
      },
    })),
  };
}

export function generateHowToSchema({
  name,
  description,
  steps,
  image,
}: {
  name: string;
  description: string;
  steps: { name: string; text: string; image?: string }[];
  image: string;
}) {
  const absoluteImage = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: name,
    description: description,
    image: absoluteImage,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      name: step.name,
      itemListElement: [
        {
          '@type': 'HowToDirection',
          text: step.text,
        },
      ],
      url: `${SITE_CONFIG.url}/blog/#step${index + 1}`,
      ...(step.image && { image: step.image }),
    })),
  };
}
