// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const NOTES_DIR = join(process.cwd(), 'src/content/notes');

function noteLastmods() {
  const map = new Map();
  for (const file of readdirSync(NOTES_DIR)) {
    if (!file.endsWith('.mdx')) continue;
    const raw = readFileSync(join(NOTES_DIR, file), 'utf8');
    const m = raw.match(/pubDate:\s*['"]?(\d{4}-\d{2}-\d{2})/);
    if (m) map.set(`/notes/${file.replace(/\.mdx$/, '')}/`, new Date(m[1]).toISOString());
  }
  return map;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://aditya-verma.me',
  output: 'static',
  security: {
    csp: {
      // Hash scripts per page. Shiki and theme swatches need inline styles.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // Accurate lastmod only where a real date exists (notes have pubDate;
      // projects only carry a year and static pages have no meaningful date).
      serialize(item) {
        const lastmod = noteLastmods().get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
      // github-dark's comment grey (#6a737d) only reaches 3.05:1 against its
      // own #24292e background. Lift it to the theme's secondary text grey so
      // every highlighted token clears WCAG AA without changing the palette.
      transformers: [
        {
          name: 'accessible-code-contrast',
          tokens(tokens) {
            const replace = new Map([['#6a737d', '#8b949e']]);
            return tokens.map((line) =>
              line.map((token) => {
                const fixed = token.color && replace.get(token.color.toLowerCase());
                return fixed ? { ...token, color: fixed } : token;
              }),
            );
          },
        },
      ],
    },
  },
});
