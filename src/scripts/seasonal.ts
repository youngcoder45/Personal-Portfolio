export {};

// Load a seasonal theme's CSS and effects only when that theme is active.
// This keeps their size off every page for visitors using other themes.
import christmasCss from '../styles/christmas.css?url';
import halloweenCss from '../styles/halloween.css?url';
import newyearCss from '../styles/newyear.css?url';
import hackerCss from '../styles/hacker.css?url';

const root = document.documentElement;
type SeasonalTheme = 'christmas' | 'halloween' | 'newyear' | 'hacker';

const cssUrls: Record<SeasonalTheme, string> = {
  christmas: christmasCss,
  halloween: halloweenCss,
  newyear: newyearCss,
  hacker: hackerCss,
};

const loaders: Record<SeasonalTheme, () => Promise<unknown>> = {
  christmas: async () => {
    await loadCss(cssUrls.christmas);
    await import('./christmas-theme');
  },
  halloween: () => loadCss(cssUrls.halloween),
  newyear: async () => {
    await loadCss(cssUrls.newyear);
    if (window.location.pathname === '/') await import('./newyear-theme');
  },
  hacker: async () => {
    await loadCss(cssUrls.hacker);
    await import('./hacker-theme');
  },
};

function loadCss(href: string): Promise<void> {
  const existing = document.querySelector<HTMLLinkElement>(`link[rel="stylesheet"][href="${href}"]`);
  if (existing) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.addEventListener('load', () => resolve());
    link.addEventListener('error', () => reject(new Error(`Unable to load ${href}`)));
    document.head.appendChild(link);
  });
}

const loaded = new Set<SeasonalTheme>();

function sync() {
  const id = root.dataset.theme;
  if (!id || !(id in loaders) || loaded.has(id as SeasonalTheme)) return;
  loaded.add(id as SeasonalTheme);
  void loaders[id as SeasonalTheme]();
}

new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
sync();
