/* Cidade das Roupas — Efeitos Visuais Animados + Clima Vivo (Chuva, Neve, Arco-íris!) */
window.Jogo = window.Jogo || {};

(function () {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let weatherDrops = [];
  let currentWeather = 'sol';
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

  function initWeatherDrops(weather) {
    weatherDrops = [];
    if (!canvas) return;
    if (weather === 'chuva') {
      for (let i = 0; i < 65; i++) {
        weatherDrops.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          len: 14 + Math.random() * 14,
          vy: 9 + Math.random() * 6,
        });
      }
    } else if (weather === 'neve') {
      for (let i = 0; i < 55; i++) {
        weatherDrops.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 2.5 + Math.random() * 4.5,
          vy: 1.1 + Math.random() * 1.6,
          drift: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  function drawRainbow() {
    if (!ctx || !canvas) return;
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.62;
    const baseR = Math.min(canvas.width, canvas.height) * 0.52;
    const bands = ['#FF595E', '#FF924C', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'];
    ctx.save();
    ctx.globalAlpha = 0.24;
    bands.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(40, baseR - i * 14), Math.PI, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawWeather() {
    if (!ctx || !canvas) return;
    if (currentWeather === 'arcoiris') {
      drawRainbow();
      return;
    }
    if (currentWeather === 'chuva') {
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 190, 255, 0.62)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      for (const d of weatherDrops) {
        d.y += d.vy;
        d.x -= 1.8;
        if (d.y > canvas.height) {
          d.y = -20;
          d.x = Math.random() * (canvas.width + 80);
        }
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 3, d.y + d.len);
        ctx.stroke();
      }
      ctx.restore();
    } else if (currentWeather === 'neve') {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (const d of weatherDrops) {
        d.y += d.vy;
        d.drift += 0.03;
        d.x += Math.sin(d.drift) * 0.9;
        if (d.y > canvas.height) {
          d.y = -12;
          d.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function startLoop() {
    if (rafId) return;
    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawWeather();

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
          ctx.font = `${Math.round(p.size * 2)}px serif`;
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
      if (particles.length > 0 || currentWeather !== 'sol') {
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
    setWeather(weather) {
      ensureCanvas();
      currentWeather = weather || 'sol';
      initWeatherDrops(currentWeather);
      if (currentWeather !== 'sol') {
        startLoop();
      } else if (ctx && canvas && particles.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    },
    confetti(x, y) {
      if (typeof window.confetti === 'function') {
        try {
          window.confetti({
            particleCount: 55,
            spread: 75,
            origin: {
              x: x !== undefined ? x / window.innerWidth : 0.5,
              y: y !== undefined ? y / window.innerHeight : 0.45,
            },
            colors: ['#F25C78', '#F7B731', '#3DB884', '#4DA6FF', '#7D5FFF', '#FF99C8'],
            disableForReducedMotion: true,
          });
          return;
        } catch (e) {}
      }
      const cx = x !== undefined ? x : window.innerWidth / 2;
      const cy = y !== undefined ? y : window.innerHeight * 0.35;
      spawnBurst(cx, cy, 40, {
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
    hearts(x, y) {
      const cx = x !== undefined ? x : window.innerWidth / 2;
      const cy = y !== undefined ? y : window.innerHeight * 0.45;
      spawnBurst(cx, cy, 14, {
        speed: 3.8,
        lift: 3.2,
        gravity: -0.02,
        size: 11,
        shapes: ['star'],
        glyphs: ['💖', '💕', '💗', '✨'],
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
        const btn = e.target && e.target.closest('button');
        if (btn) {
          window.Jogo.Effects.tapRipple(e.clientX, e.clientY);
          if (typeof window.anime === 'function' && !btn.classList.contains('multi-tap-pad')) {
            window.anime.remove(btn);
            window.anime({
              targets: btn,
              scale: [0.92, 1],
              duration: 380,
              easing: 'easeOutElastic(1, .55)',
            });
          }
        }
      });
    },
    parseIcons(root) {
      if (typeof window.twemoji === 'undefined' || !root) return;
      const targets = root.classList && root.classList.contains('modal-backdrop')
        ? [root]
        : root.querySelectorAll('.arcade-hub, .closet-panel, .scene-toolbar, .scene-items-bar, .scene-subpanel, .arcade-podium');
      targets.forEach((el) => {
        try {
          window.twemoji.parse(el, { folder: 'svg', ext: '.svg' });
        } catch (e) {}
      });
    },
    springStage(root) {
      if (typeof window.anime !== 'function' || !root) return;
      const cards = root.querySelectorAll('.map-building, .preview-stage, .arcade-podium');
      if (!cards.length) return;
      window.anime({
        targets: cards,
        scale: [0.94, 1],
        opacity: [0.7, 1],
        delay: window.anime.stagger(22, { start: 0 }),
        duration: 460,
        easing: 'easeOutElastic(1, .65)',
      });
    },
  };
})();
