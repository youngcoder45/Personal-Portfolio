export {};

const theme = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pauseKey = 'av-snow-paused';
let paused = false;
try { paused = localStorage.getItem(pauseKey) === '1'; } catch { /* Storage can be blocked. */ }

let startSnow: typeof import('./snow').startSnow | undefined;
let stop: (() => void) | undefined;

async function sync() {
  const selected = theme.dataset.theme === 'christmas';

  if (!selected || paused || reducedMotion.matches) {
    stop?.();
    stop = undefined;
    return;
  }

  startSnow ??= (await import('./snow')).startSnow;
  if (theme.dataset.theme === 'christmas' && !paused && !reducedMotion.matches) {
    stop ??= startSnow();
  }
}

window.addEventListener('aditya:toggle-snowfall', () => {
  if (theme.dataset.theme !== 'christmas' || reducedMotion.matches) return;
  paused = !paused;
  try { localStorage.setItem(pauseKey, paused ? '1' : '0'); } catch { /* Storage can be blocked. */ }
  void sync();
});
new MutationObserver(sync).observe(theme, { attributes: true, attributeFilter: ['data-theme'] });
reducedMotion.addEventListener('change', sync);
void sync();
