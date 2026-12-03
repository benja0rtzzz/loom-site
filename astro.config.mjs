// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import { readdirSync, readFileSync } from 'node:fs';

const site = 'https://benja0rtzzz.github.io';
const base = '/loom-site';
const sections = ['getting-started', 'concepts', 'agents', 'guides', 'deploy', 'reference'];

// One line per page for llms.txt: its Markdown copy, title and description, in sidebar order.
function pageIndex() {
  const lines = [];
  for (const dir of sections) {
    const pages = readdirSync(`src/content/docs/${dir}`)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const head = readFileSync(`src/content/docs/${dir}/${f}`, 'utf8').split('---')[1];
        const field = (k) => head.match(new RegExp(`^${k}: (.*)$`, 'm'))?.[1] ?? '';
        return { slug: `${dir}/${f.slice(0, -3)}`, title: field('title'), desc: field('description'),
                 order: Number(head.match(/order: (\d+)/)?.[1] ?? 99) };
      })
      .sort((a, b) => a.order - b.order);
    for (const p of pages) lines.push(`- [${p.title}](${site}${base}/${p.slug}.md): ${p.desc}`);
  }
  return lines.join('\n');
}

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'Loom',
      description:
        'A goal-directed reasoning framework. The model proposes; deterministic code disposes.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/benja0rtzzz/loom' }],
      customCss: ['./src/styles/theme.css'],
      components: { PageTitle: './src/components/PageTitle.astro' },
      lastUpdated: false,
      plugins: [
        starlightLlmsTxt({
          projectName: 'Loom',
          details: [
            '- Loom is a Python framework (uv, FastAPI, SQLite). An agent is one YAML file, a *bundle*.',
            '- The model never executes anything: it proposes, and Loom validates, gates and runs.',
            '- Every page is also served as Markdown: append `.md` to its URL.',
            '',
            'Pages, as Markdown:',
            '',
            pageIndex(),
          ].join('\n'),
        }),
      ],
      sidebar: [
        { label: 'Get started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Concepts', items: [{ autogenerate: { directory: 'concepts' } }] },
        { label: 'Agents', items: [{ autogenerate: { directory: 'agents' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Deploy', items: [{ autogenerate: { directory: 'deploy' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
      ],
    }),
  ],
});
