export {};

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let startMatrix: typeof import('./matrix').startMatrix | undefined;
let stop: (() => void) | undefined;
let generation = 0;

async function sync() {
  const selected = root.dataset.theme === 'hacker';

  if (!selected || reducedMotion.matches) {
    generation++;
    stop?.();
    stop = undefined;
    return;
  }

  if (stop) return;
  const run = ++generation;
  startMatrix ??= (await import('./matrix')).startMatrix;
  if (run !== generation || stop) return;
  if (root.dataset.theme === 'hacker' && !reducedMotion.matches) {
    stop = startMatrix();
  }
}

new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
reducedMotion.addEventListener('change', sync);
void sync();
