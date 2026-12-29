const candy = [['🍬', 'Wrapped candy'], ['🍭', 'Lollipop'], ['🍫', 'Chocolate']];
const tricks = [['👻', 'Ghost'], ['🤡', 'Clown'], ['🦇', 'Bat']];
const goal = 12;
const duration = 40;
const waveLength = 2.55;
const hitRadius = 26;

type Point = { x: number; y: number };
type Target = Point & {
  button: HTMLButtonElement;
  trick: boolean;
  name: string;
  lane: number;
};

function segmentHits(from: Point, to: Point, target: Point) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const lengthSq = dx * dx + dy * dy;
  const projection = lengthSq ? ((target.x - from.x) * dx + (target.y - from.y) * dy) / lengthSq : 0;
  const t = Math.max(0, Math.min(1, projection));
  return (target.x - from.x - dx * t) ** 2 + (target.y - from.y - dy * t) ** 2 <= hitRadius ** 2;
}

export function initTrickOrTreat(dialog: HTMLDialogElement) {
  if (dialog.dataset.ready) return;
  const arena = dialog.querySelector<HTMLElement>('[data-treat-arena]')!;
  const start = dialog.querySelector<HTMLButtonElement>('[data-treat-start]')!;
  const still = dialog.querySelector<HTMLInputElement>('[data-treat-still]')!;
  const score = dialog.querySelector<HTMLElement>('[data-treat-score]')!;
  const hearts = dialog.querySelector<HTMLElement>('[data-treat-hearts]')!;
  const clock = dialog.querySelector<HTMLElement>('[data-treat-clock]')!;
  const status = dialog.querySelector<HTMLElement>('[data-treat-status]')!;

  let targets: Target[] = [];
  let collected = 0;
  let lives = 3;
  let elapsed = 0;
  let waveTime = 0;
  let lastFrame = 0;
  let frame = 0;
  let playing = false;
  let gesture: { id: number; previous: Point } | undefined;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  still.checked = motion.matches;
  dialog.dataset.ready = 'true';

  function updateHud() {
    score.textContent = `${collected} / ${goal}`;
    hearts.textContent = String(lives);
    clock.textContent = playing && !still.checked ? `${Math.ceil(duration - elapsed)}s` : '';
  }

  function stop() {
    cancelAnimationFrame(frame);
    playing = false;
    gesture = undefined;
    targets = [];
    arena.replaceChildren();
    still.disabled = false;
    updateHud();
  }

  function end(message: string) {
    stop();
    status.textContent = message;
    start.textContent = 'Play again';
    start.focus();
  }

  function hit(target: Target) {
    if (!playing || !targets.includes(target)) return;
    const focused = document.activeElement === target.button;
    target.button.remove();
    targets = targets.filter((item) => item !== target);
    if (target.trick) {
      lives -= 1;
      status.textContent = `Trick! ${target.name}. ${lives} hearts left.`;
    } else {
      collected += 1;
      status.textContent = `Treat! ${collected} of ${goal} candy collected.`;
    }
    updateHud();

    if (collected >= goal) {
      end('You win! Your candy bag is full.');
    } else if (lives === 0) {
      end('Game over. You ran out of hearts.');
    } else if (still.checked && !targets.some((item) => !item.trick)) {
      spawnWave();
    }

    if (focused && playing) (targets[0]?.button ?? start).focus();
  }

  function positionTargets() {
    const { clientWidth: width, clientHeight: height } = arena;
    for (const target of targets) {
      const progress = Math.max(0, Math.min(1, (waveTime - target.lane * .08) / (waveLength - .24)));
      const arc = 4 * progress * (1 - progress);
      target.x = (target.lane + .5) * width / 4;
      target.y = still.checked
        ? height * (target.lane % 2 ? .64 : .36)
        : height - hitRadius - arc * (height - 2 * hitRadius) * (.82 + target.lane % 3 * .08);
      target.button.style.transform = `translate(${target.x - hitRadius}px, ${target.y - hitRadius}px)`;
    }
  }

  function spawnWave() {
    const restore = arena.contains(document.activeElement);
    const trickLane = Math.floor(Math.random() * 4);
    waveTime = 0;
    targets = Array.from({ length: 4 }, (_, lane) => {
      const trick = lane === trickLane || (lane === (trickLane + 2) % 4 && Math.random() < .42);
      const art = trick ? tricks : candy;
      const [symbol, name] = art[Math.floor(Math.random() * art.length)];
      const button = document.createElement('button');
      button.className = trick ? 'treat-target treat-target--trick' : 'treat-target';
      button.type = 'button';
      button.textContent = symbol;
      button.setAttribute('aria-label', name);
      const target = { button, trick, name, lane, x: 0, y: 0 };
      button.addEventListener('click', () => hit(target));
      return target;
    });
    arena.replaceChildren(...targets.map(({ button }) => button));
    positionTargets();
    if (restore) targets[0].button.focus();
  }

  function tick(now: number) {
    const dt = lastFrame ? Math.min(.12, (now - lastFrame) / 1000) : 0;
    lastFrame = now;
    elapsed += dt;
    waveTime += dt;
    if (elapsed >= duration) {
      elapsed = duration;
      end(`Time’s up! You collected ${collected} of ${goal} treats.`);
      return;
    }
    if (waveTime >= waveLength) spawnWave();
    positionTargets();
    const remaining = `${Math.ceil(duration - elapsed)}s`;
    if (clock.textContent !== remaining) clock.textContent = remaining;
    frame = requestAnimationFrame(tick);
  }

  function point(event: PointerEvent) {
    const rect = arena.getBoundingClientRect();
    return { x: event.clientX - rect.left - arena.clientLeft, y: event.clientY - rect.top - arena.clientTop };
  }

  function sweep(event: PointerEvent) {
    if (!gesture || gesture.id !== event.pointerId) return;
    const next = point(event);
    const previous = gesture.previous;
    gesture.previous = next;
    for (const target of targets) {
      if (segmentHits(previous, next, target)) hit(target);
    }
  }

  start.addEventListener('click', () => {
    stop();
    collected = elapsed = lastFrame = 0;
    lives = 3;
    playing = true;
    still.disabled = true;
    status.textContent = 'Grab the candy and dodge the tricks.';
    start.textContent = 'Restart';
    updateHud();
    spawnWave();
    if (still.checked) targets[0].button.focus();
    else frame = requestAnimationFrame(tick);
  });
  arena.addEventListener('pointerdown', (event) => {
    if (!playing || event.button !== 0 || gesture) return;
    gesture = { id: event.pointerId, previous: point(event) };
    arena.setPointerCapture(event.pointerId);
  });
  arena.addEventListener('pointermove', sweep);
  arena.addEventListener('pointerup', (event) => {
    sweep(event);
    if (gesture?.id === event.pointerId) gesture = undefined;
  });
  arena.addEventListener('lostpointercapture', (event) => {
    if (gesture?.id === event.pointerId) gesture = undefined;
  });
  const observer = new ResizeObserver(positionTargets);
  observer.observe(arena);

  dialog.addEventListener('close', () => {
    stop();
    collected = 0;
    lives = 3;
    updateHud();
    status.textContent = 'Ready for a round?';
    start.textContent = 'Start round';
  });
  new MutationObserver(() => {
    if (dialog.open && document.documentElement.dataset.theme !== 'halloween') dialog.close();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === '/' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}
