/* Cidade das Roupas — Central de 52 Minijogos (1 Jogador, Dupla 2P ou Quarteto 4P!) */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const PLAYER_COLORS = ['#F25C78', '#4DA6FF', '#3DB884', '#F7B731'];
  const SIMON_FREQS = [523.25, 659.25, 783.99, 1046.5];

  let activeTimers = [];
  function clearTimers() {
    activeTimers.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    activeTimers = [];
  }
  function addTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }
  function addInterval(fn, ms) {
    const id = setInterval(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function buildQuizQuestion(topic) {
    if (topic === 'soma') {
      const a = 1 + Math.floor(Math.random() * 9);
      const b = 1 + Math.floor(Math.random() * 9);
      const ans = a + b;
      const opts = shuffle([ans, ans + 1, Math.max(1, ans - 1), ans + 2]).map(String);
      return { q: `Quanto é ${a} + ${b}?`, answer: String(ans), options: opts };
    }
    if (topic === 'sub') {
      const a = 5 + Math.floor(Math.random() * 10);
      const b = 1 + Math.floor(Math.random() * (a - 1));
      const ans = a - b;
      const opts = shuffle([ans, ans + 1, Math.max(0, ans - 1), ans + 2]).map(String);
      return { q: `Quanto é ${a} - ${b}?`, answer: String(ans), options: opts };
    }
    if (topic === 'cores') {
      const bank = [
        { q: 'Qual fruta é AMARELA? 🍌', answer: '🍌 Banana', options: ['🍌 Banana', '🍓 Morango', '🫐 Mirtilo', '🥝 Kiwi'] },
        { q: 'Qual é a cor do céu de dia? ☀️', answer: '🔵 Azul', options: ['🔵 Azul', '🟢 Verde', '🟣 Roxo', '⚫ Preto'] },
        { q: 'Vermelho + Amarelo vira qual cor?', answer: '🟠 Laranja', options: ['🟠 Laranja', '🟢 Verde', '🔵 Azul', '⚫ Preto'] },
        { q: 'Azul + Amarelo vira qual cor?', answer: '🟢 Verde', options: ['🟢 Verde', '🩷 Rosa', '🔴 Vermelho', '🟤 Marrom'] },
        { q: 'Qual é a cor da grama do Parque?', answer: '🟢 Verde', options: ['🟢 Verde', '🟣 Roxo', '🟡 Amarelo', '🟠 Laranja'] },
      ];
      const item = pick(bank);
      return { q: item.q, answer: item.answer, options: shuffle(item.options) };
    }
    if (topic === 'bichos') {
      const bank = [
        { q: 'Quem faz "Miau"?', answer: '🐱 Gatinho', options: ['🐱 Gatinho', '🐶 Cachorro', '🐦 Pássaro', '🐰 Coelho'] },
        { q: 'Quem faz "Au-au"?', answer: '🐶 Cachorro', options: ['🐶 Cachorro', '🐱 Gatinho', '🐟 Peixe', '🐢 Tartaruga'] },
        { q: 'Quem adora cenoura e pula?', answer: '🐰 Coelho', options: ['🐰 Coelho', '🦁 Leão', '🐬 Golfinho', '🦉 Coruja'] },
        { q: 'Quem voa e canta na árvore?', answer: '🐦 Pássaro', options: ['🐦 Pássaro', '🐘 Elefante', '🐢 Tartaruga', '🐶 Cachorro'] },
      ];
      const item = pick(bank);
      return { q: item.q, answer: item.answer, options: shuffle(item.options) };
    }
    if (topic === 'cidade') {
      const bank = [
        { q: 'Onde compramos tênis e botas?', answer: '👟 Loja de Sapatos', options: ['👟 Loja de Sapatos', '🏥 Médico', '🎬 Cinema', '🏖️ Praia'] },
        { q: 'Onde assistimos filme com pipoca?', answer: '🎬 Cinema', options: ['🎬 Cinema', '🏫 Escola', '🐾 Pet Shop', '🏠 Casa'] },
        { q: 'Onde ouvimos o coração com estetoscópio?', answer: '🏥 Médico', options: ['🏥 Médico', '🍦 Sorveteria', '🧸 Brinquedos', '🌳 Parque'] },
        { q: 'Onde tem mar, areia e conchinhas?', answer: '🏖️ Praia', options: ['🏖️ Praia', '🍽️ Restaurante', '🏫 Escola', '💇 Salão'] },
      ];
      const item = pick(bank);
      return { q: item.q, answer: item.answer, options: shuffle(item.options) };
    }
    const bank = [
      { q: 'Está chovendo muito! O que usar?', answer: '🥾 Botinha', options: ['🥾 Botinha', '🩳 Shorts', '🕶️ Óculos Sol', '🩱 Biquíni'] },
      { q: 'Dia de sol forte na Praia! O que levar?', answer: '🕶️ Óculos Sol', options: ['🕶️ Óculos Sol', '🧣 Cachecol', '🧤 Luvas', '🧥 Casaco'] },
      { q: 'Está nevando! O que aquece o pescoço?', answer: '🧣 Cachecol', options: ['🧣 Cachecol', '👡 Sandália', '🩳 Shorts', '👑 Coroa'] },
      { q: 'Hora de dormir na Casa Azul!', answer: '🌙 Pijama', options: ['🌙 Pijama', '🥾 Botinha', '🎒 Mochila', '🕶️ Óculos Sol'] },
    ];
    const item = pick(bank);
    return { q: item.q, answer: item.answer, options: shuffle(item.options) };
  }

  const Arcade = {
    playerCount: 1, // 1 | 2 | 4
    selectedCategory: 'all',
    playerCharIds: ['alice', 'rafaela', 'felipe', 'isabela'],
    activeGame: null,
    session: null,

    cleanup() {
      clearTimers();
    },

    getActivePlayers() {
      const all = window.Jogo.State.data.characters;
      const list = [];
      for (let i = 0; i < this.playerCount; i++) {
        const ch =
          all.find((c) => c.id === this.playerCharIds[i]) ||
          all[i % all.length];
        list.push({
          slot: i,
          char: ch,
          color: PLAYER_COLORS[i],
          score: 0,
        });
      }
      return list;
    },

    render(container, app) {
      clearTimers();
      if (this.activeGame && this.session) {
        this.renderGameScreen(container, app);
        return;
      }
      this.renderHub(container, app);
    },

    renderHub(container, app) {
      const allChars = window.Jogo.State.data.characters;
      const players = this.getActivePlayers();
      const cats = window.Jogo.Data.MINIGAME_CATS;
      const games = window.Jogo.Data.MINIGAMES.filter(
        (g) => this.selectedCategory === 'all' || g.cat === this.selectedCategory
      );

      const playersHtml = players
        .map(
          (p) => `
          <button class="arcade-player-pill" data-cycle-slot="${p.slot}" style="border-color:${p.color};">
            <span class="player-badge" style="background:${p.color};">J${p.slot + 1}</span>
            <span class="arcade-mini-avatar">${window.Jogo.Renderer.renderCharacterSVG(p.char, { avatarOnly: true })}</span>
            <span>${p.char.name}</span>
          </button>`
        )
        .join('');

      const catsHtml = cats
        .map(
          (c) => `
          <button class="tab-btn ${c.id === this.selectedCategory ? 'active' : ''}" data-arcade-cat="${c.id}">
            ${c.emoji} ${c.label}
          </button>`
        )
        .join('');

      const gamesHtml = games
        .map(
          (g, idx) => `
          <button class="game-card pop-in" data-game-id="${g.id}" style="--g-color:${g.color};">
            <span class="game-num">#${idx + 1}</span>
            <span class="game-emoji">${g.emoji}</span>
            <span class="game-title">${g.title}</span>
          </button>`
        )
        .join('');

      container.innerHTML = `
        <div class="arcade-hub">
          <div class="arcade-top-card">
            <div class="arcade-mode-row">
              <span class="arcade-heading">🎮 Quantos vão jogar?</span>
              <div class="mode-pills">
                <button class="btn ${this.playerCount === 1 ? 'btn-primary' : ''}" data-pcount="1">👤 1 Jogador</button>
                <button class="btn ${this.playerCount === 2 ? 'btn-primary' : ''}" data-pcount="2">👥 Dupla (2)</button>
                <button class="btn ${this.playerCount === 4 ? 'btn-primary' : ''}" data-pcount="4">👨‍👩‍👧‍👦 Quarteto (4)</button>
                <button class="btn btn-yellow" id="btn-random-game">🎲 Sorteio!</button>
              </div>
            </div>
            <div class="arcade-players-row">
              <span class="arcade-subhint">Toque para trocar o personagem:</span>
              ${playersHtml}
            </div>
          </div>

          <div class="tabs-row arcade-cats">${catsHtml}</div>

          <div class="arcade-grid">
            ${gamesHtml}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-pcount]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.playerCount = Number(btn.dataset.pcount);
          window.Jogo.Audio.pop();
          this.renderHub(container, app);
        });
      });

      container.querySelectorAll('[data-cycle-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const slot = Number(btn.dataset.cycleSlot);
          const curId = this.playerCharIds[slot];
          const curIdx = allChars.findIndex((c) => c.id === curId);
          const nextChar = allChars[(curIdx + 1) % allChars.length];
          this.playerCharIds[slot] = nextChar.id;
          window.Jogo.Audio.pop();
          this.renderHub(container, app);
        });
      });

      container.querySelectorAll('[data-arcade-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedCategory = btn.dataset.arcadeCat;
          window.Jogo.Audio.pop();
          this.renderHub(container, app);
        });
      });

      container.querySelector('#btn-random-game').addEventListener('click', () => {
        const g = pick(window.Jogo.Data.MINIGAMES);
        this.startGame(g, container, app);
      });

      container.querySelectorAll('[data-game-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = window.Jogo.Data.MINIGAMES.find((x) => x.id === btn.dataset.gameId);
          if (g) this.startGame(g, container, app);
        });
      });
    },

    startGame(game, container, app) {
      clearTimers();
      this.activeGame = game;
      this.session = {
        players: this.getActivePlayers(),
        turnIndex: 0,
        finished: false,
      };
      window.Jogo.Audio.sparkle();
      this.renderGameScreen(container, app);
    },

    exitGame(container, app) {
      clearTimers();
      this.activeGame = null;
      this.session = null;
      this.renderHub(container, app);
    },

    finishTurn(scoreDelta, container, app) {
      clearTimers();
      const s = this.session;
      s.players[s.turnIndex].score = scoreDelta;
      if (s.turnIndex + 1 < s.players.length) {
        s.turnIndex++;
        this.renderTurnInterstitial(container, app);
      } else {
        s.finished = true;
        this.renderPodium(container, app);
      }
    },

    renderTurnInterstitial(container, app) {
      const nextP = this.session.players[this.session.turnIndex];
      window.Jogo.Audio.door();
      container.innerHTML = `
        <div class="arcade-play-wrap">
          <div class="arcade-interstitial pop-in">
            <div class="interstitial-avatar">${window.Jogo.Renderer.renderCharacterSVG(nextP.char)}</div>
            <h2>Vez de ${nextP.char.name}!</h2>
            <p>Passe o celular ou prepare o dedo! 👇</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" id="btn-start-turn">▶️ Começar minha vez!</button>
              <button class="btn" id="btn-back-hub">↩️ Voltar</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#btn-start-turn').addEventListener('click', () => {
        window.Jogo.Audio.pop();
        this.renderGameScreen(container, app);
      });
      container.querySelector('#btn-back-hub').addEventListener('click', () => this.exitGame(container, app));
    },

    renderPodium(container, app) {
      clearTimers();
      window.Jogo.Audio.sparkle();
      window.Jogo.Effects.confetti();
      const ranked = this.session.players.slice().sort((a, b) => b.score - a.score);
      const medals = ['🥇', '🥈', '🥉', '⭐'];

      const rows = ranked
        .map(
          (p, i) => `
          <div class="podium-row" style="border-color:${p.color};">
            <span class="podium-medal">${medals[i] || '⭐'}</span>
            <span class="arcade-mini-avatar">${window.Jogo.Renderer.renderCharacterSVG(p.char, { avatarOnly: true })}</span>
            <strong>${p.char.name}</strong>
            <span class="podium-score">${p.score} pts</span>
          </div>`
        )
        .join('');

      container.innerHTML = `
        <div class="arcade-play-wrap">
          <div class="arcade-podium pop-in">
            <h2>🏆 Fim do Jogo: ${this.activeGame.emoji} ${this.activeGame.title}</h2>
            <div class="podium-list">${rows}</div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-primary" id="btn-replay">🔄 Jogar de novo</button>
              <button class="btn btn-yellow" id="btn-next-random">🎲 Outro jogo</button>
              <button class="btn btn-teal" id="btn-podium-hub">🎮 Ver 52 jogos</button>
            </div>
          </div>
        </div>
      `;

      container.querySelector('#btn-replay').addEventListener('click', () => {
        this.startGame(this.activeGame, container, app);
      });
      container.querySelector('#btn-next-random').addEventListener('click', () => {
        this.startGame(pick(window.Jogo.Data.MINIGAMES), container, app);
      });
      container.querySelector('#btn-podium-hub').addEventListener('click', () => {
        this.exitGame(container, app);
      });
    },

    renderGameScreen(container, app) {
      clearTimers();
      const g = this.activeGame;
      const s = this.session;
      const curPlayer = s.players[s.turnIndex];
      const isSimultaneous = g.engine === 'race' || g.engine === 'reaction';

      const headerPlayerBadge = isSimultaneous
        ? `<span class="game-hud-pill">👥 ${s.players.length === 1 ? curPlayer.char.name : s.players.length + ' Jogadores Juntos!'}</span>`
        : `<span class="game-hud-pill" style="background:${curPlayer.color};color:#fff;">Vez de ${curPlayer.char.name}</span>`;

      container.innerHTML = `
        <div class="arcade-play-wrap">
          <div class="arcade-play-header">
            <button class="btn" id="btn-exit-game">↩️ Jogos</button>
            <div class="game-hud-title">${g.emoji} ${g.title}</div>
            ${headerPlayerBadge}
          </div>
          <div class="arcade-play-body" id="arcade-play-body"></div>
        </div>
      `;

      container.querySelector('#btn-exit-game').addEventListener('click', () => {
        window.Jogo.Audio.toggle();
        this.exitGame(container, app);
      });

      const body = container.querySelector('#arcade-play-body');
      const finish = (score) => this.finishTurn(score, container, app);

      if (g.engine === 'race') this.runRace(body, g, container, app);
      else if (g.engine === 'reaction') this.runReaction(body, g, container, app);
      else if (g.engine === 'catch') this.runCatch(body, g, finish);
      else if (g.engine === 'whack') this.runWhack(body, g, finish);
      else if (g.engine === 'memory') this.runMemory(body, g, finish);
      else if (g.engine === 'simon') this.runSimon(body, g, finish);
      else if (g.engine === 'match') this.runMatch(body, g, finish);
      else if (g.engine === 'odd') this.runOdd(body, g, finish);
      else if (g.engine === 'order') this.runOrder(body, g, finish);
      else if (g.engine === 'count') this.runCount(body, g, finish);
      else this.runQuiz(body, g, finish);
    },

    /* ===== ENGINE 1: CORRIDA SIMULTÂNEA (1P / 2P / 4P!) ===== */
    runRace(body, g, container, app) {
      const players = this.session.players;
      const goal = g.goal || 16;
      const progress = players.map(() => 0);
      let ended = false;

      const lanesHtml = players
        .map(
          (p, i) => `
          <div class="race-lane">
            <div class="race-lane-label">${p.char.name}</div>
            <div class="race-track">
              <div class="race-runner" id="runner-${i}" style="left:4%;">${g.icon}</div>
              <div class="race-flag">${g.track}</div>
            </div>
          </div>`
        )
        .join('');

      const padsHtml = players
        .map(
          (p, i) => `
          <button class="multi-tap-pad" data-race-pad="${i}" style="background:${p.color};">
            <span class="pad-emoji">${g.icon}</span>
            <span>${p.char.name} — TOQUE!</span>
          </button>`
        )
        .join('');

      body.innerHTML = `
        <div class="race-lanes">${lanesHtml}</div>
        <div class="multi-pads-grid count-${players.length}">${padsHtml}</div>
      `;

      body.querySelectorAll('[data-race-pad]').forEach((btn) => {
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (ended) return;
          const idx = Number(btn.dataset.racePad);
          progress[idx]++;
          window.Jogo.Audio.pop();
          const pct = Math.min(88, 4 + (progress[idx] / goal) * 84);
          const runner = body.querySelector(`#runner-${idx}`);
          if (runner) runner.style.left = pct + '%';
          if (progress[idx] >= goal) {
            ended = true;
            players.forEach((p, i) => (p.score = progress[i] * 10));
            this.renderPodium(container, app);
          }
        });
      });
    },

    /* ===== ENGINE 2: REFLEXO / LUZ VERDE SIMULTÂNEO (1P / 2P / 4P!) ===== */
    runReaction(body, g, container, app) {
      const players = this.session.players;
      let round = 1;
      const totalRounds = 3;
      let isGreen = false;
      let locked = false;

      function renderRound() {
        isGreen = false;
        locked = false;
        const padsHtml = players
          .map(
            (p, i) => `
            <button class="multi-tap-pad" data-react-pad="${i}" style="background:${p.color};">
              <span>${p.char.name} (${p.score}⭐)</span>
            </button>`
          )
          .join('');

        body.innerHTML = `
          <div class="react-signal wait" id="react-signal">
            <div style="font-size:0.9rem;">Rodada ${round}/${totalRounds}</div>
            <div id="react-text">${g.waitText}</div>
          </div>
          <div class="multi-pads-grid count-${players.length}">${padsHtml}</div>
        `;

        const delay = 1400 + Math.random() * 2400;
        addTimeout(() => {
          isGreen = true;
          const sig = body.querySelector('#react-signal');
          const txt = body.querySelector('#react-text');
          if (sig) {
            sig.classList.remove('wait');
            sig.classList.add('go');
          }
          if (txt) txt.textContent = g.goText;
          window.Jogo.Audio.sparkle();
        }, delay);

        body.querySelectorAll('[data-react-pad]').forEach((btn) => {
          btn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            if (locked) return;
            const idx = Number(btn.dataset.reactPad);
            if (!isGreen) {
              window.Jogo.Audio.toggle();
              btn.textContent = `${players[idx].char.name} queimou! 😅`;
              return;
            }
            locked = true;
            players[idx].score += 100;
            window.Jogo.Audio.sparkle();
            window.Jogo.Effects.confetti();
            const txt = body.querySelector('#react-text');
            if (txt) txt.textContent = `🏆 ${players[idx].char.name} venceu a rodada!`;
            addTimeout(() => {
              if (round < totalRounds) {
                round++;
                renderRound();
              } else {
                Arcade.renderPodium(container, app);
              }
            }, 950);
          });
        });
      }
      renderRound();
    },

    /* ===== ENGINE 3: PEGAR CAINDO (15 segundos) ===== */
    runCatch(body, g, finish) {
      let score = 0;
      let timeLeft = 14;
      body.innerHTML = `
        <div class="mini-hud">
          <span>⭐ Pontos: <strong id="m-score">0</strong></span>
          <span>⏱️ <strong id="m-time">${timeLeft}s</strong></span>
        </div>
        <div class="catch-arena" id="catch-arena"></div>
      `;
      const arena = body.querySelector('#catch-arena');

      function spawnItem() {
        const isBad = Math.random() < 0.2;
        const el = document.createElement('button');
        el.className = 'falling-item';
        el.textContent = isBad ? g.bad : pick(g.items);
        el.style.left = 8 + Math.random() * 82 + '%';
        el.style.top = '-10%';
        arena.appendChild(el);

        let y = -10;
        const speed = 1.9 + Math.random() * 1.4;
        const moveId = addInterval(() => {
          y += speed;
          el.style.top = y + '%';
          if (y > 95) {
            clearInterval(moveId);
            el.remove();
          }
        }, 35);

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          clearInterval(moveId);
          el.remove();
          if (isBad) {
            score = Math.max(0, score - 5);
            window.Jogo.Audio.toggle();
          } else {
            score += 10;
            window.Jogo.Audio.pop();
            window.Jogo.Effects.sparkles(e.clientX, e.clientY);
          }
          const sc = body.querySelector('#m-score');
          if (sc) sc.textContent = score;
        });
      }

      addInterval(spawnItem, 520);
      addInterval(() => {
        timeLeft--;
        const tm = body.querySelector('#m-time');
        if (tm) tm.textContent = timeLeft + 's';
        if (timeLeft <= 0) finish(score);
      }, 1000);
    },

    /* ===== ENGINE 4: TOCA RÁPIDO / ACERTE O ALVO ===== */
    runWhack(body, g, finish) {
      let score = 0;
      let timeLeft = 14;
      let activeIdx = -1;
      let isDecoy = false;

      body.innerHTML = `
        <div class="mini-hud">
          <span>Toque só em <strong>${g.target}</strong>!</span>
          <span>⭐ <strong id="w-score">0</strong> • ⏱️ <strong id="w-time">${timeLeft}s</strong></span>
        </div>
        <div class="whack-grid">
          ${Array.from({ length: 9 }, (_, i) => `<button class="whack-hole" data-hole="${i}"></button>`).join('')}
        </div>
      `;

      const holes = Array.from(body.querySelectorAll('.whack-hole'));
      function popNext() {
        holes.forEach((h) => (h.textContent = ''));
        activeIdx = Math.floor(Math.random() * 9);
        isDecoy = Math.random() < 0.24;
        holes[activeIdx].textContent = isDecoy ? g.decoy : g.target;
      }

      holes.forEach((h, idx) => {
        h.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (idx !== activeIdx || !h.textContent) return;
          h.textContent = '';
          activeIdx = -1;
          if (isDecoy) {
            score = Math.max(0, score - 5);
            window.Jogo.Audio.toggle();
          } else {
            score += 15;
            window.Jogo.Audio.pop();
            window.Jogo.Effects.sparkles(e.clientX, e.clientY);
          }
          body.querySelector('#w-score').textContent = score;
        });
      });

      popNext();
      addInterval(popNext, 820);
      addInterval(() => {
        timeLeft--;
        body.querySelector('#w-time').textContent = timeLeft + 's';
        if (timeLeft <= 0) finish(score);
      }, 1000);
    },

    /* ===== ENGINE 5: MEMÓRIA ===== */
    runMemory(body, g, finish) {
      const deck = shuffle([...g.pairs, ...g.pairs]).map((emoji, idx) => ({
        idx,
        emoji,
        open: false,
        matched: false,
      }));
      let first = null;
      let lock = false;
      let moves = 0;

      function draw() {
        body.innerHTML = `
          <div class="mini-hud">
            <span>Encontre todos os pares!</span>
            <span>Tentativas: <strong>${moves}</strong></span>
          </div>
          <div class="memory-grid">
            ${deck
              .map(
                (c) => `
                <button class="memory-card ${c.open || c.matched ? 'flipped' : ''} ${c.matched ? 'matched' : ''}" data-card="${c.idx}">
                  ${c.open || c.matched ? c.emoji : '❓'}
                </button>`
              )
              .join('')}
          </div>
        `;
        body.querySelectorAll('[data-card]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (lock) return;
            const c = deck[Number(btn.dataset.card)];
            if (c.open || c.matched) return;
            c.open = true;
            window.Jogo.Audio.pop();
            draw();
            if (!first) {
              first = c;
            } else {
              moves++;
              if (first.emoji === c.emoji) {
                first.matched = true;
                c.matched = true;
                first = null;
                window.Jogo.Audio.sparkle();
                draw();
                if (deck.every((x) => x.matched)) {
                  const pts = Math.max(40, 180 - moves * 6);
                  addTimeout(() => finish(pts), 450);
                }
              } else {
                lock = true;
                const prev = first;
                first = null;
                addTimeout(() => {
                  prev.open = false;
                  c.open = false;
                  lock = false;
                  draw();
                }, 650);
              }
            }
          });
        });
      }
      draw();
    },

    /* ===== ENGINE 6: SIMON / SEQUÊNCIA MUSICAL ===== */
    runSimon(body, g, finish) {
      const seq = [];
      let userStep = 0;
      let showing = true;
      let round = 0;

      body.innerHTML = `
        <div class="mini-hud">
          <span id="simon-status">Olhe a sequência... 👀</span>
          <span>Nível: <strong id="simon-lvl">1</strong>/4</span>
        </div>
        <div class="simon-grid">
          ${g.pads
            .map(
              (em, i) => `
              <button class="simon-pad" data-spad="${i}" style="background:${PLAYER_COLORS[i]};">
                <span>${em}</span>
              </button>`
            )
            .join('')}
        </div>
      `;

      const pads = Array.from(body.querySelectorAll('.simon-pad'));
      function flash(idx) {
        pads[idx].classList.add('lit');
        window.Jogo.Audio.note(SIMON_FREQS[idx]);
        addTimeout(() => pads[idx].classList.remove('lit'), 340);
      }

      function nextRound() {
        round++;
        body.querySelector('#simon-lvl').textContent = round;
        seq.push(Math.floor(Math.random() * 4));
        userStep = 0;
        showing = true;
        body.querySelector('#simon-status').textContent = 'Preste atenção... 👀';
        seq.forEach((padIdx, i) => {
          addTimeout(() => flash(padIdx), 550 + i * 560);
        });
        addTimeout(() => {
          showing = false;
          body.querySelector('#simon-status').textContent = 'Sua vez! Repita! 👆';
        }, 550 + seq.length * 560);
      }

      pads.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          if (showing) return;
          flash(i);
          if (i !== seq[userStep]) {
            window.Jogo.Audio.toggle();
            finish(Math.max(10, (round - 1) * 35));
            return;
          }
          userStep++;
          if (userStep === seq.length) {
            if (round >= 4) {
              window.Jogo.Audio.sparkle();
              addTimeout(() => finish(160), 420);
            } else {
              addTimeout(nextRound, 620);
            }
          }
        });
      });

      nextRound();
    },

    /* ===== ENGINE 7: COMBINE O PEDIDO ===== */
    runMatch(body, g, finish) {
      let round = 1;
      let score = 0;
      const total = 4;

      function nextOrder() {
        const target = [pick(g.pool), pick(g.pool), pick(g.pool)];
        const picked = [];

        function draw() {
          body.innerHTML = `
            <div class="mini-hud">
              <span>Pedido ${round}/${total}</span>
              <span>⭐ ${score}</span>
            </div>
            <div class="order-box">
              <div>Monte igualzinho:</div>
              <div class="order-target">${target.join('  ')}</div>
              <div class="order-picked">${picked.length ? picked.join('  ') : '___'}</div>
            </div>
            <div class="order-pool">
              ${g.pool.map((em) => `<button class="order-btn" data-o="${em}">${em}</button>`).join('')}
            </div>
          `;
          body.querySelectorAll('[data-o]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const em = btn.dataset.o;
              if (em === target[picked.length]) {
                picked.push(em);
                window.Jogo.Audio.pop();
                if (picked.length === target.length) {
                  score += 35;
                  window.Jogo.Audio.sparkle();
                  if (round < total) {
                    round++;
                    addTimeout(nextOrder, 350);
                  } else {
                    addTimeout(() => finish(score), 350);
                  }
                } else {
                  draw();
                }
              } else {
                window.Jogo.Audio.toggle();
              }
            });
          });
        }
        draw();
      }
      nextOrder();
    },

    /* ===== ENGINE 8: ACHE O DIFERENTE ===== */
    runOdd(body, g, finish) {
      let round = 1;
      let score = 0;
      const total = 5;

      function nextRound() {
        const [common, odd] = pick(g.pairs);
        const oddIdx = Math.floor(Math.random() * 9);
        const cells = Array.from({ length: 9 }, (_, i) => (i === oddIdx ? odd : common));

        body.innerHTML = `
          <div class="mini-hud">
            <span>Qual é o diferente? (${round}/${total})</span>
            <span>⭐ ${score}</span>
          </div>
          <div class="whack-grid">
            ${cells.map((em, i) => `<button class="whack-hole" data-odd="${i}">${em}</button>`).join('')}
          </div>
        `;
        body.querySelectorAll('[data-odd]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (Number(btn.dataset.odd) === oddIdx) {
              score += 30;
              window.Jogo.Audio.sparkle();
              if (round < total) {
                round++;
                nextRound();
              } else {
                finish(score);
              }
            } else {
              score = Math.max(0, score - 5);
              window.Jogo.Audio.toggle();
            }
          });
        });
      }
      nextRound();
    },

    /* ===== ENGINE 9: ORDEM 1-9 / A-I ===== */
    runOrder(body, g, finish) {
      const items =
        g.mode === 'letters'
          ? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']
          : ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
      const board = shuffle(items);
      let nextIdx = 0;
      let mistakes = 0;

      function draw() {
        body.innerHTML = `
          <div class="mini-hud">
            <span>Toque em ordem! Próximo: <strong>${items[nextIdx]}</strong></span>
            <span>${nextIdx}/${items.length}</span>
          </div>
          <div class="whack-grid">
            ${board
              .map((val) => {
                const done = items.indexOf(val) < nextIdx;
                return `<button class="whack-hole ${done ? 'done-hole' : ''}" data-ord="${val}">${done ? '✓' : val}</button>`;
              })
              .join('')}
          </div>
        `;
        body.querySelectorAll('[data-ord]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.ord === items[nextIdx]) {
              nextIdx++;
              window.Jogo.Audio.pop();
              if (nextIdx >= items.length) {
                finish(Math.max(50, 150 - mistakes * 10));
              } else {
                draw();
              }
            } else {
              mistakes++;
              window.Jogo.Audio.toggle();
            }
          });
        });
      }
      draw();
    },

    /* ===== ENGINE 10: CONTE RÁPIDO ===== */
    runCount(body, g, finish) {
      let round = 1;
      let score = 0;
      const total = 4;

      function nextRound() {
        const qty = 3 + Math.floor(Math.random() * 8);
        const opts = shuffle([qty, qty + 1, Math.max(1, qty - 1), qty + 2]);
        body.innerHTML = `
          <div class="mini-hud">
            <span>Quantos ${g.icon} tem aqui? (${round}/${total})</span>
            <span>⭐ ${score}</span>
          </div>
          <div class="count-box">${Array.from({ length: qty }, () => g.icon).join(' ')}</div>
          <div class="quiz-options">
            ${opts.map((n) => `<button class="btn btn-yellow quiz-opt" data-cnt="${n}">${n}</button>`).join('')}
          </div>
        `;
        body.querySelectorAll('[data-cnt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (Number(btn.dataset.cnt) === qty) {
              score += 35;
              window.Jogo.Audio.sparkle();
              if (round < total) {
                round++;
                nextRound();
              } else {
                finish(score);
              }
            } else {
              window.Jogo.Audio.toggle();
            }
          });
        });
      }
      nextRound();
    },

    /* ===== ENGINE 11: QUIZ DIVERTIDO ===== */
    runQuiz(body, g, finish) {
      let round = 1;
      let score = 0;
      const total = 4;

      function nextQ() {
        const item = buildQuizQuestion(g.topic);
        body.innerHTML = `
          <div class="mini-hud">
            <span>Pergunta ${round}/${total}</span>
            <span>⭐ ${score}</span>
          </div>
          <div class="quiz-question">${item.q}</div>
          <div class="quiz-options">
            ${item.options.map((opt) => `<button class="btn quiz-opt" data-qopt="${opt}">${opt}</button>`).join('')}
          </div>
        `;
        body.querySelectorAll('[data-qopt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.qopt === item.answer) {
              score += 35;
              window.Jogo.Audio.sparkle();
            } else {
              window.Jogo.Audio.toggle();
            }
            if (round < total) {
              round++;
              nextQ();
            } else {
              finish(score);
            }
          });
        });
      }
      nextQ();
    },
  };

  window.Jogo.Views.ArcadeView = Arcade;
})();
