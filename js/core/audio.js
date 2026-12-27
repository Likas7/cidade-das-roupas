/* Cidade das Roupas — Efeitos Sonoros Fofos (Web Audio API, 100% offline, sem arquivos externos!) */
window.Jogo = window.Jogo || {};

(function () {
  let ctx = null;

  function ensureCtx() {
    if (!window.Jogo.State || !window.Jogo.State.data.soundOn) return null;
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

  function tone(freq, duration, type, startDelay, gainVal, slideTo) {
    const c = ensureCtx();
    if (!c) return;
    const t0 = c.currentTime + (startDelay || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
    }
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.14, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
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
  };
})();
