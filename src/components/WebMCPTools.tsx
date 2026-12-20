'use client';

import { useEffect } from 'react';

interface ArticleSummary {
  title: string;
  slug: string;
  url: string;
  description: string;
  category: string;
  date: string;
  author: string;
}

interface WebMCPToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<{
    content: Array<{ type: 'text'; text: string }>;
    isError?: boolean;
  }>;
}

interface ModelContextLike {
  registerTool?: (
    tool: WebMCPToolDefinition,
    options?: { signal?: AbortSignal }
  ) => unknown;
}

let cachedArticles: ArticleSummary[] | null = null;

async function loadArticles(): Promise<ArticleSummary[]> {
  if (cachedArticles) return cachedArticles;
  const res = await fetch('/articles-index.json');
  if (!res.ok) throw new Error(`Failed to fetch articles index (${res.status})`);
  const data = (await res.json()) as ArticleSummary[];
  cachedArticles = data;
  return data;
}

export function WebMCPTools() {
  useEffect(() => {
    const navMc = (navigator as Navigator & { modelContext?: ModelContextLike }).modelContext;
    const docMc = (document as Document & { modelContext?: ModelContextLike }).modelContext;
    const mc = navMc && typeof navMc.registerTool === 'function'
      ? navMc
      : docMc && typeof docMc.registerTool === 'function'
        ? docMc
        : null;

    if (!mc || typeof mc.registerTool !== 'function') return;

    const controller = new AbortController();

    const tools: WebMCPToolDefinition[] = [
      {
        name: 'search_articles',
        description:
          'Search TechVantage articles by keyword and optional category (AI, Hardware, Software, Tutorials). Returns matching titles, dates, summaries, and canonical URLs.',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Search keyword or phrase to match against article titles and descriptions.',
            },
            category: {
              type: 'string',
              enum: ['AI', 'Hardware', 'Software', 'Tutorials'],
              description: 'Optional category filter.',
            },
            limit: {
              type: 'number',
              description: 'Maximum number of matching articles to return (default 5, max 20).',
            },
          },
          required: ['query'],
        },
        execute: async (args = {}) => {
          try {
            const query = String(args.query ?? '').trim().toLowerCase();
            const category = args.category ? String(args.category).toLowerCase() : null;
            const limit = Math.min(Math.max(Number(args.limit ?? 5) || 5, 1), 20);
            const articles = await loadArticles();

            const matches = articles
              .filter((a) => {
                if (category && a.category.toLowerCase() !== category) return false;
                if (!query) return true;
                return (
                  a.title.toLowerCase().includes(query) ||
                  a.description.toLowerCase().includes(query) ||
                  a.category.toLowerCase().includes(query)
                );
              })
              .slice(0, limit);

            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ totalMatches: matches.length, articles: matches }, null, 2),
                },
              ],
            };
          } catch (error) {
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({
                    error: error instanceof Error ? error.message : 'Search failed',
                  }),
                },
              ],
              isError: true,
            };
          }
        },
      },
      {
        name: 'get_latest_articles',
        description:
          'Get the most recent articles published on TechVantage, optionally filtered by category.',
        inputSchema: {
          type: 'object',
          properties: {
            category: {
              type: 'string',
              enum: ['AI', 'Hardware', 'Software', 'Tutorials'],
              description: 'Optional category filter.',
            },
            limit: {
              type: 'number',
              description: 'Number of articles to return (default 5, max 20).',
            },
          },
        },
        execute: async (args = {}) => {
          try {
            const category = args.category ? String(args.category).toLowerCase() : null;
            const limit = Math.min(Math.max(Number(args.limit ?? 5) || 5, 1), 20);
            const articles = await loadArticles();
            const filtered = category
              ? articles.filter((a) => a.category.toLowerCase() === category)
              : articles;

            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(
                    { count: Math.min(filtered.length, limit), articles: filtered.slice(0, limit) },
                    null,
                    2
                  ),
                },
              ],
            };
          } catch (error) {
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({
                    error: error instanceof Error ? error.message : 'Unable to fetch latest articles',
                  }),
                },
              ],
              isError: true,
            };
          }
        },
      },
      {
        name: 'get_editorial_contact',
        description:
          'Retrieve TechVantage publisher information, editorial email, contact page, and machine-readable policy URLs.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: async () => ({
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  publication: 'TechVantage',
                  editor: 'Bihan Madhusankha',
                  location: 'Moratuwa, Western Province, Sri Lanka',
                  email: 'techvantage@techvantage.blog',
                  website: 'https://www.techvantage.blog/',
                  contactPage: 'https://www.techvantage.blog/contact/',
                  aboutPage: 'https://www.techvantage.blog/about/',
                  privacyPolicy: 'https://www.techvantage.blog/privacy/',
                  llmsTxt: 'https://www.techvantage.blog/llms.txt',
                  sitemap: 'https://www.techvantage.blog/sitemap.xml',
                },
                null,
                2
              ),
            },
          ],
        }),
      },
    ];

    for (const tool of tools) {
      try {
        mc.registerTool(tool, { signal: controller.signal });
      } catch {
        try {
          mc.registerTool(tool);
        } catch {
          // Ignore registration errors on unsupported runtime shims
        }
      }
    }

    return () => {
      controller.abort();
    };
  }, []);

  return null;
}
