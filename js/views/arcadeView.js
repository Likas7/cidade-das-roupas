/* Cidade das Roupas — Central de 52 Minijogos Melhorados!
 * - 1 Jogador, Dupla (2P) ou Quarteto (4P)
 * - Dificuldade Fácil / Normal, Favoritos ❤️, Recordes & Estrelas ⭐ (0–3 por jogo)
 * - Personagens reais correndo nas pistas, combos 🔥, bônus dourados 🌟, física suave e feedback visual!
 */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const PLAYER_COLORS = ['#F25C78', '#4DA6FF', '#3DB884', '#F7B731'];
  const SIMON_FREQS = [523.25, 659.25, 783.99, 1046.5];

  let activeTimers = [];
  let activeRafs = [];
  function clearTimers() {
    activeTimers.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    activeTimers = [];
    activeRafs.forEach((id) => cancelAnimationFrame(id));
    activeRafs = [];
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

  function spawnFloatText(parent, xPct, yPct, text, isBad) {
    if (!parent) return;
    const el = document.createElement('div');
    el.className = `float-score ${isBad ? 'bad' : 'good'}`;
    el.textContent = text;
    el.style.left = xPct + '%';
    el.style.top = yPct + '%';
    parent.appendChild(el);
    addTimeout(() => el.remove(), 750);
  }

  function buildQuizQuestion(topic) {
    if (topic === 'soma') {
      const maxN = window.Jogo.State.data.arcadeDifficulty === 'facil' ? 6 : 10;
      const a = 1 + Math.floor(Math.random() * maxN);
      const b = 1 + Math.floor(Math.random() * maxN);
      const ans = a + b;
      const opts = shuffle([ans, ans + 1, Math.max(1, ans - 1), ans + 2]).map(String);
      return { q: `Quanto é ${a} + ${b}?`, answer: String(ans), options: opts };
    }
    if (topic === 'sub') {
      const maxN = window.Jogo.State.data.arcadeDifficulty === 'facil' ? 8 : 14;
      const a = 4 + Math.floor(Math.random() * maxN);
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
        { q: 'Branco + Vermelho vira qual cor?', answer: '🩷 Rosa', options: ['🩷 Rosa', '🔵 Azul', '🟢 Verde', '⚫ Preto'] },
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
        { q: 'Quem tem chifre mágico de arco-íris?', answer: '🦄 Unicórnio', options: ['🦄 Unicórnio', '🐮 Vaca', '🐸 Sapo', '🦆 Pato'] },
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
        { q: 'Onde adotamos um cachorrinho ou gatinho?', answer: '🐾 Pet Shop', options: ['🐾 Pet Shop', '👟 Sapatos', '🎬 Cinema', '🏫 Escola'] },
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
    playerCount: 1,
    selectedCategory: 'all',
    searchQuery: '',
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
      const s = window.Jogo.State.data;
      const allChars = s.characters;
      const players = this.getActivePlayers();
      const favs = s.arcadeFavorites || [];
      const scores = s.arcadeScores || {};
      const diff = s.arcadeDifficulty || 'facil';

      const totalStars = Object.values(scores).reduce((acc, v) => acc + (v.stars || 0), 0);
      const maxStars = window.Jogo.Data.MINIGAMES.length * 3;

      const cats = [
        ...window.Jogo.Data.MINIGAME_CATS,
        { id: 'favs', label: `Favoritos (${favs.length})`, emoji: '❤️' },
      ];

      const q = (this.searchQuery || '').trim().toLowerCase();
      const games = window.Jogo.Data.MINIGAMES.filter((g) => {
        if (q && !g.title.toLowerCase().includes(q)) return false;
        if (this.selectedCategory === 'all') return true;
        if (this.selectedCategory === 'favs') return favs.includes(g.id);
        return g.cat === this.selectedCategory;
      });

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

      const gamesHtml = games.length
        ? games
            .map((g, idx) => {
              const rec = scores[g.id] || { best: 0, stars: 0 };
              const starsStr = '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars);
              const isFav = favs.includes(g.id);
              const isMultiLive = g.engine === 'race' || g.engine === 'reaction';
              return `
                <div class="game-card pop-in" data-game-id="${g.id}" style="--g-color:${g.color};" role="button" tabindex="0">
                  <span class="game-num">#${idx + 1}</span>
                  <button class="fav-heart-btn ${isFav ? 'active' : ''}" data-fav-id="${g.id}" title="Favoritar">${isFav ? '❤️' : '🤍'}</button>
                  <span class="game-emoji">${g.emoji}</span>
                  <span class="game-title">${g.title}</span>
                  <span class="game-stars">${starsStr}</span>
                  ${isMultiLive ? `<span class="game-live-tag">Juntos na tela!</span>` : ''}
                </div>`;
            })
            .join('')
        : `<div class="empty-favs">Toque no 🤍 de qualquer jogo para guardar nos seus favoritos!</div>`;

      container.innerHTML = `
        <div class="arcade-hub">
          <div class="arcade-top-card">
            <div class="arcade-mode-row">
              <span class="arcade-heading">🎮 ${window.Jogo.Data.MINIGAMES.length} Minijogos • ⭐ ${totalStars}/${maxStars}</span>
              <div class="mode-pills">
                <button class="btn ${this.playerCount === 1 ? 'btn-primary' : ''}" data-pcount="1">👤 1P</button>
                <button class="btn ${this.playerCount === 2 ? 'btn-primary' : ''}" data-pcount="2">👥 2P</button>
                <button class="btn ${this.playerCount === 4 ? 'btn-primary' : ''}" data-pcount="4">👨‍👩‍👧‍👦 4P</button>
                <button class="btn ${diff === 'facil' ? 'btn-teal' : 'btn-purple'}" id="btn-diff-toggle">
                  ${diff === 'facil' ? '😊 Fácil' : '⚡ Normal'}
                </button>
                <button class="btn btn-yellow" id="btn-random-game">🎲 Sorteio</button>
              </div>
            </div>
            <div class="arcade-players-row">
              <span class="arcade-subhint">Jogadores (toque para trocar):</span>
              ${playersHtml}
            </div>
          </div>

          <div class="arcade-search-row">
            <input type="text" id="arcade-search-input" class="arcade-search-input" value="${this.searchQuery}" placeholder="🔍 Buscar entre os ${window.Jogo.Data.MINIGAMES.length} jogos (ex.: pet, balão, trilha, corrida, velha)..." />
            <div class="tabs-row arcade-cats">${catsHtml}</div>
          </div>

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

      container.querySelector('#btn-diff-toggle').addEventListener('click', () => {
        s.arcadeDifficulty = s.arcadeDifficulty === 'facil' ? 'normal' : 'facil';
        window.Jogo.State.save();
        window.Jogo.Audio.pop();
        app.toast(s.arcadeDifficulty === 'facil' ? 'Modo Fácil ligado! 😊' : 'Modo Normal ligado! ⚡');
        this.renderHub(container, app);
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

      const searchInput = container.querySelector('#arcade-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          this.searchQuery = searchInput.value;
          const pos = searchInput.selectionStart;
          this.renderHub(container, app);
          const fresh = container.querySelector('#arcade-search-input');
          if (fresh) {
            fresh.focus();
            fresh.setSelectionRange(pos, pos);
          }
        });
      }

      container.querySelectorAll('[data-arcade-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedCategory = btn.dataset.arcadeCat;
          window.Jogo.Audio.pop();
          this.renderHub(container, app);
        });
      });

      container.querySelector('#btn-random-game').addEventListener('click', () => {
        this.startGame(pick(window.Jogo.Data.MINIGAMES), container, app);
      });

      container.querySelectorAll('[data-fav-id]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.Jogo.State.toggleArcadeFavorite(btn.dataset.favId);
          window.Jogo.Audio.pop();
          this.renderHub(container, app);
        });
      });

      container.querySelectorAll('[data-game-id]').forEach((card) => {
        card.addEventListener('click', () => {
          const g = window.Jogo.Data.MINIGAMES.find((x) => x.id === card.dataset.gameId);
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
            <p>Prepare o dedo para jogar! 👇</p>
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
      const topScore = ranked[0] ? ranked[0].score : 0;
      const prevBest = (window.Jogo.State.data.arcadeScores[this.activeGame.id] || { best: 0 }).best;
      const isNewRecord = topScore > 0 && topScore > prevBest;
      const earnedStars = window.Jogo.State.recordArcadeScore(this.activeGame.id, topScore);
      const coinReward = 15 + earnedStars * 10;
      window.Jogo.State.addCoins(coinReward);
      if (window.Jogo.App) window.Jogo.App.updateTopButtons();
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
            <div class="podium-stars-big">${'⭐'.repeat(earnedStars)}${'☆'.repeat(3 - earnedStars)}</div>
            ${isNewRecord ? `<div class="new-record-pill">👑 NOVO RECORDE!</div>` : ''}
            <div class="coin-reward-pill">+${coinReward} 🪙 moedinhas ganhas!</div>
            <h2>${this.activeGame.emoji} ${this.activeGame.title}</h2>
            <div class="podium-list">${rows}</div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-primary" id="btn-replay">🔄 Jogar de novo</button>
              <button class="btn btn-yellow" id="btn-next-random">🎲 Outro jogo</button>
              <button class="btn btn-teal" id="btn-podium-hub">🎮 ${window.Jogo.Data.MINIGAMES.length} jogos</button>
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
      else if (g.engine === 'tictactoe') this.runTicTacToe(body, g, container, app);
      else if (g.engine === 'treasure') this.runTreasure(body, g, finish);
      else if (g.engine === 'balloon') this.runBalloon(body, g, finish);
      else if (g.engine === 'maze') this.runMaze(body, g, finish);
      else this.runQuiz(body, g, finish);
    },

    /* ===== ENGINE 1: CORRIDA COM OS PERSONAGENS REAIS NA PISTA! (1P / 2P / 4P) ===== */
    runRace(body, g, container, app) {
      const players = this.session.players;
      const isEasy = window.Jogo.State.data.arcadeDifficulty === 'facil';
      const goal = isEasy ? 14 : 20;
      const progress = players.map(() => 0);
      let ended = false;

      const lanesHtml = players
        .map(
          (p, i) => `
          <div class="race-lane">
            <div class="race-lane-label">${p.char.name}</div>
            <div class="race-track">
              <div class="race-runner race-avatar-runner" id="runner-${i}" style="left:2%;">
                ${window.Jogo.Renderer.renderCharacterSVG(p.char, { avatarOnly: true })}
              </div>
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
            <span>${p.char.name} — CORRA!</span>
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
          const pct = Math.min(86, 2 + (progress[idx] / goal) * 84);
          const runner = body.querySelector(`#runner-${idx}`);
          if (runner) {
            runner.style.left = pct + '%';
            runner.classList.remove('bounce-once');
            void runner.offsetWidth;
            runner.classList.add('bounce-once');
          }
          if (progress[idx] >= goal) {
            ended = true;
            players.forEach((p, i) => (p.score = Math.round((progress[i] / goal) * 150)));
            this.renderPodium(container, app);
          }
        });
      });
    },

    /* ===== ENGINE 2: REFLEXO / LUZ VERDE COM AVATARES (1P / 2P / 4P) ===== */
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
              <span class="arcade-mini-avatar">${window.Jogo.Renderer.renderCharacterSVG(p.char, { avatarOnly: true })}</span>
              <span>${p.char.name} (${p.score} pts)</span>
            </button>`
          )
          .join('');

        body.innerHTML = `
          <div class="react-signal wait" id="react-signal">
            <div style="font-size:0.88rem;">Rodada ${round}/${totalRounds}</div>
            <div id="react-text">${g.waitText}</div>
          </div>
          <div class="multi-pads-grid count-${players.length}">${padsHtml}</div>
        `;

        const delay = 1300 + Math.random() * 2300;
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
              btn.classList.add('shake-once');
              return;
            }
            locked = true;
            players[idx].score += 50;
            window.Jogo.Audio.sparkle();
            window.Jogo.Effects.confetti();
            const txt = body.querySelector('#react-text');
            if (txt) txt.textContent = `🏆 ${players[idx].char.name} foi mais rápido!`;
            addTimeout(() => {
              if (round < totalRounds) {
                round++;
                renderRound();
              } else {
                Arcade.renderPodium(container, app);
              }
            }, 900);
          });
        });
      }
      renderRound();
    },

    /* ===== ENGINE 3: PEGAR CAINDO (Física suave 60fps + Bônus 🌟 + Combos 🔥!) ===== */
    runCatch(body, g, finish) {
      const isEasy = window.Jogo.State.data.arcadeDifficulty === 'facil';
      let score = 0;
      let combo = 0;
      const totalSec = isEasy ? 16 : 14;
      let timeLeft = totalSec;
      const items = [];

      body.innerHTML = `
        <div class="mini-hud">
          <span>⭐ <strong id="m-score">0</strong> <span id="m-combo" class="combo-pill"></span></span>
          <span>⏱️ <strong id="m-time">${timeLeft}s</strong></span>
        </div>
        <div class="timer-bar-wrap"><div class="timer-bar-fill" id="m-bar" style="width:100%;"></div></div>
        <div class="catch-arena" id="catch-arena"></div>
      `;
      const arena = body.querySelector('#catch-arena');

      function spawnItem() {
        const roll = Math.random();
        const kind = roll < 0.14 ? 'bonus' : roll < 0.30 ? 'bad' : 'good';
        const el = document.createElement('button');
        el.className = `falling-item ${kind === 'bonus' ? 'bonus-glow' : ''}`;
        el.textContent = kind === 'bonus' ? '🌟' : kind === 'bad' ? g.bad : pick(g.items);
        const x = 8 + Math.random() * 82;
        el.style.left = x + '%';
        el.style.top = '-10%';
        arena.appendChild(el);

        const obj = {
          el,
          x,
          y: -10,
          speed: (isEasy ? 0.45 : 0.65) + Math.random() * 0.4,
          alive: true,
        };
        items.push(obj);

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (!obj.alive) return;
          obj.alive = false;
          el.remove();
          if (kind === 'bad') {
            combo = 0;
            score = Math.max(0, score - 5);
            window.Jogo.Audio.toggle();
            spawnFloatText(arena, obj.x, obj.y, 'OPS! -5', true);
          } else {
            combo++;
            const pts = (kind === 'bonus' ? 25 : 10) + (combo >= 3 ? 5 : 0);
            score += pts;
            window.Jogo.Audio.note(520 + Math.min(combo, 6) * 65);
            window.Jogo.Effects.sparkles(e.clientX, e.clientY);
            spawnFloatText(arena, obj.x, obj.y, `+${pts}`, false);
          }
          const sc = body.querySelector('#m-score');
          const cb = body.querySelector('#m-combo');
          if (sc) sc.textContent = score;
          if (cb) cb.textContent = combo >= 3 ? `🔥 x${combo}` : '';
        });
      }

      function loop() {
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          if (!it.alive) {
            items.splice(i, 1);
            continue;
          }
          it.y += it.speed;
          it.el.style.top = it.y + '%';
          if (it.y > 96) {
            it.alive = false;
            it.el.remove();
            items.splice(i, 1);
          }
        }
        activeRafs.push(requestAnimationFrame(loop));
      }
      activeRafs.push(requestAnimationFrame(loop));
      addInterval(spawnItem, isEasy ? 540 : 420);
      addInterval(() => {
        timeLeft--;
        const tm = body.querySelector('#m-time');
        const bar = body.querySelector('#m-bar');
        if (tm) tm.textContent = timeLeft + 's';
        if (bar) bar.style.width = Math.max(0, (timeLeft / totalSec) * 100) + '%';
        if (timeLeft <= 0) finish(score);
      }, 1000);
    },

    /* ===== ENGINE 4: TOCA RÁPIDO COM BÔNUS 👑 E COMBO 🔥 ===== */
    runWhack(body, g, finish) {
      const isEasy = window.Jogo.State.data.arcadeDifficulty === 'facil';
      let score = 0;
      let combo = 0;
      const totalSec = isEasy ? 16 : 14;
      let timeLeft = totalSec;
      let activeIdx = -1;
      let activeKind = 'good';

      body.innerHTML = `
        <div class="mini-hud">
          <span>Acerte <strong>${g.target}</strong> ou <strong>👑</strong>!</span>
          <span>⭐ <strong id="w-score">0</strong> • ⏱️ <strong id="w-time">${timeLeft}s</strong></span>
        </div>
        <div class="timer-bar-wrap"><div class="timer-bar-fill" id="w-bar" style="width:100%;"></div></div>
        <div class="whack-grid" id="whack-grid">
          ${Array.from({ length: 9 }, (_, i) => `<button class="whack-hole" data-hole="${i}"></button>`).join('')}
        </div>
      `;

      const holes = Array.from(body.querySelectorAll('.whack-hole'));
      function popNext() {
        holes.forEach((h) => {
          h.textContent = '';
          h.classList.remove('pop-in', 'bonus-hole');
        });
        activeIdx = Math.floor(Math.random() * 9);
        const r = Math.random();
        activeKind = r < 0.16 ? 'bonus' : r < 0.34 ? 'decoy' : 'good';
        holes[activeIdx].textContent =
          activeKind === 'bonus' ? '👑' : activeKind === 'decoy' ? g.decoy : g.target;
        holes[activeIdx].classList.add('pop-in');
        if (activeKind === 'bonus') holes[activeIdx].classList.add('bonus-hole');
      }

      holes.forEach((h, idx) => {
        h.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (idx !== activeIdx || !h.textContent) return;
          h.textContent = '';
          activeIdx = -1;
          if (activeKind === 'decoy') {
            combo = 0;
            score = Math.max(0, score - 5);
            window.Jogo.Audio.toggle();
            h.classList.add('shake-once');
            addTimeout(() => h.classList.remove('shake-once'), 300);
          } else {
            combo++;
            const pts = activeKind === 'bonus' ? 30 : 15;
            score += pts;
            window.Jogo.Audio.note(520 + Math.min(combo, 6) * 70);
            window.Jogo.Effects.sparkles(e.clientX, e.clientY);
          }
          body.querySelector('#w-score').textContent = score;
        });
      });

      popNext();
      addInterval(popNext, isEasy ? 920 : 720);
      addInterval(() => {
        timeLeft--;
        body.querySelector('#w-time').textContent = timeLeft + 's';
        const bar = body.querySelector('#w-bar');
        if (bar) bar.style.width = Math.max(0, (timeLeft / totalSec) * 100) + '%';
        if (timeLeft <= 0) finish(score);
      }, 1000);
    },

    /* ===== ENGINE 5: MEMÓRIA (4x2 no Fácil, 4x3 no Normal!) ===== */
    runMemory(body, g, finish) {
      const isEasy = window.Jogo.State.data.arcadeDifficulty === 'facil';
      const chosenPairs = isEasy ? g.pairs.slice(0, 4) : g.pairs;
      const deck = shuffle([...chosenPairs, ...chosenPairs]).map((emoji, idx) => ({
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
                  const pts = Math.max(60, 180 - moves * 5);
                  addTimeout(() => finish(pts), 420);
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
                }, 620);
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
      const maxRounds = window.Jogo.State.data.arcadeDifficulty === 'facil' ? 3 : 5;

      body.innerHTML = `
        <div class="mini-hud">
          <span id="simon-status">Olhe a sequência... 👀</span>
          <span>Nível: <strong id="simon-lvl">1</strong>/${maxRounds}</span>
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
          addTimeout(() => flash(padIdx), 520 + i * 540);
        });
        addTimeout(() => {
          showing = false;
          body.querySelector('#simon-status').textContent = 'Sua vez! Repita! 👆';
        }, 520 + seq.length * 540);
      }

      pads.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          if (showing) return;
          flash(i);
          if (i !== seq[userStep]) {
            window.Jogo.Audio.toggle();
            finish(Math.max(20, (round - 1) * 40));
            return;
          }
          userStep++;
          if (userStep === seq.length) {
            if (round >= maxRounds) {
              window.Jogo.Audio.sparkle();
              addTimeout(() => finish(160), 400);
            } else {
              addTimeout(nextRound, 600);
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
            btn.addEventListener('click', (e) => {
              const em = btn.dataset.o;
              if (em === target[picked.length]) {
                picked.push(em);
                window.Jogo.Audio.pop();
                window.Jogo.Effects.sparkles(e.clientX, e.clientY);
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
                btn.classList.add('shake-once');
                window.Jogo.Audio.toggle();
                addTimeout(() => btn.classList.remove('shake-once'), 280);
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
          btn.addEventListener('click', (e) => {
            if (Number(btn.dataset.odd) === oddIdx) {
              score += 30;
              window.Jogo.Audio.sparkle();
              window.Jogo.Effects.sparkles(e.clientX, e.clientY);
              if (round < total) {
                round++;
                nextRound();
              } else {
                finish(score);
              }
            } else {
              score = Math.max(0, score - 5);
              btn.classList.add('shake-once');
              window.Jogo.Audio.toggle();
              addTimeout(() => btn.classList.remove('shake-once'), 280);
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
          <div class="timer-bar-wrap"><div class="timer-bar-fill" style="width:${(nextIdx / items.length) * 100}%;"></div></div>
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
          btn.addEventListener('click', (e) => {
            if (btn.dataset.ord === items[nextIdx]) {
              nextIdx++;
              window.Jogo.Audio.note(480 + nextIdx * 55);
              window.Jogo.Effects.sparkles(e.clientX, e.clientY);
              if (nextIdx >= items.length) {
                finish(Math.max(60, 150 - mistakes * 10));
              } else {
                draw();
              }
            } else {
              mistakes++;
              btn.classList.add('shake-once');
              window.Jogo.Audio.toggle();
              addTimeout(() => btn.classList.remove('shake-once'), 280);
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
        const maxQty = window.Jogo.State.data.arcadeDifficulty === 'facil' ? 6 : 10;
        const qty = 2 + Math.floor(Math.random() * maxQty);
        const opts = shuffle([qty, qty + 1, Math.max(1, qty - 1), qty + 2]);
        let locked = false;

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
          btn.addEventListener('click', (e) => {
            if (locked) return;
            locked = true;
            if (Number(btn.dataset.cnt) === qty) {
              score += 35;
              btn.classList.add('quiz-correct');
              window.Jogo.Audio.sparkle();
              window.Jogo.Effects.sparkles(e.clientX, e.clientY);
            } else {
              btn.classList.add('quiz-wrong');
              window.Jogo.Audio.toggle();
            }
            addTimeout(() => {
              if (round < total) {
                round++;
                nextRound();
              } else {
                finish(score);
              }
            }, 520);
          });
        });
      }
      nextRound();
    },

    /* ===== ENGINE 11: QUIZ DIVERTIDO COM FEEDBACK VERDE/VERMELHO ===== */
    runQuiz(body, g, finish) {
      let round = 1;
      let score = 0;
      const total = 4;

      function nextQ() {
        const item = buildQuizQuestion(g.topic);
        let locked = false;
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
          btn.addEventListener('click', (e) => {
            if (locked) return;
            locked = true;
            if (btn.dataset.qopt === item.answer) {
              score += 35;
              btn.classList.add('quiz-correct');
              window.Jogo.Audio.sparkle();
              window.Jogo.Effects.sparkles(e.clientX, e.clientY);
            } else {
              btn.classList.add('quiz-wrong');
              const rightBtn = Array.from(body.querySelectorAll('[data-qopt]')).find(
                (b) => b.dataset.qopt === item.answer
              );
              if (rightBtn) rightBtn.classList.add('quiz-correct');
              window.Jogo.Audio.toggle();
            }
            addTimeout(() => {
              if (round < total) {
                round++;
                nextQ();
              } else {
                finish(score);
              }
            }, 700);
          });
        });
      }
      nextQ();
    },

    /* ===== ENGINE 12: JOGO DA VELHA (1P vs Robô Fofo ou 2P Dupla!) ===== */
    runTicTacToe(body, g, container, app) {
      const players = this.session.players;
      const isVsBot = players.length === 1;
      const p1Name = players[0].char.name;
      const p2Name = isVsBot ? 'Robô Fofo 🤖' : players[1].char.name;
      const board = Array(9).fill('');
      let turn = 0;
      let done = false;
      const WINS = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6],
      ];

      function checkWin(mark) {
        return WINS.some(([a, b, c]) => board[a] === mark && board[b] === mark && board[c] === mark);
      }

      function endWith(winnerIdx) {
        done = true;
        if (winnerIdx === 0) players[0].score = 150;
        else if (winnerIdx === 1 && players[1]) players[1].score = 150;
        else players.forEach((p) => (p.score = 90));
        addTimeout(() => Arcade.renderPodium(container, app), 700);
      }

      function draw() {
        body.innerHTML = `
          <div class="mini-hud">
            <span>Vez de: <strong>${turn === 0 ? p1Name + ' ' + g.p1Icon : p2Name + ' ' + g.p2Icon}</strong></span>
            <span>${g.p1Icon} vs ${g.p2Icon}</span>
          </div>
          <div class="whack-grid">
            ${board.map((cell, i) => `<button class="whack-hole" data-ttt="${i}">${cell}</button>`).join('')}
          </div>
        `;
        body.querySelectorAll('[data-ttt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (done) return;
            const i = Number(btn.dataset.ttt);
            if (board[i]) return;
            const mark = turn === 0 ? g.p1Icon : g.p2Icon;
            board[i] = mark;
            window.Jogo.Audio.pop();
            if (checkWin(mark)) {
              draw();
              endWith(turn);
              return;
            }
            if (board.every(Boolean)) {
              draw();
              endWith(-1);
              return;
            }
            turn = 1 - turn;
            draw();
            if (isVsBot && turn === 1 && !done) {
              addTimeout(() => {
                const empties = board.map((v, idx) => (v ? -1 : idx)).filter((x) => x >= 0);
                if (!empties.length) return;
                const move = pick(empties);
                board[move] = g.p2Icon;
                window.Jogo.Audio.pop();
                if (checkWin(g.p2Icon)) {
                  draw();
                  endWith(1);
                } else if (board.every(Boolean)) {
                  draw();
                  endWith(-1);
                } else {
                  turn = 0;
                  draw();
                }
              }, 420);
            }
          });
        });
      }
      draw();
    },

    /* ===== ENGINE 13: CAÇA AO TESOURO ===== */
    runTreasure(body, g, finish) {
      const gems = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3);
      const opened = Array(9).fill(false);
      let found = 0;
      let tries = 0;

      function draw() {
        body.innerHTML = `
          <div class="mini-hud">
            <span>Ache os 3 tesouros ${g.gem}! (${found}/3)</span>
            <span>Tentativas: <strong>${tries}</strong></span>
          </div>
          <div class="whack-grid">
            ${opened
              .map((op, i) => {
                const isGem = gems.includes(i);
                return `<button class="whack-hole ${op && isGem ? 'bonus-hole' : ''}" data-tr="${i}">${op ? (isGem ? g.gem : g.empty) : g.cover}</button>`;
              })
              .join('')}
          </div>
        `;
        body.querySelectorAll('[data-tr]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            const i = Number(btn.dataset.tr);
            if (opened[i]) return;
            opened[i] = true;
            tries++;
            if (gems.includes(i)) {
              found++;
              window.Jogo.Audio.sparkle();
              window.Jogo.Effects.sparkles(e.clientX, e.clientY);
            } else {
              window.Jogo.Audio.pop();
            }
            draw();
            if (found >= 3) {
              const pts = Math.max(70, 180 - (tries - 3) * 18);
              addTimeout(() => finish(pts), 480);
            }
          });
        });
      }
      draw();
    },

    /* ===== ENGINE 14: ESTOURA BALÕES / BOLHAS SUBINDO (60fps!) ===== */
    runBalloon(body, g, finish) {
      const isEasy = window.Jogo.State.data.arcadeDifficulty === 'facil';
      let score = 0;
      const totalSec = isEasy ? 16 : 14;
      let timeLeft = totalSec;
      const items = [];

      body.innerHTML = `
        <div class="mini-hud">
          <span>Estoure tudo subindo! ⭐ <strong id="b-score">0</strong></span>
          <span>⏱️ <strong id="b-time">${timeLeft}s</strong></span>
        </div>
        <div class="timer-bar-wrap"><div class="timer-bar-fill" id="b-bar" style="width:100%;"></div></div>
        <div class="catch-arena" id="balloon-arena"></div>
      `;
      const arena = body.querySelector('#balloon-arena');

      function spawnBalloon() {
        const isBonus = Math.random() < 0.18;
        const el = document.createElement('button');
        el.className = `falling-item ${isBonus ? 'bonus-glow' : ''}`;
        el.textContent = isBonus ? g.bonus : pick(g.items);
        const x = 10 + Math.random() * 78;
        el.style.left = x + '%';
        el.style.top = '102%';
        arena.appendChild(el);

        const obj = {
          el,
          x,
          y: 102,
          wobble: Math.random() * Math.PI * 2,
          speed: (isEasy ? 0.48 : 0.68) + Math.random() * 0.35,
          alive: true,
        };
        items.push(obj);

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (!obj.alive) return;
          obj.alive = false;
          el.remove();
          const pts = isBonus ? 25 : 12;
          score += pts;
          window.Jogo.Audio.pop();
          window.Jogo.Effects.sparkles(e.clientX, e.clientY);
          spawnFloatText(arena, obj.x, obj.y, `+${pts}`, false);
          const sc = body.querySelector('#b-score');
          if (sc) sc.textContent = score;
        });
      }

      function loop() {
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          if (!it.alive) {
            items.splice(i, 1);
            continue;
          }
          it.y -= it.speed;
          it.wobble += 0.06;
          it.el.style.top = it.y + '%';
          it.el.style.left = Math.max(6, Math.min(90, it.x + Math.sin(it.wobble) * 3)) + '%';
          if (it.y < -12) {
            it.alive = false;
            it.el.remove();
            items.splice(i, 1);
          }
        }
        activeRafs.push(requestAnimationFrame(loop));
      }

      activeRafs.push(requestAnimationFrame(loop));
      addInterval(spawnBalloon, isEasy ? 500 : 390);
      addInterval(() => {
        timeLeft--;
        const tm = body.querySelector('#b-time');
        const bar = body.querySelector('#b-bar');
        if (tm) tm.textContent = timeLeft + 's';
        if (bar) bar.style.width = Math.max(0, (timeLeft / totalSec) * 100) + '%';
        if (timeLeft <= 0) finish(score);
      }, 1000);
    },

    /* ===== ENGINE 15: LABIRINTO / TRILHA 4x4 ===== */
    runMaze(body, g, finish) {
      const curChar = this.session.players[this.session.turnIndex].char;
      let round = 1;
      const totalRounds = 2;
      let steps = 0;

      function startStage() {
        let pos = 0; // canto superior esquerdo (0..15), chegada = 15
        const layouts = [
          [5, 6, 9],
          [1, 6, 10],
          [4, 9, 13],
          [2, 5, 11],
        ];
        const blocks = pick(layouts);

        function draw() {
          const cellsHtml = Array.from({ length: 16 }, (_, idx) => {
            const isPlayer = idx === pos;
            const isGoal = idx === 15;
            const isBlock = blocks.includes(idx);
            let content = '';
            if (isPlayer) {
              content = `<span class="arcade-mini-avatar">${window.Jogo.Renderer.renderCharacterSVG(curChar, { avatarOnly: true })}</span>`;
            } else if (isGoal) {
              content = g.goal;
            } else if (isBlock) {
              content = g.block;
            }
            return `<button class="maze-cell ${isBlock ? 'blocked' : ''} ${isGoal ? 'bonus-hole' : ''}" data-mcell="${idx}">${content}</button>`;
          }).join('');

          body.innerHTML = `
            <div class="mini-hud">
              <span>Leve ${curChar.name} até ${g.goal}! (${round}/${totalRounds})</span>
              <span>Passos: <strong>${steps}</strong></span>
            </div>
            <div class="maze-grid">${cellsHtml}</div>
            <div class="maze-arrows">
              <button class="btn" data-mdir="-4">⬆️</button>
              <button class="btn" data-mdir="-1">⬅️</button>
              <button class="btn" data-mdir="1">➡️</button>
              <button class="btn" data-mdir="4">⬇️</button>
            </div>
          `;

          function tryMove(target) {
            if (target < 0 || target > 15 || blocks.includes(target)) {
              window.Jogo.Audio.toggle();
              return;
            }
            const r1 = Math.floor(pos / 4), c1 = pos % 4;
            const r2 = Math.floor(target / 4), c2 = target % 4;
            if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
            pos = target;
            steps++;
            window.Jogo.Audio.pop();
            if (pos === 15) {
              window.Jogo.Audio.sparkle();
              if (round < totalRounds) {
                round++;
                addTimeout(startStage, 350);
              } else {
                finish(Math.max(80, 180 - steps * 4));
              }
            } else {
              draw();
            }
          }

          body.querySelectorAll('[data-mcell]').forEach((btn) => {
            btn.addEventListener('click', () => tryMove(Number(btn.dataset.mcell)));
          });
          body.querySelectorAll('[data-mdir]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const d = Number(btn.dataset.mdir);
              if (d === -1 && pos % 4 === 0) return;
              if (d === 1 && pos % 4 === 3) return;
              tryMove(pos + d);
            });
          });
        }
        draw();
      }
      startStage();
    },
  };

  window.Jogo.Views.ArcadeView = Arcade;
})();
