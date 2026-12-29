// Generates public/og.png the 1200x630 social preview card.
// Rendered from an inline SVG using the site's design tokens (see global.css).
// Run automatically before `astro build` via the `prebuild` npm script.
import { writeFile, mkdir, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error(
    'sharp is required to generate public/og.png. Install dev dependencies with `npm ci`.',
  );
  process.exit(1);
}

const W = 1200;
const H = 630;

const BG = '#0b0f14';
const BG_2 = '#0f141b';
const BORDER = '#1d2834';
const BORDER_HI = '#31414f';
const FG = '#c3cdd8';
const FG_STRONG = '#e7edf3';
const FG_DIM = '#78879b';
const GREEN = '#4ade80';
const BLUE = '#67a7f0';
const MAGENTA = '#c780dd';
const GRID = 'rgba(140, 165, 190, 0.05)';
const MONO =
  '"FiraCode Nerd Font Propo", "Fira Code", "JetBrains Mono", "DejaVu Sans Mono", monospace';
const escapeXml = (text) =>
  String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const boxes = [
  { text: 'rust', color: '#c3cdd8' },
  { text: 'niri', color: '#c3cdd8' },
  { text: 'zsh', color: '#c3cdd8' },
];

function windowChrome() {
  return `
  <rect x="56" y="56" width="1088" height="518" rx="10" fill="${BG}" stroke="${BORDER}" stroke-width="2"/>
  <rect x="58" y="58" width="1084" height="50" rx="9" fill="${BG_2}" stroke="${BORDER}"/>
  <circle cx="82" cy="83" r="6" fill="#e06c75"/>
  <circle cx="104" cy="83" r="6" fill="#e7c66b"/>
  <circle cx="126" cy="83" r="6" fill="#4ade80"/>
  <text x="148" y="90" font-family='${MONO}' font-size="17" fill="${FG_DIM}">aditya@arch: ~/dev/portfolio</text>
  <text x="1124" y="90" font-family='${MONO}' font-size="16" fill="${FG_DIM}" text-anchor="end">tty1 · niri · aditya-verma.me</text>`;
}

function boxesRow(x, y, w, h) {
  return boxes
    .map((b, i) => {
      const bx = x + i * (w + 10);
      return `<rect x="${bx}" y="${y}" width="${w}" height="${h}" rx="5" fill="${BG_2}" stroke="${BORDER_HI}"/>
      <text x="${bx + w / 2}" y="${y + h - 7}" font-family='${MONO}' font-size="15" fill="${b.color}" text-anchor="middle">${b.text}</text>`;
    })
    .join('\n  ');
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
      <path d="M 26 0 L 0 0 0 26" fill="none" stroke="${GRID}" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>

  ${windowChrome()}

  <text x="84" y="168" font-family='${MONO}' font-size="21" fill="${FG_DIM}">$ whoami</text>

  <text x="84" y="258" font-family='${MONO}' font-size="26" fill="${GREEN}">❯</text>
  <text x="122" y="256" font-family='${MONO}' font-size="72" fill="${FG_STRONG}">Aditya Verma</text>
  <rect x="760" y="198" width="26" height="52" fill="${GREEN}" rx="2"/>
  <rect x="792" y="198" width="6" height="52" fill="${GREEN}"/>

  <text x="122" y="316" font-family='${MONO}' font-size="33" fill="${GREEN}">Systems &amp; Backend Developer</text>

  <text x="122" y="366" font-family='${MONO}' font-size="22" fill="${FG}">C · C++ · Rust · Python · Linux · ESP32 · FOSS</text>

  <line x1="122" y1="402" x2="1078" y2="402" stroke="${BORDER}" stroke-width="2"/>

  ${boxesRow(122, 424, 62, 28)}

  <text x="929" y="430" font-family='${MONO}' font-size="18" fill="${FG_DIM}">thecodeversehub.tech</text>
  <text x="929" y="452" font-family='${MONO}' font-size="18" fill="${FG_DIM}">code. study. research. repeat.</text>

  <text x="122" y="520" font-family='${MONO}' font-size="22" fill="${BLUE}">https://aditya-verma.me</text>
  <text x="1078" y="520" font-family='${MONO}' font-size="22" fill="${MAGENTA}" text-anchor="end">@youngcoder45</text>
</svg>`;

await mkdir('public', { recursive: true });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
const existing = await readFile('public/og.png').catch(() => null);

if (existing && existing.equals(png)) {
  console.log(`og.png unchanged: ${png.length} bytes`);
} else {
  await writeFile('public/og.png', png);
  console.log(`og.png written: ${png.length} bytes`);
}

const { items } = JSON.parse(await readFile('registry.json', 'utf8'));
await mkdir('public/og/components', { recursive: true });
await Promise.all(items.map(({ name, title, categories }) => {
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${BG}"/>
    ${windowChrome()}
    <text x="84" y="220" font-family='${MONO}' font-size="24" fill="${GREEN}">@youngcoder45 / ${escapeXml(name)}</text>
    <text x="84" y="330" font-family='${MONO}' font-size="56" fill="${FG_STRONG}">${escapeXml(title)}</text>
    <text x="84" y="400" font-family='${MONO}' font-size="25" fill="${FG}">React + TypeScript · ${escapeXml(categories.join(', '))} · MIT</text>
  </svg>`;
  return sharp(Buffer.from(card)).png().toFile(`public/og/components/${name}.png`);
}));

