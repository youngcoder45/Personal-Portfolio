import { createSnow } from 'powder-snow';
import { setupSnowyard } from './snowyard';

export function startSnow(): () => void {
  const yard = document.querySelector<HTMLElement>('[data-snowyard]');
  const snowyard = yard ? setupSnowyard(yard) : undefined;

  const snow = createSnow({
    surfaces: '.snow-surface',
    solids: '.snow-solid',
    preset: 'claude-style',
    zIndex: 30,
  });

  snow.cover(32);
  snow.addSnowman({ size: 0.8 });
  let frame = 0;
  let last = performance.now();

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    snowyard?.draw(dt);
  }

  if (snowyard) frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    snowyard?.destroy();
    snow.destroy();
  };
}
