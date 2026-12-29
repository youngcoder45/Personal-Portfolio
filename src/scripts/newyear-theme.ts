export {};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let startFireworks: typeof import('./fireworks').startFireworks | undefined;
let stop: (() => void) | undefined;
let generation = 0;

async function sync() {
  const selected = root.dataset.theme === 'newyear';

  if (!selected || reducedMotion.matches) {
    generation++;
    stop?.();
    stop = undefined;
    return;
  }

  if (stop) return;
  const run = ++generation;
  startFireworks ??= (await import('./fireworks')).startFireworks;
  if (run !== generation || stop) return;
  if (root.dataset.theme === 'newyear' && !reducedMotion.matches) {
    stop = startFireworks();
  }
}

new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
reducedMotion.addEventListener('change', sync);
void sync();
