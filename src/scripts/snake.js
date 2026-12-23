(function () {
  var openBtn = document.getElementById('snakeBadgeBtn');
  var modal = document.getElementById('snakeModal');
  var closeBtn = document.getElementById('snakeClose');
  var restartBtn = document.getElementById('snakeRestart');
  var canvas = document.getElementById('snakeCanvas');
  var scoreEl = document.getElementById('snakeScore');
  if (!openBtn || !modal || !canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var CELL = 16;
  var COLS = canvas.width / CELL;
  var ROWS = canvas.height / CELL;
  var timer = null;
  var snake, dir, nextDir, food, score, alive;

  function spawnFood() {
    while (true) {
      var fx = Math.floor(Math.random() * COLS);
      var fy = Math.floor(Math.random() * ROWS);
      var hit = snake.some(function (s) { return s.x === fx && s.y === fy; });
      if (!hit) return { x: fx, y: fy };
    }
  }

  function resetGame() {
    snake = [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    alive = true;
    food = spawnFood();
    if (scoreEl) scoreEl.textContent = 'score: 0';
    draw();
  }

  function draw() {
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e05a4f';
    ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);

    snake.forEach(function (seg, i) {
      ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
      ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
    });

    if (!alive) {
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#e7edf3';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER · Press Space', canvas.width / 2, canvas.height / 2);
    }
  }

  function step() {
    if (!alive) return;
    dir = nextDir;
    var head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (
      head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
      snake.some(function (s) { return s.x === head.x && s.y === head.y; })
    ) {
      alive = false;
      draw();
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 1;
      if (scoreEl) scoreEl.textContent = 'score: ' + score;
      food = spawnFood();
    } else {
      snake.pop();
    }
    draw();
  }

  function openSnake() {
    modal.hidden = false;
    resetGame();
    if (timer) clearInterval(timer);
    timer = setInterval(step, 120);
  }

  function closeSnake() {
    modal.hidden = true;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  openBtn.addEventListener('click', openSnake);
  window.addEventListener('aditya:open-snake', openSnake);
  closeBtn?.addEventListener('click', closeSnake);
  restartBtn?.addEventListener('click', resetGame);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeSnake();
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeSnake(); return; }
    if (e.key === ' ' && !alive) { e.preventDefault(); resetGame(); return; }
    var map = {
      ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
    };
    var nd = map[e.key];
    if (!nd) return;
    e.preventDefault();
    if (nd.x !== -dir.x || nd.y !== -dir.y) nextDir = nd;
  });
})();
