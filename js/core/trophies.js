/* Cidade das Roupas — Álbum de Conquistas & Troféus (12 Medalhas Colecionáveis!) */
window.Jogo = window.Jogo || {};

(function () {
  const TROPHIES = [
    { id: 'first_look', emoji: '👗', title: 'Primeira Estilista', desc: 'Salve 1 look no Depósito de Roupas', check: (s) => (s.savedLooks || []).length >= 1 },
    { id: 'super_stylist', emoji: '✨', title: 'Super Estilista', desc: 'Salve 3 looks diferentes', check: (s) => (s.savedLooks || []).length >= 3 },
    { id: 'new_friend', emoji: '🫶', title: 'Turma Crescendo', desc: 'Crie 1 novo amigo além dos 5 iniciais', check: (s) => (s.characters || []).length >= 6 },
    { id: 'house_artist', emoji: '🏠', title: 'Decoradora', desc: 'Coloque 3 itens de decoração em uma casa', check: (s) => Object.values(s.roomDecor || {}).some((l) => l.length >= 3) },
    { id: 'house_painter', emoji: '🎨', title: 'Pintora de Casas', desc: 'Pinte uma das 3 casas com nova cor', check: (s) => Object.keys(s.houseColors || {}).length >= 1 },
    { id: 'arcade_star', emoji: '⭐', title: 'Estrela dos Jogos', desc: 'Ganhe 5 estrelas nos minijogos', check: (s) => Object.values(s.arcadeScores || {}).reduce((a, b) => a + (b.stars || 0), 0) >= 5 },
    { id: 'arcade_master', emoji: '🏆', title: 'Campeã dos Jogos', desc: 'Ganhe 15 estrelas nos minijogos', check: (s) => Object.values(s.arcadeScores || {}).reduce((a, b) => a + (b.stars || 0), 0) >= 15 },
    { id: 'fav_gamer', emoji: '❤️', title: 'Meus Favoritos', desc: 'Favorite 2 minijogos com ❤️', check: (s) => (s.arcadeFavorites || []).length >= 2 },
    { id: 'gacha_1', emoji: '🎁', title: 'Primeira Surpresa', desc: 'Desbloqueie 1 item na Máquina de Surpresas', check: (s) => (s.unlockedSecrets || []).length >= 1 },
    { id: 'gacha_all', emoji: '💎', title: 'Coleção Completa', desc: 'Desbloqueie todos os 6 itens raros', check: (s) => (s.unlockedSecrets || []).length >= 6 },
    { id: 'mission_pro', emoji: '👑', title: 'Rainha das Missões', desc: 'Complete 2 Desafios de Moda', check: (s) => (s.missionsDone || 0) >= 2 },
    { id: 'rich_coins', emoji: '🪙', title: 'Cofre Cheio', desc: 'Junte 150 moedinhas ou mais', check: (s) => (s.coins || 0) >= 150 },
    { id: 'mini_chef', emoji: '🍳', title: 'Mini Chef', desc: 'Descubra 3 receitas na Cozinha Mágica', check: (s) => (s.recipesCooked || []).length >= 3 },
    { id: 'master_chef', emoji: '🍰', title: 'Mestre Cuca', desc: 'Descubra 8 receitas na Cozinha Mágica', check: (s) => (s.recipesCooked || []).length >= 8 },
  ];

  function openTrophies() {
    const old = document.getElementById('trophies-modal');
    if (old) old.remove();

    const s = window.Jogo.State.data;
    const earned = TROPHIES.filter((t) => t.check(s)).length;

    const modal = document.createElement('div');
    modal.id = 'trophies-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card pop-in">
        <div class="modal-header">
          <span>🏆 Álbum de Troféus (${earned}/${TROPHIES.length})</span>
          <button class="btn btn-icon" id="trophies-close">✕</button>
        </div>

        <div class="trophy-grid">
          ${TROPHIES.map((t) => {
            const ok = t.check(s);
            return `
              <div class="trophy-card ${ok ? 'earned' : ''}">
                <span class="trophy-emoji">${ok ? t.emoji : '🔒'}</span>
                <strong>${t.title}</strong>
                <span class="trophy-desc">${t.desc}</span>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;

    modal.querySelector('#trophies-close').addEventListener('click', () => modal.remove());
    document.body.appendChild(modal);
    if (earned > 0) {
      window.Jogo.Audio.sparkle();
      window.Jogo.Effects.confetti();
    }
  }

  window.Jogo.Trophies = { open: openTrophies, list: TROPHIES };
})();
