/* Cidade das Roupas — Depósito de Roupas Completo */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const CATEGORY_MAP = {
    tops: { field: 'top', colorField: 'topColor', label: 'Escolha a blusa' },
    bottoms: { field: 'bottom', colorField: 'bottomColor', label: 'Escolha a calça ou saia' },
    dresses: { field: 'dress', colorField: 'dressColor', label: 'Escolha o vestido ou macacão' },
    shoes: { field: 'shoes', colorField: 'shoesColor', label: 'Escolha os sapatos' },
    hats: { field: 'hat', colorField: 'hatColor', label: 'Escolha o chapéu ou tiara' },
    accessories: { field: 'accessory', colorField: 'accessoryColor', label: 'Escolha o acessório' },
  };

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  window.Jogo.Views.WardrobeView = {
    render(container, app) {
      const state = window.Jogo.State.data;
      const char = window.Jogo.State.getSelectedChar();
      const cat = state.wardrobeTab || 'tops';
      const meta = CATEGORY_MAP[cat];
      const items = window.Jogo.Data.CLOTHES[cat] || [];
      const colors = window.Jogo.Data.CLOTHES_COLORS;
      const cats = window.Jogo.Data.WARDROBE_CATEGORIES;

      const tabsHtml = cats
        .map(
          (c) => `
          <button class="tab-btn ${c.id === cat ? 'active' : ''}" data-cat="${c.id}">
            <span>${c.emoji}</span> ${c.label}
          </button>`
        )
        .join('');

      const itemsHtml = items
        .map((item) => {
          const active = char.outfit[meta.field] === item.id;
          return `
            <button class="option-card ${active ? 'active' : ''}" data-item-id="${item.id}">
              <span>${item.label}</span>
            </button>`;
        })
        .join('');

      const colorsHtml = colors
        .map((c) => {
          const active =
            (char.outfit[meta.colorField] || '').toUpperCase() === c.id.toUpperCase();
          return `
            <button
              class="color-swatch ${active ? 'active' : ''}"
              data-color="${c.id}"
              title="${c.label}"
              style="background:${c.id};"
            ></button>`;
        })
        .join('');

      const savedLooksHtml = state.savedLooks.length
        ? state.savedLooks
            .map(
              (look) => `
              <button class="look-pill" data-look-id="${look.id}">
                ⭐ ${look.label}
              </button>`
            )
            .join('')
        : `<span style="color:var(--ink-soft);font-weight:700;font-size:0.9rem;">Ainda não salvou nenhum look. Clique em "Salvar look"!</span>`;

      const collapsed = app.ui && app.ui.closetCollapsed;
      container.innerHTML = `
        <div class="studio-layout ${collapsed ? 'panel-collapsed' : ''}">
          <div class="preview-stage">
            <div class="preview-header">
              <div class="preview-name-pill">${char.name}</div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-yellow btn-sm-toggle" id="btn-toggle-closet" title="Minimizar ou mostrar roupas">
                  ${collapsed ? '👗 Roupas ▴' : '⤢ Ver grande'}
                </button>
                <button class="btn btn-purple" id="btn-go-creator">🎨 Rosto</button>
              </div>
            </div>
            <div class="preview-podium" id="wardrobe-podium">
              ${window.Jogo.Renderer.renderCharacterSVG(char)}
            </div>
            <div class="preview-actions">
              <button class="btn btn-yellow" id="btn-surprise">🎲 Surpresa!</button>
              <button class="btn btn-teal" id="btn-save-look">⭐ Salvar look</button>
            </div>
          </div>

          <div class="closet-panel">
            <div class="tabs-row">${tabsHtml}</div>
            <div class="closet-scroll">
              <div>
                <h3 class="section-title">${meta.label}</h3>
                <div class="items-grid">${itemsHtml}</div>
              </div>
              <div>
                <h3 class="section-title">Escolha a cor 🎨</h3>
                <div class="colors-row">${colorsHtml}</div>
              </div>
              <div>
                <h3 class="section-title">Looks salvos ⭐</h3>
                <div class="saved-looks-row">${savedLooksHtml}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      const toggleClosetBtn = container.querySelector('#btn-toggle-closet');
      if (toggleClosetBtn) {
        toggleClosetBtn.addEventListener('click', () => {
          if (!app.ui) return;
          app.ui.closetCollapsed = !app.ui.closetCollapsed;
          window.Jogo.Audio.pop();
          app.render();
        });
      }

      const podium = container.querySelector('#wardrobe-podium');
      function bounce() {
        podium.classList.remove('bounce-once');
        void podium.offsetWidth;
        podium.classList.add('bounce-once');
      }

      container.querySelector('#btn-go-creator').addEventListener('click', () => {
        app.openCreator();
      });

      container.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.wardrobeTab = btn.dataset.cat;
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelectorAll('[data-item-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemId = btn.dataset.itemId;
          char.outfit[meta.field] = itemId;
          // Se escolher blusa ou calça, tira o vestido para aparecer a roupa!
          if ((cat === 'tops' || cat === 'bottoms') && itemId !== 'none') {
            char.outfit.dress = 'none';
          }
          window.Jogo.State.save();
          window.Jogo.Audio.dress();
          app.render();
          const newPodium = document.querySelector('#wardrobe-podium');
          if (newPodium) newPodium.classList.add('bounce-once');
        });
      });

      container.querySelectorAll('[data-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.outfit[meta.colorField] = btn.dataset.color;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelector('#btn-surprise').addEventListener('click', () => {
        const useDress = Math.random() < 0.38;
        char.outfit.top = pickRandom(window.Jogo.Data.CLOTHES.tops).id;
        char.outfit.topColor = pickRandom(colors).id;
        char.outfit.bottom = pickRandom(window.Jogo.Data.CLOTHES.bottoms).id;
        char.outfit.bottomColor = pickRandom(colors).id;
        char.outfit.dress = useDress
          ? pickRandom(window.Jogo.Data.CLOTHES.dresses.filter((d) => d.id !== 'none')).id
          : 'none';
        char.outfit.dressColor = pickRandom(colors).id;
        char.outfit.shoes = pickRandom(window.Jogo.Data.CLOTHES.shoes).id;
        char.outfit.shoesColor = pickRandom(colors).id;
        char.outfit.hat = pickRandom(window.Jogo.Data.CLOTHES.hats).id;
        char.outfit.hatColor = pickRandom(colors).id;
        char.outfit.accessory = pickRandom(window.Jogo.Data.CLOTHES.accessories).id;
        char.outfit.accessoryColor = pickRandom(colors).id;
        window.Jogo.State.save();
        window.Jogo.Audio.sparkle();
        app.toast(`Look surpresa para ${char.name}! ✨`);
        app.render();
        bounce();
      });

      container.querySelector('#btn-save-look').addEventListener('click', () => {
        const label = window.Jogo.State.saveCurrentLook(char);
        window.Jogo.Audio.sparkle();
        app.toast(`Look "${label}" salvo! ⭐`);
        app.render();
      });

      container.querySelectorAll('[data-look-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const look = state.savedLooks.find((l) => l.id === btn.dataset.lookId);
          if (look) {
            window.Jogo.State.applyLook(char, look);
            window.Jogo.Audio.dress();
            app.toast(`${char.name} vestiu ${look.label}!`);
            app.render();
          }
        });
      });
    },
  };
})();
