/* Cidade das Roupas — Máquina de Cápsulas / Presentes Mágicos! (Gachapon com Moedinhas 🪙) */
window.Jogo = window.Jogo || {};

(function () {
  const PRIZES = [
    { id: 'vestido_sereia', label: 'Vestido Sereia Mágica', emoji: '🧜‍♀️', type: 'dress', value: 'vestido_sereia', color: '#2EC4B6' },
    { id: 'asas_arcoiris', label: 'Asas de Arco-íris', emoji: '🌈', type: 'accessory', value: 'asas_arcoiris', color: '#FF5E9C' },
    { id: 'coroa_diamante', label: 'Coroa de Diamante', emoji: '💎', type: 'hat', value: 'coroa_diamante', color: '#4CC9F0' },
    { id: 'oculos_estrela', label: 'Óculos de Estrela', emoji: '🌟', type: 'accessory', value: 'oculos_estrela', color: '#F7B731' },
    { id: 'pet_pandinha', label: 'Pet Pandinha', emoji: '🐼', type: 'pet', value: 'pandinha' },
    { id: 'pet_dragaozinho', label: 'Pet Dragãozinho', emoji: '🐉', type: 'pet', value: 'dragaozinho' },
  ];

  const SPIN_COST = 30;

  function openGacha() {
    const old = document.getElementById('gacha-modal');
    if (old) old.remove();

    let lastPrize = null;
    let spinning = false;
    const modal = document.createElement('div');
    modal.id = 'gacha-modal';
    modal.className = 'modal-backdrop';

    function render() {
      const s = window.Jogo.State.data;
      const char = window.Jogo.State.getSelectedChar();
      const unlocked = s.unlockedSecrets || [];

      const collectionHtml = PRIZES.map((p) => {
        const has = unlocked.includes(p.id);
        return `
          <button class="prize-slot ${has ? 'unlocked' : ''}" data-equip-prize="${p.id}" ${has ? '' : 'disabled'}>
            <span style="font-size:1.6rem;">${has ? p.emoji : '❓'}</span>
            <span>${has ? p.label : 'Surpresa'}</span>
          </button>`;
      }).join('');

      const resultHtml = lastPrize
        ? `<div class="gacha-result pop-in">
             <span style="font-size:2.4rem;">${lastPrize.emoji}</span>
             <div><strong>Você ganhou: ${lastPrize.label}!</strong></div>
             <button class="btn btn-teal" id="gacha-equip-now">✨ Vestir em ${char.name}!</button>
           </div>`
        : '';

      modal.innerHTML = `
        <div class="modal-card pop-in">
          <div class="modal-header">
            <span>🎁 Máquina de Surpresas</span>
            <span class="game-hud-pill">🪙 ${s.coins} moedas</span>
            <button class="btn btn-icon" id="gacha-close">✕</button>
          </div>

          <div class="gacha-machine ${spinning ? 'shake-once' : ''}">
            <div class="gacha-dome">
              <span>🔴</span><span>🟡</span><span>🔵</span><span>🟣</span><span>🟢</span>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" id="gacha-spin" ${spinning ? 'disabled' : ''}>
                🎁 Girar Cápsula (${SPIN_COST} 🪙)
              </button>
              <button class="btn btn-yellow" id="gacha-free-coins">🪙 Ganhar +30 Grátis!</button>
            </div>
          </div>

          ${resultHtml}

          <div>
            <h3 class="section-title">Coleção Especial (${unlocked.length}/${PRIZES.length}) — toque para vestir em ${char.name}:</h3>
            <div class="prize-grid">${collectionHtml}</div>
          </div>
        </div>
      `;

      modal.querySelector('#gacha-close').addEventListener('click', () => {
        modal.remove();
        if (window.Jogo.App) window.Jogo.App.render();
      });

      modal.querySelector('#gacha-free-coins').addEventListener('click', () => {
        window.Jogo.State.addCoins(30);
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.35);
        render();
      });

      modal.querySelector('#gacha-spin').addEventListener('click', () => {
        if (s.coins < SPIN_COST) {
          window.Jogo.Audio.toggle();
          if (window.Jogo.App) window.Jogo.App.toast('Jogue minijogos ou pegue moedas grátis! 🪙');
          return;
        }
        window.Jogo.State.addCoins(-SPIN_COST);
        spinning = true;
        window.Jogo.Audio.boing();
        render();

        setTimeout(() => {
          spinning = false;
          const locked = PRIZES.filter((p) => !(s.unlockedSecrets || []).includes(p.id));
          const pool = locked.length ? locked : PRIZES;
          lastPrize = pool[Math.floor(Math.random() * pool.length)];
          window.Jogo.State.unlockSecret(lastPrize.id);
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          render();
        }, 520);
      });

      function equipPrize(prize) {
        const ch = window.Jogo.State.getSelectedChar();
        if (prize.type === 'dress') {
          ch.outfit.dress = prize.value;
          ch.outfit.dressColor = prize.color || '#FF5E9C';
        } else if (prize.type === 'hat') {
          ch.outfit.hat = prize.value;
          ch.outfit.hatColor = prize.color || '#4CC9F0';
        } else if (prize.type === 'accessory') {
          ch.outfit.accessory = prize.value;
          ch.outfit.accessoryColor = prize.color || '#F7B731';
        } else if (prize.type === 'pet') {
          ch.pet = prize.value;
        }
        window.Jogo.State.save();
        window.Jogo.Audio.dress();
        window.Jogo.Effects.confetti();
        if (window.Jogo.App) {
          window.Jogo.App.toast(`${ch.name} usou ${prize.label}! ✨`);
          window.Jogo.App.render();
        }
      }

      const eqNow = modal.querySelector('#gacha-equip-now');
      if (eqNow && lastPrize) {
        eqNow.addEventListener('click', () => equipPrize(lastPrize));
      }

      modal.querySelectorAll('[data-equip-prize]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = PRIZES.find((x) => x.id === btn.dataset.equipPrize);
          if (p) equipPrize(p);
        });
      });
    }

    render();
    document.body.appendChild(modal);
  }

  window.Jogo.Gacha = { open: openGacha };
})();
