/* Cidade das Roupas — Efeitos Visuais Animados (Canvas local 100% offline)
 * Confete, estrelinhas, brilhos mágicos e ondas ao clicar — deixa o jogo com cara de animação!
 */
window.Jogo = window.Jogo || {};

(function () {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  const COLORS = ['#FF5E9C', '#FFD166', '#2EC4B6', '#3B8EDB', '#9B5DE5', '#FF9F1C', '#FFFFFF'];

  function ensureCanvas() {
    if (canvas && document.body.contains(canvas)) return;
    canvas = document.createElement('canvas');
    canvas.id = 'fx-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '80';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function startLoop() {
    if (rafId) return;
    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const next = [];
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.shape === 'confetti') {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else if (p.shape === 'star') {
          ctx.fillStyle = p.color;
          ctx.font = `${Math.round(p.size * 1.9)}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.glyph || '✦', 0, 0);
        } else if (p.shape === 'ring') {
          const r = p.size * (1.8 - p.life);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 4 * p.life;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        next.push(p);
      }
      particles = next;
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function spawnBurst(x, y, count, options) {
    ensureCanvas();
    const opts = options || {};
    const shapes = opts.shapes || ['confetti', 'circle', 'star'];
    const glyphs = opts.glyphs || ['✨', '⭐', '💖'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (opts.speed || 5) * (0.4 + Math.random() * 0.9);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (opts.lift || 2.5),
        gravity: opts.gravity !== undefined ? opts.gravity : 0.16,
        size: (opts.size || 10) * (0.7 + Math.random() * 0.7),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        decay: 0.015 + Math.random() * 0.014,
      });
    }
    startLoop();
  }

  window.Jogo.Effects = {
    confetti(x, y) {
      const cx = x !== undefined ? x : window.innerWidth / 2;
      const cy = y !== undefined ? y : window.innerHeight * 0.35;
      spawnBurst(cx, cy, 38, {
        speed: 8,
        lift: 4.5,
        gravity: 0.2,
        size: 12,
        shapes: ['confetti', 'star'],
        glyphs: ['✨', '⭐', '🎉', '💖'],
      });
    },
    sparkles(x, y) {
      const cx = x !== undefined ? x : window.innerWidth * 0.28;
      const cy = y !== undefined ? y : window.innerHeight * 0.45;
      spawnBurst(cx, cy, 16, {
        speed: 4.5,
        lift: 2.2,
        gravity: 0.06,
        size: 10,
        shapes: ['star', 'circle'],
        glyphs: ['✨', '⭐', '💫'],
      });
    },
    tapRipple(x, y) {
      ensureCanvas();
      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        gravity: 0,
        size: 28,
        color: COLORS[Math.floor(Math.random() * 5)],
        shape: 'ring',
        rot: 0,
        vrot: 0,
        life: 0.85,
        decay: 0.04,
      });
      startLoop();
    },
    installGlobalTapFX() {
      document.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.closest('button')) {
          window.Jogo.Effects.tapRipple(e.clientX, e.clientY);
        }
      });
    },
  };
})();
