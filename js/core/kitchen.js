/* Cidade das Roupas — Mini-Cozinha & Livro de Receitas!
 * Misture 2 ingredientes na panela mágica para descobrir 12 pratos deliciosos e dar para o personagem comer!
 */
window.Jogo = window.Jogo || {};

(function () {
  const INGREDIENTS = [
    { id: 'morango', label: 'Morango', emoji: '🍓' },
    { id: 'chocolate', label: 'Chocolate', emoji: '🍫' },
    { id: 'leite', label: 'Leite', emoji: '🥛' },
    { id: 'farinha', label: 'Massa', emoji: '🌾' },
    { id: 'queijo', label: 'Queijo', emoji: '🧀' },
    { id: 'tomate', label: 'Tomate', emoji: '🍅' },
    { id: 'ovo', label: 'Ovo', emoji: '🥚' },
    { id: 'gelo', label: 'Gelo', emoji: '🧊' },
  ];

  const RECIPES = [
    { id: 'pizza_quente', pair: ['farinha', 'queijo'], alt: ['tomate', 'queijo'], name: 'Pizza Quentinha', emoji: '🍕', handItem: 'pizza' },
    { id: 'bolo_morango', pair: ['farinha', 'morango'], name: 'Bolo de Morango', emoji: '🍰', handItem: 'bolo' },
    { id: 'cupcake_choc', pair: ['farinha', 'chocolate'], name: 'Bolinho de Chocolate', emoji: '🧁', handItem: 'bolo' },
    { id: 'milkshake_rosa', pair: ['leite', 'morango'], name: 'Milkshake Rosa', emoji: '🥤', handItem: 'suco' },
    { id: 'chocolate_quente', pair: ['leite', 'chocolate'], name: 'Achocolatado Cremoso', emoji: '☕', handItem: 'suco' },
    { id: 'sorvete_morango', pair: ['gelo', 'morango'], name: 'Sorvete de Morango', emoji: '🍧', handItem: 'sorvete' },
    { id: 'sorvete_choc', pair: ['gelo', 'chocolate'], name: 'Sorvete de Chocolate', emoji: '🍨', handItem: 'sorvete' },
    { id: 'sorvete_creme', pair: ['gelo', 'leite'], name: 'Casquinha Cremosa', emoji: '🍦', handItem: 'sorvete' },
    { id: 'panqueca', pair: ['farinha', 'ovo'], alt: ['leite', 'ovo'], name: 'Panqueca Dourada', emoji: '🥞', handItem: 'bolo' },
    { id: 'omelete_chique', pair: ['ovo', 'queijo'], alt: ['ovo', 'tomate'], name: 'Omelete do Chef', emoji: '🍳', handItem: 'pizza' },
    { id: 'fondue_docinho', pair: ['morango', 'chocolate'], name: 'Morango com Chocolate', emoji: '🍓', handItem: 'bolo' },
    { id: 'macarrao_chique', pair: ['farinha', 'tomate'], name: 'Espaguete Chique', emoji: '🍝', handItem: 'pizza' },
  ];

  function matchPair(a, b) {
    const s1 = [a, b].sort().join('+');
    for (const r of RECIPES) {
      if (r.pair.slice().sort().join('+') === s1) return r;
      if (r.alt && r.alt.slice().sort().join('+') === s1) return r;
    }
    return {
      id: 'salada_maluca',
      name: 'Misturinha Surpresa',
      emoji: '🥗',
      handItem: 'bolo',
    };
  }

  function openKitchen() {
    const old = document.getElementById('kitchen-modal');
    if (old) old.remove();

    let slot1 = null;
    let slot2 = null;
    let cookedDish = null;

    const modal = document.createElement('div');
    modal.id = 'kitchen-modal';
    modal.className = 'modal-backdrop';

    function render() {
      const s = window.Jogo.State.data;
      const char = window.Jogo.State.getSelectedChar();
      const book = s.recipesCooked || [];

      const ingHtml = INGREDIENTS.map(
        (ing) => `
          <button class="option-card" data-ing="${ing.id}">
            <span class="opt-emoji">${ing.emoji}</span>
            <span>${ing.label}</span>
          </button>`
      ).join('');

      const i1 = INGREDIENTS.find((x) => x.id === slot1);
      const i2 = INGREDIENTS.find((x) => x.id === slot2);

      const resultHtml = cookedDish
        ? `
          <div class="gacha-result pop-in">
            <span style="font-size:2.8rem;">${cookedDish.emoji}</span>
            <strong>${cookedDish.name}!</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <button class="btn btn-primary" id="kitchen-eat-now">😋 ${char.name} comer agora!</button>
              <button class="btn btn-teal" id="kitchen-hold">✋ Segurar na mão</button>
            </div>
          </div>`
        : '';

      const bookHtml = RECIPES.map((r) => {
        const known = book.includes(r.id);
        return `
          <div class="recipe-badge ${known ? 'unlocked' : ''}" title="${known ? r.name : 'Descubra misturando!'}">
            <span>${known ? r.emoji : '❓'}</span>
            <span>${known ? r.name : '???'}</span>
          </div>`;
      }).join('');

      modal.innerHTML = `
        <div class="modal-card pop-in">
          <div class="modal-header">
            <span>🍳 Cozinha Mágica (${book.length}/${RECIPES.length} receitas)</span>
            <button class="btn btn-icon" id="kitchen-close">✕</button>
          </div>

          <div class="kitchen-pot-box">
            <div class="pot-slots">
              <div class="pot-slot">${i1 ? `${i1.emoji} ${i1.label}` : '1º ingrediente'}</div>
              <span style="font-weight:900;font-size:1.3rem;">+</span>
              <div class="pot-slot">${i2 ? `${i2.emoji} ${i2.label}` : '2º ingrediente'}</div>
            </div>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button class="btn btn-yellow" id="kitchen-cook" ${slot1 && slot2 ? '' : 'disabled'}>🍳 Cozinhar!</button>
              <button class="btn" id="kitchen-clear">🧹 Limpar</button>
            </div>
          </div>

          ${resultHtml}

          <div>
            <h3 class="section-title">Escolha 2 ingredientes:</h3>
            <div class="items-grid">${ingHtml}</div>
          </div>

          <div>
            <h3 class="section-title">📖 Livro de Receitas Descobertas:</h3>
            <div class="recipe-book-grid">${bookHtml}</div>
          </div>
        </div>
      `;

      modal.querySelector('#kitchen-close').addEventListener('click', () => {
        modal.remove();
        if (window.Jogo.App) window.Jogo.App.render();
      });

      modal.querySelector('#kitchen-clear').addEventListener('click', () => {
        slot1 = null;
        slot2 = null;
        cookedDish = null;
        window.Jogo.Audio.toggle();
        render();
      });

      modal.querySelectorAll('[data-ing]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.ing;
          cookedDish = null;
          if (!slot1) slot1 = id;
          else if (!slot2) slot2 = id;
          else {
            slot1 = id;
            slot2 = null;
          }
          window.Jogo.Audio.pop();
          render();
        });
      });

      const cookBtn = modal.querySelector('#kitchen-cook');
      if (cookBtn) {
        cookBtn.addEventListener('click', () => {
          if (!slot1 || !slot2) return;
          cookedDish = matchPair(slot1, slot2);
          const isNew = window.Jogo.State.unlockRecipe(cookedDish.id);
          if (isNew && cookedDish.id !== 'salada_maluca') {
            window.Jogo.State.addCoins(15);
            if (window.Jogo.App) window.Jogo.App.toast(`Nova receita! +15 🪙 (${cookedDish.name})`);
          }
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          render();
        });
      }

      const eatNow = modal.querySelector('#kitchen-eat-now');
      if (eatNow && cookedDish) {
        eatNow.addEventListener('click', () => {
          window.Jogo.Audio.eat();
          window.Jogo.Effects.hearts();
          char.expression = 'rindo';
          window.Jogo.State.setSpeech(char.id, `Hummm! ${cookedDish.name} delicioso! 😋`);
          window.Jogo.State.save();
          modal.remove();
          if (window.Jogo.App) {
            window.Jogo.App.toast(`${char.name} comeu ${cookedDish.name}! 😋`);
            window.Jogo.App.render();
          }
        });
      }

      const holdBtn = modal.querySelector('#kitchen-hold');
      if (holdBtn && cookedDish) {
        holdBtn.addEventListener('click', () => {
          char.outfit.handItem = cookedDish.handItem || 'bolo';
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          modal.remove();
          if (window.Jogo.App) window.Jogo.App.render();
        });
      }
    }

    render();
    document.body.appendChild(modal);
  }

  window.Jogo.Kitchen = { open: openKitchen, recipes: RECIPES };
})();
