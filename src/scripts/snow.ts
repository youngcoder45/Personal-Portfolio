import { setupSnowyard } from './snowyard';

type Flake = { x: number; y: number; size: number; speed: number; drift: number; phase: number };

function newFlake(width: number, height = 0): Flake {
  return {
    x: Math.random() * width,
    y: height ? Math.random() * height : -4,
    size: 0.7 + Math.random() * 1.8,
    speed: 17 + Math.random() * 28,
    drift: Math.random() * 16 - 8,
    phase: Math.random() * Math.PI * 2,
  };
}

export function startSnow(): () => void {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return () => undefined;
  const ctx = context;
  canvas.className = 'christmas-snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);

  let flakes: Flake[];
  let width: number;
  let height: number;
  let frame: number;
  let last = 0;
  const yard = document.querySelector<HTMLElement>('[data-snowyard]');
  const snowyard = yard ? setupSnowyard(yard) : undefined;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    flakes = Array.from({ length: Math.min(78, Math.max(25, Math.round(width / 15))) }, () => newFlake(width, height));
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < 31) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      flake.phase += dt * 0.9;
      flake.x = (flake.x + width + (flake.drift + Math.sin(flake.phase) * 13) * dt) % width;
      flake.y += flake.speed * dt;
      if (flake.y - flake.size > height) {
        flakes[i] = newFlake(width);
        continue;
      }

      ctx.fillStyle = flake.size > 1.8 ? '#f7fff4b8' : '#f7fff480';
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      ctx.fill();
    }

    snowyard?.draw(dt);
  }

  resize();
  frame = requestAnimationFrame(draw);
  window.addEventListener('resize', resize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    snowyard?.destroy();
    canvas.remove();
  };
}
