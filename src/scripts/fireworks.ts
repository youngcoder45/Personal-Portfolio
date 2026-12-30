type Color = readonly [number, number, number];
type BurstStyle = 'peony' | 'ring' | 'willow' | 'chrysanthemum' | 'palm' | 'heart';

type Particle = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  shimmer: boolean;
};

type Rocket = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  startX: number;
  startY: number;
  age: number;
  duration: number;
  gravity: number;
  color: Color;
  style: BurstStyle;
};

type Star = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  brightness: number;
};

const COLORS: Color[] = [
  [255, 209, 102],
  [255, 247, 224],
  [255, 123, 149],
  [125, 232, 227],
  [215, 155, 255],
  [116, 226, 184],
  [130, 184, 255],
];

const CHAMPAGNE: Color = [255, 247, 224];
const STYLES: BurstStyle[] = [
  'peony',
  'peony',
  'chrysanthemum',
  'chrysanthemum',
  'ring',
  'ring',
  'willow',
  'palm',
  'heart',
];
const ROCKET_GRAVITY = 55;
const MAX_PARTICLES = 2200;

const rgba = ([r, g, b]: Color, alpha: number) =>
  `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)]!;
}

export function startFireworks(): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => undefined;
  const compact = matchMedia('(max-width: 720px), (hover: none) and (pointer: coarse)').matches;
  const density = compact ? 0.38 : 1;
  const launchEvent = compact ? 'click' : 'pointerdown';
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return () => undefined;
  const ctx = context;
  canvas.className = 'newyear-fireworks';
  canvas.setAttribute('aria-hidden', 'true');
  // Keep the overlay pinned to the viewport even if the stylesheet is late.
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:15;';
  document.body.append(canvas);

  const rockets: Rocket[] = [];
  const particles: Particle[] = [];
  const stars: Star[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = performance.now();
  let elapsed = 0;
  let nextLaunch = 0.4;
  let destroyed = false;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = compact ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.lineCap = 'round';

    stars.length = 0;
    if (compact) return;
    const count = Math.min(90, Math.max(32, Math.round((width * height) / 26000)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.88,
        radius: 0.5 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
        brightness: 0.15 + Math.random() * 0.3,
      });
    }
  }

  function addParticle(
    x: number,
    y: number,
    vx: number,
    vy: number,
    color: Color,
    size: number,
    life: number,
    gravity: number,
    drag: number,
    shimmer: boolean,
  ) {
    if (particles.length >= (compact ? 120 : MAX_PARTICLES)) return;
    particles.push({
      x,
      y,
      px: x,
      py: y,
      vx,
      vy,
      life,
      maxLife: life,
      size,
      color: `rgb(${color.join(',')})`,
      gravity,
      drag,
      shimmer,
    });
  }

  function launchRocket(targetX?: number, targetY?: number) {
    if (rockets.length >= (compact ? 3 : 16) || width === 0) return;
    const tx = clamp(targetX ?? width * (0.14 + Math.random() * 0.72), 20, Math.max(20, width - 20));
    const ty = clamp(targetY ?? height * (0.14 + Math.random() * 0.34), 70, Math.max(70, height * 0.62));
    const startX = clamp(tx + (Math.random() - 0.5) * width * 0.12, 10, Math.max(10, width - 10));
    const startY = height + 8;
    const duration = 0.85 + Math.random() * 0.4;
    const rise = startY - ty;
    rockets.push({
      x: startX,
      y: startY,
      px: startX,
      py: startY,
      vx: (tx - startX) / duration,
      vy: -(rise + 0.5 * ROCKET_GRAVITY * duration * duration) / duration,
      startX,
      startY,
      age: 0,
      duration,
      gravity: ROCKET_GRAVITY,
      color: pick(COLORS),
      style: pick(STYLES),
    });
    if (frame === 0) {
      canvas.style.visibility = '';
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function burst(x: number, y: number, color: Color, style: BurstStyle) {
    if (style === 'heart') {
      const count = Math.round(70 * density);
      const scale = 7.2 + Math.random() * 1.6;
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.sin(t) ** 3;
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const jitter = 0.86 + Math.random() * 0.16;
        addParticle(
          x,
          y,
          hx * scale * jitter,
          hy * scale * jitter,
          i % 5 === 0 ? CHAMPAGNE : color,
          1.4 + Math.random() * 0.8,
          1.45 + Math.random() * 0.55,
          55,
          0.982,
          i % 3 === 0,
        );
      }
      return;
    }

    if (style === 'ring') {
      const count = Math.round(68 * density);
      const speed = 130 + Math.random() * 45;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const boost = speed * (0.94 + Math.random() * 0.12);
        addParticle(
          x,
          y,
          Math.cos(angle) * boost,
          Math.sin(angle) * boost,
          i % 9 === 0 ? CHAMPAGNE : color,
          1.4 + Math.random() * 0.8,
          1.35 + Math.random() * 0.55,
          45,
          0.984,
          i % 4 === 0,
        );
      }
      return;
    }

    if (style === 'willow') {
      const count = Math.round(64 * density);
      const base = 95 + Math.random() * 65;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = base * (0.35 + Math.random() * 0.75);
        addParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          i % 3 === 0 ? color : pick([CHAMPAGNE, COLORS[0]!]),
          1.5 + Math.random() * 0.9,
          1.9 + Math.random() * 0.9,
          145,
          0.992,
          Math.random() < 0.3,
        );
      }
      return;
    }

    if (style === 'palm') {
      const count = Math.round(42 * density);
      const base = 105 + Math.random() * 75;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = base * (0.45 + Math.random() * 0.65);
        addParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          color,
          2.4 + Math.random() * 1.2,
          1.5 + Math.random() * 0.7,
          85,
          0.988,
          Math.random() < 0.25,
        );
      }
      return;
    }

    if (style === 'chrysanthemum') {
      const count = Math.round((96 + Math.floor(Math.random() * 20)) * density);
      const base = 100 + Math.random() * 80;
      const second = pick(COLORS);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.12;
        const speed = base * (0.35 + Math.random() * 0.75);
        addParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          i % 4 === 0 ? second : color,
          1.2 + Math.random() * 1.1,
          1.3 + Math.random() * 0.8,
          68,
          0.98,
          Math.random() < 0.32,
        );
      }
      return;
    }

    const count = Math.round((78 + Math.floor(Math.random() * 24)) * density);
    const base = 105 + Math.random() * 80;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.12;
      const speed = base * (0.35 + Math.random() * 0.75);
      addParticle(
        x,
        y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        i % 7 === 0 ? CHAMPAGNE : color,
        1.2 + Math.random() * 1.1,
        1.15 + Math.random() * 0.85,
        62,
        0.982,
        Math.random() < 0.25,
      );
    }
  }

  function tick(now: number) {
    if (destroyed) return;
    const delta = now - last;
    if (delta <= 0 || (compact && delta < 1000 / 30 - 2)) {
      frame = requestAnimationFrame(tick);
      return;
    }
    const dt = Math.min(delta / 1000, compact ? 0.1 : 0.05);
    last = now;

    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.phase += star.speed * dt;
      const alpha = star.brightness * (0.55 + 0.45 * Math.sin(star.phase));
      ctx.fillStyle = `rgba(255, 244, 214, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    elapsed += dt;
    if (!compact && elapsed >= nextLaunch) {
      launchRocket();
      if (Math.random() < 0.24) launchRocket();
      nextLaunch = elapsed + 0.55 + Math.random() * 0.85;
    }

    if (!compact) ctx.globalCompositeOperation = 'lighter';

    for (let i = rockets.length - 1; i >= 0; i--) {
      const rocket = rockets[i]!;
      rocket.px = rocket.x;
      rocket.py = rocket.y;
      rocket.age += dt;
      rocket.x = rocket.startX + rocket.vx * rocket.age;
      rocket.y = rocket.startY + rocket.vy * rocket.age + 0.5 * rocket.gravity * rocket.age * rocket.age;
      if (rocket.age >= rocket.duration || rocket.y <= 40) {
        burst(rocket.x, rocket.y, rocket.color, rocket.style);
        rockets.splice(i, 1);
        continue;
      }

      ctx.strokeStyle = rgba(rocket.color, 0.85);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rocket.px, rocket.py);
      ctx.lineTo(rocket.x, rocket.y);
      ctx.stroke();
      ctx.fillStyle = rgba(CHAMPAGNE, 0.95);
      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i]!;
      particle.life -= dt;
      if (particle.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      particle.px = particle.x;
      particle.py = particle.y;
      const cooling = Math.pow(particle.drag, dt * 60);
      particle.vx *= cooling;
      particle.vy = particle.vy * cooling + particle.gravity * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;

      const alpha = particle.life / particle.maxLife;
      const radius = particle.size * (0.45 + alpha * 0.65);
      ctx.fillStyle = particle.color;
      if (compact) {
        ctx.globalAlpha = alpha;
        ctx.fillRect(particle.x - radius, particle.y - radius, radius * 2, radius * 2);
        continue;
      }
      const flicker = particle.shimmer
        ? Math.sin(particle.life * 42 + particle.px * 0.7) > 0.25
          ? 1
          : 0.3
        : 1;
      ctx.globalAlpha = alpha * 0.55 * flicker;
      ctx.strokeStyle = particle.color;
      ctx.lineWidth = radius * 1.1;
      ctx.beginPath();
      ctx.moveTo(particle.px, particle.py);
      ctx.lineTo(particle.x, particle.y);
      ctx.stroke();
      ctx.globalAlpha = alpha * flicker;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (compact && rockets.length === 0 && particles.length === 0) {
      canvas.style.visibility = 'hidden';
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  function onPointerLaunch(event: MouseEvent) {
    if (event.button !== 0) return;
    const target = event.target;
    if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const x = clamp(event.clientX, 24, Math.max(24, width - 24));
    const y = clamp(event.clientY, 64, Math.max(64, height * 0.7));
    launchRocket(x, y);
  }

  function onLaunchRequest() {
    const count = compact ? 2 : 5;
    for (let i = 0; i < count; i++) {
      const x = width * (0.14 + (i / (count - 1)) * 0.72) + (Math.random() - 0.5) * 60;
      launchRocket(x, height * (0.16 + Math.random() * 0.28));
    }
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener(launchEvent, onPointerLaunch, { passive: true });
  window.addEventListener('aditya:launch-fireworks', onLaunchRequest);
  if (compact) launchRocket();
  else frame = requestAnimationFrame(tick);

  return () => {
    destroyed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener(launchEvent, onPointerLaunch);
    window.removeEventListener('aditya:launch-fireworks', onLaunchRequest);
    canvas.remove();
  };
}