function readFrontmatter(raw) {
  const block = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const get = (key) => {
    const match = block.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
    return match ? match[1].trim().replace(/^['"]|['"]$/g, '') : '';
  };
  const list = (key) => {
    const match = block.match(new RegExp(`^${key}:\\s*\\[(.*?)\\]`, 'm'));
    return match
      ? match[1].split(',').map((part) => part.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean)
      : [];
  };
  return { get, list, block };
}

function wrapText(text, maxChars, maxLines) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    if (!line) {
      line = word;
    } else if (`${line} ${word}`.length <= maxChars) {
      line = `${line} ${word}`;
    } else {
      lines.push(line);
      line = word;
    }
    if (lines.length === maxLines) break;
  }
  if (line && lines.length < maxLines) lines.push(line);
  // If the text still has words, truncate the last line with an ellipsis.
  const shown = lines.join(' ');
  if (shown.split(' ').length < words.length) {
    const last = lines[lines.length - 1] ?? '';
    lines[lines.length - 1] = `${last.slice(0, Math.max(0, maxChars - 1)).trimEnd()}…`;
  }
  return lines;
}

function contentCard({ kicker, title, description, meta }) {
  const titleLines = wrapText(title, 26, 2);
  const descLines = wrapText(description, 62, 2);
  const titleSize = titleLines.some((line) => line.length > 21) ? 44 : 54;
  const titleStart = 238;
  const descStart = titleStart + (titleLines.length - 1) * 56 + 58;
  const titleSvg = titleLines
    .map(
      (line, index) =>
        `<text x="84" y="${titleStart + index * 56}" font-family='${MONO}' font-size="${titleSize}" fill="${FG_STRONG}">${escapeXml(line)}</text>`,
    )
    .join('\n    ');
  const descSvg = descLines
    .map(
      (line, index) =>
        `<text x="84" y="${descStart + index * 34}" font-family='${MONO}' font-size="23" fill="${FG}">${escapeXml(line)}</text>`,
    )
    .join('\n    ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${BG}"/>
    <rect width="${W}" height="${H}" fill="url(#grid)"/>
    <defs>
      <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M 26 0 L 0 0 0 26" fill="none" stroke="${GRID}" stroke-width="1"/>
      </pattern>
    </defs>
    ${windowChrome()}
    <text x="84" y="172" font-family='${MONO}' font-size="22" fill="${GREEN}">@youngcoder45 / ${escapeXml(kicker)}</text>
    ${titleSvg}
    ${descSvg}
    <line x1="84" y1="466" x2="1078" y2="466" stroke="${BORDER}" stroke-width="2"/>
    <text x="84" y="512" font-family='${MONO}' font-size="20" fill="${BLUE}">${escapeXml(meta)}</text>
    <text x="1078" y="512" font-family='${MONO}' font-size="20" fill="${MAGENTA}" text-anchor="end">aditya-verma.me</text>
  </svg>`;
}

const notesDir = 'src/content/notes';
const noteFiles = (await readdir(notesDir)).filter((file) => file.endsWith('.mdx'));
await mkdir('public/og/notes', { recursive: true });
await Promise.all(
  noteFiles.map(async (file) => {
    const raw = await readFile(join(notesDir, file), 'utf8');
    const fm = readFrontmatter(raw);
    if (/^draft:\s*true/m.test(fm.block)) return;
    const id = file.replace(/\.mdx$/, '');
    const tags = fm.list('tags').slice(0, 4).map((tag) => `#${tag}`).join(' ');
    const date = fm.get('pubDate');
    const card = contentCard({
      kicker: `notes/${id}`,
      title: fm.get('title'),
      description: fm.get('description'),
      meta: [date ? `Published ${date}` : '', tags].filter(Boolean).join(' · '),
    });
    return sharp(Buffer.from(card)).png().toFile(`public/og/notes/${id}.png`);
  }),
);

const projectsDir = 'src/content/projects';
const projectFiles = (await readdir(projectsDir)).filter((file) => file.endsWith('.mdx'));
await mkdir('public/og/projects', { recursive: true });
await Promise.all(
  projectFiles.map(async (file) => {
    const raw = await readFile(join(projectsDir, file), 'utf8');
    const fm = readFrontmatter(raw);
    const id = file.replace(/\.mdx$/, '');
    const language = fm.get('language');
    const stack = fm
      .list('stack')
      .filter((item) => item.toLowerCase() !== language.toLowerCase())
      .slice(0, 3);
    const year = fm.get('year');
    const card = contentCard({
      kicker: `projects/${id}`,
      title: fm.get('title'),
      description: fm.get('blurb'),
      meta: [language, ...stack, year].filter(Boolean).join(' · '),
    });
    return sharp(Buffer.from(card)).png().toFile(`public/og/projects/${id}.png`);
  }),
);
