import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const postsSrc = fs.readFileSync(path.join(root, 'src', 'lib', 'posts.ts'), 'utf8');

const chunks = postsSrc.split(/\n  \{\s*\n\s*id:/);
const posts = [];

for (let i = 1; i < chunks.length; i++) {
  const c = chunks[i];
  const titleMatch = c.match(/title:\s*("([^"]*)"|'([^']*)')/);
  const slugMatch = c.match(/slug:\s*['"]([^'"]+)['"]/);
  const descMatch = c.match(/description:\s*("([^"]*)"|'([^']*)')/);
  const catMatch = c.match(/category:\s*['"]([^'"]+)['"]/);
  const dateMatch = c.match(/date:\s*['"]([^'"]+)['"]/);
  const authorMatch = c.match(/author:\s*['"]([^'"]+)['"]/);
  if (titleMatch && slugMatch && catMatch && dateMatch) {
    posts.push({
      title: (titleMatch[2] ?? titleMatch[3]).replace(/\\'/g, "'"),
      slug: slugMatch[1],
      url: `https://www.techvantage.blog/blog/${slugMatch[1]}/`,
      description: descMatch ? (descMatch[2] ?? descMatch[3]).replace(/\\'/g, "'") : '',
      category: catMatch[1],
      date: dateMatch[1],
      author: authorMatch ? authorMatch[1] : 'Bihan Madhusankha',
    });
  }
}

posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const byCat = {
  AI: posts.filter((p) => p.category === 'AI'),
  Hardware: posts.filter((p) => p.category === 'Hardware'),
  Software: posts.filter((p) => p.category === 'Software'),
  Tutorials: posts.filter((p) => p.category === 'Tutorials'),
};

const llmsLines = [
  '# TechVantage',
  '',
  '> Independent, fact-checked analysis of artificial intelligence, next-generation hardware, software security, and practical developer guides published at https://www.techvantage.blog/.',
  '',
  'TechVantage is an independent technology publication founded and edited by Bihan Madhusankha (University of Moratuwa, Sri Lanka). Content is published in English and organized across AI, Hardware, Software, and Tutorials. Editorial inquiries: techvantage@techvantage.blog.',
  '',
  '## Core Pages',
  '- [Home](https://www.techvantage.blog/): Latest technology analysis, AI breakdowns, and hardware guides.',
  '- [All Articles](https://www.techvantage.blog/blog/): Complete chronological archive of all published articles.',
  '- [About TechVantage](https://www.techvantage.blog/about/): Editorial standards, founder credentials, and advertising disclosure.',
  '- [Contact](https://www.techvantage.blog/contact/): Direct editorial contact (techvantage@techvantage.blog).',
  '- [Privacy Policy](https://www.techvantage.blog/privacy/): Data, analytics, cookie, and advertising policy.',
  '- [Terms of Service](https://www.techvantage.blog/terms/): Site usage guidelines and technical disclaimers.',
  '',
  '## Categories',
  `- [Artificial Intelligence (${byCat.AI.length} articles)](https://www.techvantage.blog/category/ai/): Frontier models, AI agents, enterprise AI, and policy coverage.`,
  `- [Hardware (${byCat.Hardware.length} articles)](https://www.techvantage.blog/category/hardware/): Smartphones, cameras, AI PCs, GPUs, and consumer device breakdowns.`,
  `- [Software (${byCat.Software.length} articles)](https://www.techvantage.blog/category/software/): Operating systems, platform privacy, cybersecurity, and developer tools.`,
  `- [Tutorials & Guides (${byCat.Tutorials.length} articles)](https://www.techvantage.blog/category/tutorials/): Practical setup guides, 3D/local AI engineering case studies, and developer tool rankings.`,
  '',
  '## Latest Articles',
  ...posts.slice(0, 15).map((p) => `- [${p.title}](${p.url}): ${p.description}`),
  '',
  '## Tutorials & Developer Guides',
  ...byCat.Tutorials.map((p) => `- [${p.title}](${p.url}): ${p.description}`),
  '',
  '## Optional',
  '- [XML Sitemap](https://www.techvantage.blog/sitemap.xml): Complete machine-readable list of indexable URLs.',
  '- [Homepage Markdown](https://www.techvantage.blog/index.md): Lightweight Markdown representation of the homepage.',
  '- [MCP Server Card](https://www.techvantage.blog/.well-known/mcp/server-card.json): Machine-readable metadata for TechVantage WebMCP capabilities.',
  ...posts.slice(15).map((p) => `- [${p.title}](${p.url}): ${p.category} (${p.date})`),
  '',
];

const mdLines = [
  '# TechVantage — AI, Hardware & Software Analysis',
  '',
  '> Independent, fact-checked analysis of AI models, next-gen hardware, software security, and practical developer guides.',
  '',
  '- **Website**: https://www.techvantage.blog/',
  '- **Editor**: Bihan Madhusankha',
  '- **Editorial Contact**: techvantage@techvantage.blog',
  '- **Full Index for LLMs**: https://www.techvantage.blog/llms.txt',
  '- **All Articles**: https://www.techvantage.blog/blog/',
  '',
  '## Topics',
  `- [Artificial Intelligence](https://www.techvantage.blog/category/ai/) (${byCat.AI.length} articles)`,
  `- [Hardware](https://www.techvantage.blog/category/hardware/) (${byCat.Hardware.length} articles)`,
  `- [Software](https://www.techvantage.blog/category/software/) (${byCat.Software.length} articles)`,
  `- [Tutorials & Guides](https://www.techvantage.blog/category/tutorials/) (${byCat.Tutorials.length} articles)`,
  '',
  '## Latest Articles',
  '',
  ...posts.slice(0, 10).flatMap((p) => [
    `### [${p.title}](${p.url})`,
    `*${p.category} · ${p.date} · By ${p.author}*`,
    '',
    p.description,
    '',
  ]),
  '## Editorial & Legal',
  '- [About Us](https://www.techvantage.blog/about/)',
  '- [Contact](https://www.techvantage.blog/contact/) — `techvantage@techvantage.blog`',
  '- [Privacy Policy](https://www.techvantage.blog/privacy/)',
  '- [Terms of Service](https://www.techvantage.blog/terms/)',
  '',
];

fs.writeFileSync(path.join(root, 'public', 'llms.txt'), llmsLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(root, 'public', 'index.md'), mdLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(root, 'public', 'articles-index.json'), JSON.stringify(posts, null, 2), 'utf8');

console.log(`[sync-agent-files] Synced ${posts.length} posts -> llms.txt, index.md, articles-index.json`);
