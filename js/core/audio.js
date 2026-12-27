/* Cidade das Roupas — Efeitos Sonoros Fofos + Musiquinha Suave por Lugar (Web Audio API 100% offline) */
window.Jogo = window.Jogo || {};

(function () {
  let ctx = null;
  let musicTimer = null;
  let musicStep = 0;
  let currentTheme = 'cozy';

  const MELODIES = {
    cozy: [523, 659, 784, 659, 587, 659, 523, 0],
    playful: [523, 587, 659, 784, 880, 784, 659, 587],
    fancy: [440, 523, 659, 784, 659, 523, 493, 587],
    calm: [392, 493, 587, 493, 440, 523, 392, 0],
    sunny: [587, 739, 880, 739, 659, 784, 880, 0],
  };

  function ensureCtx(ignoreSoundFlag) {
    if (!ignoreSoundFlag && (!window.Jogo.State || !window.Jogo.State.data.soundOn)) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, startDelay, gainVal, slideTo, ignoreSoundFlag) {
    const c = ensureCtx(ignoreSoundFlag);
    if (!c || !freq) return;
    const t0 = c.currentTime + (startDelay || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    }
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.13, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusicLoop() {
    stopMusicLoop();
    if (!window.Jogo.State || !window.Jogo.State.data.musicOn) return;
    musicTimer = setInterval(() => {
      if (!window.Jogo.State.data.musicOn) {
        stopMusicLoop();
        return;
      }
      const notes = MELODIES[currentTheme] || MELODIES.cozy;
      const freq = notes[musicStep % notes.length];
      musicStep++;
      if (freq > 0) {
        tone(freq, 0.34, 'sine', 0, 0.045, null, true);
      }
    }, 460);
  }

  window.Jogo.Audio = {
    pop() {
      tone(520, 0.09, 'sine', 0, 0.13, 760);
    },
    dress() {
      tone(440, 0.09, 'triangle', 0, 0.12, 580);
      tone(660, 0.11, 'sine', 0.06, 0.12, 880);
    },
    sparkle() {
      tone(587, 0.1, 'sine', 0, 0.1);
      tone(784, 0.1, 'sine', 0.07, 0.1);
      tone(1046, 0.18, 'triangle', 0.14, 0.11);
    },
    door() {
      tone(392, 0.12, 'triangle', 0, 0.12, 523);
      tone(523, 0.18, 'sine', 0.09, 0.11, 659);
    },
    toggle() {
      tone(480, 0.08, 'sine', 0, 0.09, 400);
    },
    eat() {
      tone(340, 0.08, 'triangle', 0, 0.13, 520);
      tone(420, 0.08, 'triangle', 0.11, 0.13, 620);
      tone(540, 0.11, 'sine', 0.22, 0.12, 740);
    },
    heartbeat() {
      tone(120, 0.11, 'sine', 0, 0.22, 85);
      tone(145, 0.12, 'sine', 0.14, 0.19, 95);
      tone(120, 0.11, 'sine', 0.48, 0.22, 85);
      tone(145, 0.12, 'sine', 0.62, 0.19, 95);
    },
    beep() {
      tone(980, 0.09, 'sine', 0, 0.12);
      tone(980, 0.09, 'sine', 0.14, 0.12);
      tone(1240, 0.18, 'sine', 0.28, 0.13);
    },
    giggle() {
      tone(660, 0.07, 'sine', 0, 0.12, 880);
      tone(740, 0.07, 'sine', 0.09, 0.12, 980);
      tone(820, 0.09, 'sine', 0.18, 0.12, 1080);
    },
    boing() {
      tone(220, 0.24, 'sine', 0, 0.15, 680);
    },
    note(freq) {
      tone(freq, 0.26, 'triangle', 0, 0.16);
    },
    camera() {
      tone(900, 0.05, 'square', 0, 0.08, 420);
      tone(1200, 0.08, 'sine', 0.06, 0.1, 1500);
    },
    setMusic(theme, enabled) {
      if (theme) currentTheme = theme;
      if (enabled === false) {
        stopMusicLoop();
      } else if (enabled === true || (window.Jogo.State && window.Jogo.State.data.musicOn)) {
        startMusicLoop();
      }
    },
  };
})();
