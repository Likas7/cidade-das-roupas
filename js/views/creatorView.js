/* Cidade das Roupas — Criador / Editor dos 5 Personagens Humanos */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  window.Jogo.Views.CreatorView = {
    render(container, app) {
      const char = window.Jogo.State.getSelectedChar();
      const D = window.Jogo.Data;

      const skinHtml = D.SKIN_TONES.map(
        (s) => `
          <button
            class="color-swatch ${char.skin === s.id ? 'active' : ''}"
            data-skin="${s.id}"
            title="${s.label}"
            style="background:${s.color};"
          ></button>`
      ).join('');

      const hairStyleHtml = D.HAIR_STYLES.map(
        (h) => `
          <button class="option-card ${char.hairStyle === h.id ? 'active' : ''}" data-hair-style="${h.id}">
            <span>${h.label}</span>
          </button>`
      ).join('');

      const hairColorHtml = D.HAIR_COLORS.map(
        (c) => `
          <button
            class="color-swatch ${char.hairColor === c.id ? 'active' : ''}"
            data-hair-color="${c.id}"
            title="${c.label}"
            style="background:${c.color};"
          ></button>`
      ).join('');

      const eyeColorHtml = D.EYE_COLORS.map(
        (c) => `
          <button
            class="color-swatch ${char.eyeColor === c.id ? 'active' : ''}"
            data-eye-color="${c.id}"
            title="${c.label}"
            style="background:${c.color};"
          ></button>`
      ).join('');

      const exprHtml = D.EXPRESSIONS.map(
        (ex) => `
          <button class="option-card ${char.expression === ex.id ? 'active' : ''}" data-expr="${ex.id}">
            <span class="opt-emoji">${ex.emoji}</span>
            <span>${ex.label}</span>
          </button>`
      ).join('');

      const collapsed = app.ui && app.ui.closetCollapsed;
      container.innerHTML = `
        <div class="studio-layout creator-bg ${collapsed ? 'panel-collapsed' : ''}">
          <div class="preview-stage">
            <div class="preview-header">
              <div class="preview-name-pill">${char.name}</div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-yellow btn-sm-toggle" id="btn-toggle-creator" title="Minimizar ou mostrar opções">
                  ${collapsed ? '🎨 Opções ▴' : '⤢ Ver grande'}
                </button>
                <button class="btn btn-primary" id="btn-creator-wardrobe">👗 Roupas</button>
              </div>
            </div>
            <div class="preview-podium" id="creator-podium">
              ${window.Jogo.Renderer.renderCharacterSVG(char)}
            </div>
            <div class="preview-actions">
              <button class="btn btn-yellow" id="btn-random-char">🎲 Misturar tudo!</button>
              <button class="btn btn-teal" id="btn-done-char">✅ Pronto!</button>
            </div>
          </div>

          <div class="closet-panel">
            <div class="closet-scroll">
              <div>
                <h3 class="section-title">Nome do personagem ✏️</h3>
                <input
                  type="text"
                  class="name-input"
                  id="char-name-input"
                  maxlength="16"
                  value="${char.name}"
                  placeholder="Digite o nome..."
                />
              </div>

              <div>
                <h3 class="section-title">Tom de pele</h3>
                <div class="colors-row">${skinHtml}</div>
              </div>

              <div>
                <h3 class="section-title">Cabelo 💇</h3>
                <div class="items-grid">${hairStyleHtml}</div>
              </div>

              <div>
                <h3 class="section-title">Cor do cabelo</h3>
                <div class="colors-row">${hairColorHtml}</div>
              </div>

              <div>
                <h3 class="section-title">Cor dos olhos 👀</h3>
                <div class="colors-row">${eyeColorHtml}</div>
              </div>

              <div>
                <h3 class="section-title">Expressão</h3>
                <div class="items-grid">${exprHtml}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      const toggleCreatorBtn = container.querySelector('#btn-toggle-creator');
      if (toggleCreatorBtn) {
        toggleCreatorBtn.addEventListener('click', () => {
          if (!app.ui) return;
          app.ui.closetCollapsed = !app.ui.closetCollapsed;
          window.Jogo.Audio.pop();
          app.render();
        });
      }

      const nameInput = container.querySelector('#char-name-input');
      nameInput.addEventListener('input', () => {
        const val = nameInput.value.trim();
        char.name = val || 'Amigo';
        window.Jogo.State.save();
        const pill = container.querySelector('.preview-name-pill');
        if (pill) pill.textContent = char.name;
        app.renderDock();
      });

      container.querySelectorAll('[data-skin]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.skin = btn.dataset.skin;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelectorAll('[data-hair-style]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.hairStyle = btn.dataset.hairStyle;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelectorAll('[data-hair-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.hairColor = btn.dataset.hairColor;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelectorAll('[data-eye-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.eyeColor = btn.dataset.eyeColor;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelectorAll('[data-expr]').forEach((btn) => {
        btn.addEventListener('click', () => {
          char.expression = btn.dataset.expr;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      container.querySelector('#btn-random-char').addEventListener('click', () => {
        char.skin = pickRandom(D.SKIN_TONES).id;
        char.hairStyle = pickRandom(D.HAIR_STYLES).id;
        char.hairColor = pickRandom(D.HAIR_COLORS).id;
        char.eyeColor = pickRandom(D.EYE_COLORS).id;
        char.expression = pickRandom(D.EXPRESSIONS).id;
        window.Jogo.State.save();
        window.Jogo.Audio.sparkle();
        app.toast(`${char.name} ficou com visual novo! ✨`);
        app.render();
      });

      container.querySelector('#btn-creator-wardrobe').addEventListener('click', () => {
        app.openWardrobe('tops');
      });

      container.querySelector('#btn-done-char').addEventListener('click', () => {
        window.Jogo.Audio.door();
        app.goToMap();
      });
    },
  };
})();
