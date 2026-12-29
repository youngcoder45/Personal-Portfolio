export {};

const theme = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector<HTMLButtonElement>('#christmasSnowToggle');
const pauseKey = 'av-snow-paused';
let paused = false;
try { paused = localStorage.getItem(pauseKey) === '1'; } catch { /* Storage can be blocked. */ }

let startSnow: typeof import('./snow').startSnow | undefined;
let stop: (() => void) | undefined;

async function sync() {
  const selected = theme.dataset.theme === 'christmas';
  if (toggle) {
    toggle.hidden = !selected || reducedMotion.matches;
    toggle.textContent = paused ? 'Resume snowfall' : 'Pause snowfall';
  }

  if (!selected || paused || reducedMotion.matches || document.hidden) {
    stop?.();
    stop = undefined;
    return;
  }

  startSnow ??= (await import('./snow')).startSnow;
  if (theme.dataset.theme === 'christmas' && !paused && !reducedMotion.matches && !document.hidden) {
    stop ??= startSnow();
  }
}

toggle?.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem(pauseKey, paused ? '1' : '0'); } catch { /* Storage can be blocked. */ }
  void sync();
});
new MutationObserver(sync).observe(theme, { attributes: true, attributeFilter: ['data-theme'] });
reducedMotion.addEventListener('change', sync);
document.addEventListener('visibilitychange', sync);
void sync();
