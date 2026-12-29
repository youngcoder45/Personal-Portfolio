// @ts-check
import { defineConfig } from 'astro/config';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const ROOT = process.cwd();
const NOTES_DIR = join(ROOT, 'src/content/notes');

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

const noteMods = noteLastmods();
/** @type {Map<string, string | undefined>} */
const gitDates = new Map();

/**
 * Last commit date for a source file, or undefined when git is unavailable.
 * @param {string} relPath
 * @returns {string | undefined}
 */
function gitLastmod(relPath) {
  if (gitDates.has(relPath)) return gitDates.get(relPath);
  let value;
  if (existsSync(join(ROOT, relPath))) {
    try {
      const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', relPath], {
        cwd: ROOT,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      if (out) value = new Date(out).toISOString();
    } catch {
      value = undefined;
    }
  }
  gitDates.set(relPath, value);
  return value;
}

/**
 * Map a sitemap URL path to the page or content source file.
 * @param {string} pathname
 * @returns {string | undefined}
 */
function sourceFor(pathname) {
  if (pathname === '/') return 'src/pages/index.astro';
  const segments = pathname.replace(/^\/|\/$/g, '').split('/').filter(Boolean);
  if (segments.length === 1) {
    return [`src/pages/${segments[0]}/index.astro`, `src/pages/${segments[0]}.astro`].find((candidate) =>
      existsSync(join(ROOT, candidate)),
    );
  }
  if (segments.length === 2 && segments[0] === 'notes') return `src/content/notes/${segments[1]}.mdx`;
  if (segments.length === 2 && segments[0] === 'projects') return `src/content/projects/${segments[1]}.mdx`;
  if (segments.length === 2 && segments[0] === 'components') {
    const componentFile = `registry/youngcoder45/${segments[1]}/${segments[1]}.tsx`;
    return existsSync(join(ROOT, componentFile)) ? componentFile : undefined;
  }
  return undefined;
}

/**
 * Resolve the last modified date for a sitemap entry.
 * @param {string} url
 * @returns {string | undefined}
 */
function lastmodFor(url) {
  const pathname = new URL(url).pathname;
  const source = sourceFor(pathname);
  return (source ? gitLastmod(source) : undefined) ?? noteMods.get(pathname);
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
      // Keep utility/diagnostic pages out of search indexes.
      filter(page) {
        const pathname = new URL(page).pathname;
        return pathname !== '/status/' && pathname !== '/404.html' && pathname !== '/404/';
      },
      // Last modified date from the source file's last git commit, falling
      // back to note publication dates when git history is not available.
      serialize(item) {
        const lastmod = lastmodFor(item.url);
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
