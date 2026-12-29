type Column = {
  x: number;
  y: number;
  row: number;
  speed: number;
  glyph: string;
};

const GLYPHS = '01<>[]{}/*+-=$#@!?abcdefABCDEF0123456789';

function glyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
}

export function startMatrix(): () => void {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return () => undefined;
  const ctx = context;

  canvas.className = 'hacker-matrix';
  canvas.setAttribute('aria-hidden', 'true');
  // Keep the overlay behind the page even if the stylesheet is late.
  canvas.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:0;opacity:0.55;background:transparent;';
  document.body.prepend(canvas);

  const fontSize = 15;
  const rowHeight = 18;
  let width = 0;
  let height = 0;
  let columns: Column[] = [];
  let frame = 0;
  let last = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const count = Math.max(1, Math.ceil(width / fontSize));
    columns = Array.from({ length: count }, (_, i) => ({
      x: i * fontSize + 2,
      y: Math.random() * height * 1.2 - height * 0.4,
      row: 0,
      speed: 80 + Math.random() * 170,
      glyph: glyph(),
    }));
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (now - last < 33) return;
    const dt = Math.min((now - last) / 1000, 0.08);
    last = now;

    // Fade previous glyphs while keeping the canvas transparent for the page.
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    ctx.font = `${fontSize}px ui-monospace, "Cascadia Code", "JetBrains Mono", monospace`;
    ctx.textBaseline = 'top';

    for (const column of columns) {
      column.y += column.speed * dt;
      if (column.y > height + rowHeight) {
        column.y = -Math.random() * height * 0.5;
        column.row = Math.floor(column.y / rowHeight);
        column.glyph = glyph();
      }

      const row = Math.floor(column.y / rowHeight);
      if (row === column.row) continue;
      column.row = row;
      if (Math.random() < 0.35) column.glyph = glyph();

      const y = row * rowHeight;
      // Bright leading glyph with a faint green afterglow.
      ctx.shadowBlur = 6;
      ctx.shadowColor = 'rgba(0, 255, 65, 0.55)';
      ctx.fillStyle = '#c8ffd6';
      ctx.fillText(column.glyph, column.x, y);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(0, 255, 65, 0.65)';
      ctx.fillText(glyph(), column.x, y - rowHeight);
    }
  }

  resize();
  frame = requestAnimationFrame(draw);
  window.addEventListener('resize', resize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    canvas.remove();
  };
}
