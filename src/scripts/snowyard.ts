type Ball = { x: number; y: number; r: number; vx: number; vy: number };
type Stack = { x: number; radii: number[] };

const maxBalls = 12;
const cell = 8;
const baseRadius = 15;
const bodyRadii = [20, 15, 10];
const overlap = 0.8;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function setupSnowyard(yard: HTMLElement) {
  const surface = yard.querySelector('canvas');
  const context = surface?.getContext('2d');
  if (!surface || !context) return;
  const canvas = surface;
  const ctx = context;
  const listeners = new AbortController();
  const listen = { signal: listeners.signal };
  const status = yard.querySelector('[data-snow-status]');
  const stacks: Stack[] = [];
  let loose: Ball[] = [];
  let held: Ball | undefined;
  let pointer: number | undefined;
  let previous: { x: number; time: number } | undefined;
  let sweep = 0;
  let width = 0;
  let height = 0;
  let floor = 0;
  let powder = new Float32Array();

  function resize() {
    const oldWidth = width;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    floor = height - 12;
    if (oldWidth && oldWidth !== width) {
      for (const item of [...stacks, ...loose, ...(held ? [held] : [])]) item.x *= width / oldWidth;
    }
    powder = Float32Array.from({ length: Math.ceil(width / cell) + 1 }, (_, i) => 5 + Math.sin(i / 4) ** 2 * 4);
  }

  function announce(message: string) {
    if (status) status.textContent = message;
  }

  function count() {
    return loose.length + Number(Boolean(held)) + stacks.reduce((total, stack) => total + stack.radii.length, 0);
  }

  function center(stack: Stack, index: number) {
    let y = floor - stack.radii[0];
    for (let i = 1; i <= index; i++) y -= overlap * (stack.radii[i - 1] + stack.radii[i]);
    return y;
  }

  function takePowder(from: number, to: number) {
    const start = Math.max(0, Math.floor(Math.min(from, to) / cell));
    const end = Math.min(powder.length - 1, Math.floor(Math.max(from, to) / cell));
    let gathered = 0;
    for (let i = start; i <= end; i++) {
      const amount = powder[i] * 0.4;
      powder[i] -= amount;
      gathered += amount * cell;
    }
    return gathered;
  }

  function position(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, time: event.timeStamp };
  }

  function grab(event: PointerEvent) {
    if (event.button !== 0 || pointer !== undefined) return;
    const { x, y, time } = position(event);
    const ballIndex = loose.findLastIndex((ball) => Math.hypot(ball.x - x, ball.y - y) <= ball.r + 5);
    if (ballIndex >= 0) {
      held = loose.splice(ballIndex, 1)[0];
    } else {
      const stackIndex = stacks.findLastIndex((stack) =>
        stack.radii.some((r, index) => Math.hypot(stack.x - x, center(stack, index) - y) <= r + 5));
      if (stackIndex >= 0) {
        const stack = stacks[stackIndex];
        const ballY = center(stack, stack.radii.length - 1);
        const r = stack.radii.pop()!;
        held = { x: stack.x, y: ballY, r, vx: 0, vy: 0 };
        if (!stack.radii.length) stacks.splice(stackIndex, 1);
      } else if (y >= floor - 22 && count() < maxBalls) {
        held = { x, y, r: 9, vx: 0, vy: 0 };
        takePowder(x - 8, x + 8);
      }
    }
    if (!held) return;
    pointer = event.pointerId;
    previous = { x, time };
    sweep = 0;
    canvas.setPointerCapture(pointer);
  }

  function move(event: PointerEvent) {
    const { x, y, time } = position(event);
    const before = previous;
    if (held && event.pointerId === pointer) {
      const dt = Math.max(8, time - (before?.time ?? time)) / 1000;
      const targetX = clamp(x, held.r, width - held.r);
      const targetY = clamp(y, held.r, floor - held.r);
      if (y > floor - held.r - 12 && before) {
        held.r = Math.min(29, Math.sqrt(held.r ** 2 + takePowder(before.x, x) * 0.24));
      }
      held.vx = clamp((targetX - held.x) / dt, -430, 430);
      held.vy = clamp((targetY - held.y) / dt, -640, 420);
      held.x = targetX;
      held.y = targetY;
    } else if (pointer === undefined && event.pointerType !== 'touch' && y >= floor - 18 && y <= floor + 3) {
      if (before && x !== before.x) {
        const distance = Math.abs(x - before.x);
        const slow = distance / Math.max(8, time - before.time) < 0.48;
        const gathered = takePowder(before.x, x);
        sweep = slow && gathered > 1 ? sweep + distance : 0;
        if (sweep >= 44 && count() < maxBalls) {
          loose.push({ x: clamp(x, 11, width - 11), y: floor - 11, r: 11, vx: Math.sign(x - before.x) * 48, vy: 0 });
          sweep = 0;
        } else {
          const target = Math.floor(x / cell) + Math.sign(x - before.x);
          if (target >= 0 && target < powder.length) powder[target] = Math.min(20, powder[target] + gathered / cell);
        }
      }
    } else if (pointer === undefined) {
      previous = undefined;
      sweep = 0;
      return;
    }
    previous = { x, time };
  }

  function release(event: PointerEvent) {
    if (!held || event.pointerId !== pointer) return;
    const toss = event.type === 'pointerup' && event.timeStamp - (previous?.time ?? 0) < 65;
    if (!toss) held.vx = held.vy = 0;
    loose.push(held);
    held = undefined;
    pointer = undefined;
    previous = undefined;
  }

  function step(ball: Ball, dt: number) {
    const oldY = ball.y;
    ball.vy += 1400 * dt;
    ball.x = clamp(ball.x + ball.vx * dt, ball.r, width - ball.r);
    ball.y += ball.vy * dt;
    if (ball.vy > 0) {
      let landing: Stack | undefined;
      let landingY = floor;
      for (const stack of stacks) {
        const index = stack.radii.length - 1;
        const head = stack.radii[index];
        if (Math.abs(stack.x - ball.x) >= (head + ball.r) * 0.65) continue;
        const y = center(stack, index) - overlap * (head + ball.r);
        if (oldY > y + 5 || ball.y < y || y >= landingY) continue;
        landing = stack;
        landingY = y;
      }
      if (landing) {
        const index = landing.radii.length - 1;
        if (index < 2 && ball.r <= landing.radii[index] * 1.18 && ball.vy < 510) {
          landing.radii.push(ball.r);
          announce(index === 0 ? 'You made a snowman.' : 'Your snowman has a scarf.');
          return false;
        }
        ball.y = landingY;
        ball.vy = -65;
        ball.vx = (ball.x < landing.x ? -1 : 1) * 195;
      }
    }

    if (ball.y < floor - ball.r) return true;
    ball.y = floor - ball.r;
    if (ball.vy > 545) {
      const column = clamp(Math.floor(ball.x / cell), 0, powder.length - 1);
      powder[column] = Math.min(20, powder[column] + ball.r * 0.5);
      return false;
    }
    ball.vy = 0;
    ball.vx *= Math.max(0, 1 - dt * 6);
    if (Math.abs(ball.vx) >= 12) return true;
    stacks.push({ x: ball.x, radii: [ball.r] });
    return false;
  }

  function circle(x: number, y: number, r: number, fill: string | CanvasGradient) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBall(x: number, y: number, r: number) {
    const shade = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    shade.addColorStop(0.2, '#fffaf0');
    shade.addColorStop(1, '#8faea5');
    circle(x, y, r, shade);
  }

  function drawStack(stack: Stack) {
    const { x, radii } = stack;
    radii.forEach((r, i) => drawBall(x, center(stack, i), r));
    if (radii.length < 2) return;
    const top = radii.length - 1;
    const r = radii[top];
    const y = center(stack, top);
    const bodyY = center(stack, top - 1);
    ctx.strokeStyle = '#987557';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const side of [-1, 1]) {
      ctx.moveTo(x + side * radii[top - 1] * 0.75, bodyY);
      ctx.lineTo(x + side * (radii[top - 1] + 8), bodyY - 8);
    }
    ctx.stroke();
    circle(x - r * 0.38, y - r * 0.17, 1.4, '#1e2220');
    circle(x + r * 0.19, y - r * 0.23, 1.4, '#1e2220');
    ctx.fillStyle = '#dc7d39';
    ctx.beginPath();
    ctx.moveTo(x, y + 1);
    ctx.lineTo(x - r * 0.72, y + r * 0.17);
    ctx.lineTo(x, y + r * 0.35);
    ctx.fill();
    if (radii.length === 3) {
      ctx.fillStyle = '#c6374b';
      ctx.fillRect(x - r * 0.84, y + r * 0.72, r * 1.68, 4);
      ctx.fillRect(x + r * 0.36, y + r * 0.87, 4, r);
    }
  }

  function draw(dt: number) {
    if (!width) return;
    loose = loose.filter((ball) => step(ball, dt));
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#d2e6da';
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let i = 0; i < powder.length; i++) {
      powder[i] = Math.min(15, powder[i] + dt * 0.10);
      const next = powder[i + 1] ?? powder[i];
      ctx.quadraticCurveTo(i * cell, floor - powder[i], (i + 0.5) * cell, floor - (powder[i] + next) / 2);
    }
    ctx.lineTo(width + cell, height);
    ctx.fill();
    stacks.forEach(drawStack);
    loose.forEach(({ x, y, r }) => drawBall(x, y, r));
    if (held) drawBall(held.x, held.y, held.r);
  }

  canvas.addEventListener('pointerdown', grab, listen);
  canvas.addEventListener('pointermove', move, listen);
  canvas.addEventListener('pointerup', release, listen);
  canvas.addEventListener('pointercancel', release, listen);
  canvas.addEventListener('lostpointercapture', release, listen);
  canvas.addEventListener('pointerleave', () => { previous = undefined; sweep = 0; }, listen);
  yard.querySelector('[data-snow-add]')?.addEventListener('click', () => {
    if (count() >= maxBalls) return announce('The drift is full. Clear snowmen to start over.');
    let stack = stacks.find((item) => item.radii.length < 3 && item.radii[0] === bodyRadii[0]);
    if (!stack) {
      const x = [0.5, 0.24, 0.77, 0.1, 0.9].map((part) => part * width)
        .find((spot) => stacks.every((item) => Math.abs(item.x - spot) > baseRadius * 2.6));
      if (x === undefined) return announce('The drift is full. Clear snowmen to start over.');
      stack = { x, radii: [] };
      stacks.push(stack);
    }
    stack.radii.push(bodyRadii[stack.radii.length]);
    announce(['Placed the base snowball.', 'You made a snowman.', 'Your snowman has a scarf.'][stack.radii.length - 1]);
  }, listen);
  yard.querySelector('[data-snow-clear]')?.addEventListener('click', () => {
    stacks.length = 0;
    loose.length = 0;
    held = undefined;
    pointer = undefined;
    previous = undefined;
    resize();
    announce('Snowmen cleared.');
  }, listen);
  yard.hidden = false;
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  return {
    draw,
    destroy() {
      observer.disconnect();
      listeners.abort();
      yard.hidden = true;
    },
  };
}
