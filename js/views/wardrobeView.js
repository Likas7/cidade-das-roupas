/* Cidade das Roupas — Depósito de Roupas com Estampas, Desafio de Moda e Foto! */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const CATEGORY_MAP = {
    tops: { field: 'top', colorField: 'topColor', patternField: 'topPattern', label: 'Escolha a blusa' },
    bottoms: { field: 'bottom', colorField: 'bottomColor', label: 'Escolha a calça ou saia' },
    dresses: { field: 'dress', colorField: 'dressColor', patternField: 'dressPattern', label: 'Vestidos, Profissões & Fantasias' },
    shoes: { field: 'shoes', colorField: 'shoesColor', label: 'Escolha os sapatos' },
    hats: { field: 'hat', colorField: 'hatColor', label: 'Chapéus, Tiaras & Orelhas' },
    accessories: { field: 'accessory', colorField: 'accessoryColor', label: 'Asas, Capas & Acessórios' },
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
      const patterns = window.Jogo.Data.CLOTHES_PATTERNS;
      const cats = window.Jogo.Data.WARDROBE_CATEGORIES;

      const activeMission = state.activeMissionId
        ? window.Jogo.Data.FASHION_MISSIONS.find((m) => m.id === state.activeMissionId)
        : null;

      const missionBanner = activeMission
        ? `
          <div class="mission-banner pop-in">
            <div>
              <strong>🏆 ${activeMission.title}</strong>
              <div style="font-size:0.82rem;opacity:0.9;">${activeMission.text}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-yellow" id="btn-check-mission" style="padding:6px 12px;">✅ Verificar!</button>
              <button class="item-chip" id="btn-close-mission">✕</button>
            </div>
          </div>`
        : '';

      const tabsHtml = cats
        .map(
          (c) => `
          <button class="tab-btn ${c.id === cat ? 'active' : ''}" data-cat="${c.id}">
            <span>${c.emoji}</span> ${c.label}
          </button>`
        )
        .join('');

      const curColor = char.outfit[meta.colorField] || '#F25C78';
      const itemsHtml = items
        .map((item) => {
          const active = char.outfit[meta.field] === item.id;
          const thumb = window.Jogo.Renderer.renderItemPreviewSVG
            ? window.Jogo.Renderer.renderItemPreviewSVG(cat, item.id, curColor)
            : '';
          return `
            <button class="option-card cloth-thumb-card ${active ? 'active' : ''}" data-item-id="${item.id}">
              <span class="cloth-thumb-wrap">${thumb}</span>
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

      const patternsHtml = meta.patternField
        ? `
          <div>
            <h3 class="section-title">Estampa ✨</h3>
            <div class="saved-looks-row">
              ${patterns
                .map(
                  (pat) => `
                  <button class="item-chip ${(char.outfit[meta.patternField] || 'liso') === pat.id ? 'active' : ''}" data-pattern="${pat.id}">
                    ${pat.emoji} ${pat.label}
                  </button>`
                )
                .join('')}
            </div>
          </div>`
        : '';

      const savedLooksHtml = state.savedLooks.length
        ? state.savedLooks
            .map(
              (look) => `
              <button class="look-pill" data-look-id="${look.id}">
                ⭐ ${look.label}
              </button>`
            )
            .join('')
        : `<span style="color:var(--ink-soft);font-weight:700;font-size:0.86rem;">Clique em "Salvar look" para guardar aqui!</span>`;

      const collapsed = app.ui && app.ui.closetCollapsed;
      container.innerHTML = `
        <div class="studio-layout ${collapsed ? 'panel-collapsed' : ''}">
          <div class="preview-stage">
            <div class="preview-header">
              <div class="preview-name-pill">${char.name}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-yellow btn-sm-toggle" id="btn-toggle-closet">
                  ${collapsed ? '👗 Roupas ▴' : '⤢ Grande'}
                </button>
                <button class="btn btn-purple" id="btn-go-creator">🎨 Rosto</button>
              </div>
            </div>
            ${missionBanner}
            <div class="preview-podium" id="wardrobe-podium">
              ${window.Jogo.Renderer.renderCharacterSVG(char)}
            </div>
            <div class="preview-actions">
              <button class="btn btn-yellow" id="btn-surprise">🎲 Surpresa</button>
              <button class="btn btn-primary" id="btn-mission">🏆 Missão (${state.missionsDone})</button>
              <button class="btn btn-teal" id="btn-save-look">⭐ Salvar</button>
              <button class="btn btn-purple" id="btn-bff-match" title="Vestir outra amiga igualzinho!">👯 Igual</button>
              <button class="btn" id="btn-wardrobe-photo">📸 Foto</button>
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
              ${patternsHtml}
              <div>
                <h3 class="section-title">Looks salvos ⭐</h3>
                <div class="saved-looks-row">${savedLooksHtml}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelector('#btn-toggle-closet').addEventListener('click', () => {
        if (!app.ui) return;
        app.ui.closetCollapsed = !app.ui.closetCollapsed;
        window.Jogo.Audio.pop();
        app.render();
      });

      container.querySelector('#btn-go-creator').addEventListener('click', () => app.openCreator());

      container.querySelector('#btn-wardrobe-photo').addEventListener('click', () => {
        window.Jogo.Photo.open(`✨ Look de ${char.name}`, [char]);
      });

      const bffBtn = container.querySelector('#btn-bff-match');
      if (bffBtn) {
        bffBtn.addEventListener('click', () => {
          const others = state.characters.filter((c) => c.id !== char.id);
          if (!others.length) return;
          const nextFriend = others[Math.floor(Math.random() * others.length)];
          window.Jogo.State.copyOutfitToFriend(char, nextFriend.id);
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          app.toast(`👯 ${nextFriend.name} vestiu o mesmo look de ${char.name}!`);
          app.render();
        });
      }

      container.querySelector('#btn-mission').addEventListener('click', () => {
        const m = pickRandom(window.Jogo.Data.FASHION_MISSIONS);
        state.activeMissionId = m.id;
        window.Jogo.Audio.sparkle();
        app.toast(`Nova missão: ${m.title} 🏆`);
        app.render();
      });

      const checkBtn = container.querySelector('#btn-check-mission');
      if (checkBtn && activeMission) {
        checkBtn.addEventListener('click', () => {
          if (activeMission.check(char.outfit)) {
            state.missionsDone++;
            state.activeMissionId = null;
            window.Jogo.State.save();
            window.Jogo.Audio.sparkle();
            window.Jogo.Effects.confetti();
            app.toast(`PARABÉNS! ⭐⭐⭐ Missão concluída!`);
          } else {
            window.Jogo.Audio.toggle();
            app.toast(`Quase lá! Dica: ${activeMission.text}`);
          }
          app.render();
        });
      }

      const closeMissionBtn = container.querySelector('#btn-close-mission');
      if (closeMissionBtn) {
        closeMissionBtn.addEventListener('click', () => {
          state.activeMissionId = null;
          app.render();
        });
      }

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

      container.querySelectorAll('[data-pattern]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (meta.patternField) {
            char.outfit[meta.patternField] = btn.dataset.pattern;
            window.Jogo.State.save();
            window.Jogo.Audio.sparkle();
            app.render();
          }
        });
      });

      container.querySelector('#btn-surprise').addEventListener('click', () => {
        const useDress = Math.random() < 0.45;
        char.outfit.top = pickRandom(window.Jogo.Data.CLOTHES.tops).id;
        char.outfit.topColor = pickRandom(colors).id;
        char.outfit.topPattern = pickRandom(patterns).id;
        char.outfit.bottom = pickRandom(window.Jogo.Data.CLOTHES.bottoms).id;
        char.outfit.bottomColor = pickRandom(colors).id;
        char.outfit.dress = useDress
          ? pickRandom(window.Jogo.Data.CLOTHES.dresses.filter((d) => d.id !== 'none')).id
          : 'none';
        char.outfit.dressColor = pickRandom(colors).id;
        char.outfit.dressPattern = pickRandom(patterns).id;
        char.outfit.shoes = pickRandom(window.Jogo.Data.CLOTHES.shoes).id;
        char.outfit.shoesColor = pickRandom(colors).id;
        char.outfit.hat = pickRandom(window.Jogo.Data.CLOTHES.hats).id;
        char.outfit.hatColor = pickRandom(colors).id;
        char.outfit.accessory = pickRandom(window.Jogo.Data.CLOTHES.accessories).id;
        char.outfit.accessoryColor = pickRandom(colors).id;
        window.Jogo.State.save();
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.confetti();
        app.toast(`Look surpresa para ${char.name}! ✨`);
        app.render();
      });

      container.querySelector('#btn-save-look').addEventListener('click', () => {
        const label = window.Jogo.State.saveCurrentLook(char);
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.confetti();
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
