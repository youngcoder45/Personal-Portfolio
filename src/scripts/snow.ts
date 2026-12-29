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

  const cell = 8;
  let flakes: Flake[];
  let powder: Float32Array;
  let width: number;
  let height: number;
  let floor: number;
  let frame: number;
  let last = 0;
  let pointerX: number | undefined;
  const footer = document.querySelector('.ubar');
  const yard = document.querySelector<HTMLElement>('[data-snowyard]');
  const snowyard = yard ? setupSnowyard(yard) : undefined;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    floor = Math.min(height, footer?.getBoundingClientRect().top ?? height);
    flakes = Array.from({ length: Math.min(78, Math.max(25, Math.round(width / 15))) }, () => newFlake(width, height));
    powder = Float32Array.from({ length: Math.ceil(width / cell) + 1 }, (_, i) => 1.4 + Math.sin(i * 0.38) ** 2 * 2);
    pointerX = undefined;
  }

  function brush(event: PointerEvent) {
    if (event.pointerType === 'touch' || Math.abs(event.clientY - floor) > 24) {
      pointerX = undefined;
      return;
    }

    const from = Math.floor((pointerX ?? event.clientX) / cell);
    const to = Math.floor(event.clientX / cell);
    pointerX = event.clientX;
    const direction = Math.sign(to - from);
    const next = to + direction * 2;
    if (!direction || next < 0 || next >= powder.length) return;

    for (let i = Math.max(0, to - 2); i <= Math.min(powder.length - 1, to + 2); i++) {
      if (i === next) continue;
      const swept = Math.min(powder[i] * 0.45, 18 - powder[next]);
      powder[i] -= swept;
      powder[next] += swept;
    }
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
      const column = Math.floor(flake.x / cell);
      if (flake.y + flake.size >= floor - powder[column]) {
        powder[column] = Math.min(18, powder[column] + flake.size * 0.64);
        flakes[i] = newFlake(width);
        continue;
      }

      ctx.fillStyle = flake.size > 1.8 ? '#f7fff4b8' : '#f7fff480';
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ebf8edc4';
    ctx.beginPath();
    ctx.moveTo(0, floor);
    for (let i = 0; i < powder.length; i++) {
      const next = powder[i + 1] ?? powder[i];
      ctx.quadraticCurveTo(i * cell, floor - powder[i], (i + 0.5) * cell, floor - (powder[i] + next) / 2);
    }
    ctx.lineTo(width + cell, floor);
    ctx.fill();
    snowyard?.draw(dt);
  }

  resize();
  frame = requestAnimationFrame(draw);
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', brush, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', brush);
    snowyard?.destroy();
    canvas.remove();
  };
}
