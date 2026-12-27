/* Cidade das Roupas — Sintetizador ZzFX-Inspired (Áudio de Jogo Indie, Quente e Acústico!)
 * Substitui bipes robóticos por timbres de marimba, bolha, madeira, harpa e percussão fofa.
 */
window.Jogo = window.Jogo || {};

(function () {
  let ctx = null;
  let musicTimer = null;
  let musicStep = 0;
  let currentTheme = 'cozy';

  const MELODIES = {
    cozy: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 0],
    playful: [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33],
    fancy: [440, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 587.33],
    calm: [392, 493.88, 587.33, 493.88, 440, 523.25, 392, 0],
    sunny: [587.33, 739.99, 880, 739.99, 659.25, 783.99, 880, 0],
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

  /* Timbre tipo Marimba / Kalba de Madeira (2 harmônicos suaves + filtro passa-baixa) */
  function pluck(freq, duration, delay, vol, slideTo, ignoreSoundFlag) {
    const c = ensureCtx(ignoreSoundFlag);
    if (!c || !freq) return;
    const t0 = c.currentTime + (delay || 0);

    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, t0);
    filter.frequency.exponentialRampToValueAtTime(650, t0 + duration);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(vol || 0.14, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);

    const osc1 = c.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc1.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);

    const osc2 = c.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t0);
    const overtoneGain = c.createGain();
    overtoneGain.gain.setValueAtTime((vol || 0.14) * 0.25, t0);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0005, t0 + duration * 0.5);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);

    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + duration + 0.03);
    osc2.stop(t0 + duration + 0.03);
  }

  /* Ruído suave curto para obturador de câmera / batida de madeira */
  function noiseBurst(duration, vol) {
    const c = ensureCtx();
    if (!c) return;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    const gain = c.createGain();
    gain.gain.value = vol || 0.12;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start();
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
        pluck(freq, 0.42, 0, 0.05, null, true);
      }
    }, 470);
  }

  window.Jogo.Audio = {
    pop() {
      // Bolha acústica fofa
      pluck(460, 0.09, 0, 0.15, 780);
    },
    dress() {
      pluck(440, 0.11, 0, 0.13, 554.37);
      pluck(659.25, 0.14, 0.055, 0.14, 880);
    },
    sparkle() {
      pluck(587.33, 0.14, 0, 0.11);
      pluck(783.99, 0.14, 0.065, 0.11);
      pluck(1046.5, 0.24, 0.13, 0.13);
    },
    door() {
      pluck(392, 0.14, 0, 0.13, 523.25);
      pluck(523.25, 0.2, 0.08, 0.12, 659.25);
    },
    toggle() {
      pluck(420, 0.1, 0, 0.11, 310);
    },
    eat() {
      pluck(360, 0.09, 0, 0.14, 520);
      pluck(440, 0.09, 0.11, 0.14, 620);
      pluck(587.33, 0.14, 0.22, 0.13, 784);
    },
    heartbeat() {
      pluck(115, 0.13, 0, 0.24, 82);
      pluck(140, 0.14, 0.14, 0.2, 92);
      pluck(115, 0.13, 0.48, 0.24, 82);
      pluck(140, 0.14, 0.62, 0.2, 92);
    },
    beep() {
      pluck(880, 0.1, 0, 0.12);
      pluck(880, 0.1, 0.14, 0.12);
      pluck(1174.66, 0.2, 0.28, 0.13);
    },
    giggle() {
      pluck(659.25, 0.08, 0, 0.12, 880);
      pluck(739.99, 0.08, 0.09, 0.12, 987.77);
      pluck(880, 0.11, 0.18, 0.12, 1174.66);
    },
    boing() {
      pluck(220, 0.26, 0, 0.16, 698.46);
    },
    note(freq) {
      pluck(freq, 0.3, 0, 0.16);
    },
    camera() {
      noiseBurst(0.07, 0.14);
      pluck(1174.66, 0.1, 0.05, 0.11, 1567.98);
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
