/* Cidade das Roupas — Cenas Interativas da Cidade
 * Leve os 5 personagens para qualquer lugar, arraste pela tela e dê itens na mão!
 */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  function skyGradient(timeOfDay) {
    if (timeOfDay === 'noite') return ['#1C2559', '#394687'];
    if (timeOfDay === 'tarde') return ['#FF9A62', '#FFD6A5'];
    return ['#7AD7FF', '#DDF7FF'];
  }

  function renderBackground(place, timeOfDay) {
    const [sky1, sky2] = skyGradient(timeOfDay);
    const baseWindow = `
      <defs>
        <linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${sky1}"/>
          <stop offset="100%" stop-color="${sky2}"/>
        </linearGradient>
      </defs>`;

    switch (place.theme) {
      case 'casa1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFE0EE"/>
          <rect y="460" width="1200" height="240" fill="#F4C7D8"/>
          <rect x="440" y="90" width="320" height="200" rx="22" fill="url(#winSky)" stroke="#FFFFFF" stroke-width="14"/>
          <line x1="600" y1="90" x2="600" y2="290" stroke="#FFFFFF" stroke-width="10"/>
          <rect x="130" y="340" width="290" height="145" rx="34" fill="#FF7EB6" stroke="#E0528E" stroke-width="8"/>
          <rect x="120" y="395" width="310" height="90" rx="26" fill="#FF9FC7" stroke="#E0528E" stroke-width="6"/>
          <ellipse cx="600" cy="575" rx="320" ry="70" fill="#FFFFFF" opacity="0.65"/>
          <circle cx="960" cy="170" r="46" fill="#FFF3B0" stroke="#FFD166" stroke-width="8"/>
          <text x="960" y="185" text-anchor="middle" font-size="44">🌸</text>
          <text x="930" y="455" font-size="92">🪴</text>`;

      case 'casa2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#DDF1FF"/>
          <rect y="460" width="1200" height="240" fill="#B6DCFF"/>
          <rect x="450" y="90" width="300" height="190" rx="22" fill="url(#winSky)" stroke="#FFFFFF" stroke-width="14"/>
          <rect x="110" y="330" width="310" height="155" rx="24" fill="#5CB8FF" stroke="#2E86DE" stroke-width="8"/>
          <rect x="125" y="318" width="90" height="44" rx="14" fill="#FFFFFF"/>
          <ellipse cx="610" cy="570" rx="290" ry="62" fill="#FFD166" opacity="0.7"/>
          <text x="610" y="590" text-anchor="middle" font-size="56">⭐</text>
          <rect x="860" y="180" width="190" height="260" rx="16" fill="#FFFFFF" stroke="#68AFFF" stroke-width="8"/>
          <text x="955" y="260" text-anchor="middle" font-size="48">📚</text>
          <text x="955" y="365" text-anchor="middle" font-size="48">🎮</text>`;

      case 'casa3':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF6CC"/>
          <rect y="460" width="1200" height="240" fill="#FDE08D"/>
          <rect x="430" y="85" width="340" height="195" rx="22" fill="url(#winSky)" stroke="#FFFFFF" stroke-width="14"/>
          <rect x="120" y="290" width="230" height="190" rx="20" fill="#FFFFFF" stroke="#F4A261" stroke-width="8"/>
          <text x="235" y="395" text-anchor="middle" font-size="68">🧁</text>
          <rect x="820" y="320" width="250" height="150" rx="20" fill="#FFB703" stroke="#E09100" stroke-width="8"/>
          <text x="945" y="375" text-anchor="middle" font-size="56">🍽️</text>
          <text x="600" y="590" text-anchor="middle" font-size="50">🌻 🌻 🌻</text>`;

      case 'brinquedos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF0D9"/>
          <rect y="465" width="1200" height="235" fill="#FFD495"/>
          <rect x="90" y="110" width="1020" height="22" rx="10" fill="#FF9F1C"/>
          <rect x="90" y="235" width="1020" height="22" rx="10" fill="#2EC4B6"/>
          <rect x="90" y="360" width="1020" height="22" rx="10" fill="#FF5E9C"/>
          <text x="190" y="106" font-size="68">🧸</text>
          <text x="410" y="106" font-size="68">🚂</text>
          <text x="630" y="106" font-size="68">🪁</text>
          <text x="850" y="106" font-size="68">🎁</text>
          <text x="220" y="230" font-size="68">⚽</text>
          <text x="480" y="230" font-size="68">🪆</text>
          <text x="740" y="230" font-size="68">🧩</text>
          <text x="960" y="230" font-size="68">🎈</text>
          <text x="200" y="355" font-size="68">🦄</text>
          <text x="580" y="355" font-size="68">🚗</text>
          <text x="900" y="355" font-size="68">🤖</text>`;

      case 'restaurante':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF1E6"/>
          <rect y="465" width="1200" height="235" fill="#C1121F"/>
          <path d="M0,0 L160,0 L90,465 L0,465 Z" fill="#9B2226"/>
          <path d="M1200,0 L1040,0 L1110,465 L1200,465 Z" fill="#9B2226"/>
          <!-- Lustre brilhante -->
          <line x1="600" y1="0" x2="600" y2="75" stroke="#D4AF37" stroke-width="8"/>
          <ellipse cx="600" cy="95" rx="95" ry="26" fill="#FFD166" stroke="#D4AF37" stroke-width="6"/>
          <text x="600" y="108" text-anchor="middle" font-size="38">✨ ✨ ✨</text>
          <!-- Mesas chiques -->
          <rect x="200" y="350" width="210" height="125" rx="18" fill="#FFFFFF" stroke="#D4AF37" stroke-width="6"/>
          <text x="305" y="346" text-anchor="middle" font-size="54">🍝</text>
          <rect x="790" y="350" width="210" height="125" rx="18" fill="#FFFFFF" stroke="#D4AF37" stroke-width="6"/>
          <text x="895" y="346" text-anchor="middle" font-size="54">🍰</text>
          <rect x="490" y="320" width="220" height="150" rx="18" fill="#FFFFFF" stroke="#D4AF37" stroke-width="6"/>
          <text x="600" y="315" text-anchor="middle" font-size="58">🕯️ 🥂</text>`;

      case 'medico1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E6FAF7"/>
          <rect y="465" width="1200" height="235" fill="#B8F0E8"/>
          <circle cx="600" cy="140" r="64" fill="#FFFFFF" stroke="#2EC4B6" stroke-width="10"/>
          <text x="600" y="164" text-anchor="middle" font-size="72" fill="#E63946">✚</text>
          <rect x="140" y="355" width="320" height="110" rx="22" fill="#FFFFFF" stroke="#2EC4B6" stroke-width="8"/>
          <rect x="155" y="330" width="75" height="36" rx="12" fill="#A8DADC"/>
          <rect x="820" y="210" width="220" height="255" rx="18" fill="#FFFFFF" stroke="#2EC4B6" stroke-width="8"/>
          <text x="930" y="305" text-anchor="middle" font-size="60">🩺</text>
          <text x="930" y="400" text-anchor="middle" font-size="56">🩹</text>`;

      case 'medico2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E8F6FF"/>
          <rect y="465" width="1200" height="235" fill="#C4E6FF"/>
          <rect x="440" y="75" width="320" height="120" rx="28" fill="#FFFFFF" stroke="#48BFE3" stroke-width="8"/>
          <text x="600" y="152" text-anchor="middle" font-size="56">⭐ 🏥 ⭐</text>
          <rect x="740" y="355" width="320" height="110" rx="22" fill="#FFFFFF" stroke="#48BFE3" stroke-width="8"/>
          <rect x="970" y="330" width="75" height="36" rx="12" fill="#90E0EF"/>
          <rect x="140" y="220" width="220" height="245" rx="18" fill="#FFFFFF" stroke="#48BFE3" stroke-width="8"/>
          <text x="250" y="315" text-anchor="middle" font-size="60">💊</text>
          <text x="250" y="405" text-anchor="middle" font-size="56">🌡️</text>`;

      case 'sapatos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFE8F2"/>
          <rect y="465" width="1200" height="235" fill="#FFC9E0"/>
          <rect x="100" y="130" width="1000" height="22" rx="10" fill="#FF70A6"/>
          <rect x="100" y="275" width="1000" height="22" rx="10" fill="#B388EB"/>
          <text x="200" y="124" font-size="70">👟</text>
          <text x="440" y="124" font-size="70">👠</text>
          <text x="680" y="124" font-size="70">🥾</text>
          <text x="920" y="124" font-size="70">🩰</text>
          <text x="240" y="268" font-size="70">👡</text>
          <text x="580" y="268" font-size="70">🥿</text>
          <text x="890" y="268" font-size="70">👢</text>
          <rect x="460" y="385" width="280" height="80" rx="22" fill="#FFFFFF" stroke="#FF70A6" stroke-width="8"/>
          <text x="600" y="438" text-anchor="middle" font-size="30" font-weight="800" fill="#D63384">PROVAR SAPATOS</text>`;

      default:
        return `<rect width="1200" height="700" fill="#E8F5FF"/>`;
    }
  }

  window.Jogo.Views.SceneView = {
    render(container, app, place) {
      const state = window.Jogo.State.data;
      const placements = window.Jogo.State.getPlacements(place.id);
      const selectedChar = window.Jogo.State.getSelectedChar();

      const charsHtml = placements
        .map((p) => {
          const ch = window.Jogo.State.getCharById(p.charId);
          if (!ch) return '';
          const isSel = ch.id === selectedChar.id;
          return `
            <div
              class="scene-char ${isSel ? 'selected-char' : ''}"
              data-char-id="${ch.id}"
              style="left:${p.x}%; top:${p.y}%;"
              title="Arraste ${ch.name} para qualquer lugar!"
            >
              ${window.Jogo.Renderer.renderCharacterSVG(ch)}
              <div class="char-name-tag">${ch.name}</div>
            </div>`;
        })
        .join('');

      const handItems = (place.quickItems || []).map((id) =>
        window.Jogo.Data.HAND_ITEMS.find((i) => i.id === id)
      ).filter(Boolean);

      const quickItemsHtml = handItems
        .map(
          (item) => `
          <button
            class="item-chip ${selectedChar.outfit.handItem === item.id ? 'active' : ''}"
            data-hand-item="${item.id}"
          >
            ${item.emoji} ${item.label}
          </button>`
        )
        .join('');

      const extraShopBtn = place.wardrobeShortcut
        ? `<button class="btn btn-primary" id="btn-shoe-shop">👟 Escolher Sapatos!</button>`
        : `<button class="btn btn-primary" id="btn-quick-wardrobe">👗 Vestir ${selectedChar.name}</button>`;

      container.innerHTML = `
        <div class="scene-stage">
          <svg class="scene-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
            ${renderBackground(place, state.timeOfDay)}
          </svg>

          <div class="scene-toolbar">
            <div class="scene-badge">
              <span>${place.emoji}</span>
              <span>${place.name}</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${extraShopBtn}
              <button class="btn btn-purple" id="btn-quick-creator">🎨 Editar ${selectedChar.name}</button>
            </div>
          </div>

          <div class="scene-characters-layer" id="scene-chars-layer">
            ${charsHtml}
          </div>

          ${
            placements.length === 0
              ? `<div class="empty-scene-hint">Clique em um amigo lá embaixo para trazer para <strong>${place.name}</strong>! 👇</div>`
              : ''
          }

          <div class="scene-items-bar ${app.ui && !app.ui.itemsOpen ? 'collapsed' : ''}">
            <button class="item-chip items-toggle-chip" id="btn-items-toggle">
              ${app.ui && !app.ui.itemsOpen ? '🎁 Itens ▴' : '🎁 Itens ▾'}
            </button>
            <div class="scene-items-list">
              <span class="scene-items-label">Dar para ${selectedChar.name}:</span>
              ${quickItemsHtml}
              <button class="item-chip ${selectedChar.outfit.handItem === 'none' ? 'active' : ''}" data-hand-item="none">
                ✋ Guardar
              </button>
            </div>
          </div>
        </div>
      `;

      const itemsToggleBtn = container.querySelector('#btn-items-toggle');
      if (itemsToggleBtn) {
        itemsToggleBtn.addEventListener('click', () => {
          if (!app.ui) return;
          app.ui.itemsOpen = !app.ui.itemsOpen;
          window.Jogo.Audio.pop();
          app.render();
        });
      }

      const wardrobeBtn = container.querySelector('#btn-quick-wardrobe');
      if (wardrobeBtn) {
        wardrobeBtn.addEventListener('click', () => app.openWardrobe('tops'));
      }
      const shoeShopBtn = container.querySelector('#btn-shoe-shop');
      if (shoeShopBtn) {
        shoeShopBtn.addEventListener('click', () => app.openWardrobe('shoes'));
      }
      container.querySelector('#btn-quick-creator').addEventListener('click', () => {
        app.openCreator();
      });

      container.querySelectorAll('[data-hand-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemId = btn.dataset.handItem;
          selectedChar.outfit.handItem = itemId;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.toast(
            itemId === 'none'
              ? `${selectedChar.name} guardou o item!`
              : `${selectedChar.name} pegou ${btn.textContent.trim()}!`
          );
          app.render();
        });
      });

      // Arrastar e soltar personagens com mouse ou toque
      const layer = container.querySelector('#scene-chars-layer');
      layer.querySelectorAll('.scene-char').forEach((el) => {
        const charId = el.dataset.charId;
        let dragging = false;
        let moved = false;

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragging = true;
          moved = false;
          el.classList.add('dragging');
          el.setPointerCapture(e.pointerId);
          window.Jogo.State.data.selectedCharId = charId;
        });

        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          moved = true;
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          const clampedX = Math.max(8, Math.min(92, x));
          const clampedY = Math.max(40, Math.min(90, y));
          el.style.left = clampedX + '%';
          el.style.top = clampedY + '%';
        });

        el.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          el.classList.remove('dragging');
          try {
            el.releasePointerCapture(e.pointerId);
          } catch (err) {}
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          if (moved) {
            window.Jogo.State.moveCharInPlace(charId, place.id, x, y);
            window.Jogo.Audio.pop();
          } else {
            window.Jogo.Audio.pop();
            app.render();
          }
        });
      });
    },
  };
})();
