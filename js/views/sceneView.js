/* Cidade das Roupas — 16 Cenários Vivos e Interativos!
 * Comida comestível, móveis que funcionam, pintar casas, brinquedos interativos,
 * consulta médica de verdade, balões de fala, reações, foto, levar todos e andar virando!
 */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const HOUSE_PALETTES = [
    { wall: '#FFE0EE', floor: '#F4C7D8', label: 'Rosa' },
    { wall: '#DDF1FF', floor: '#B6DCFF', label: 'Azul' },
    { wall: '#FFF6CC', floor: '#FDE08D', label: 'Amarelo' },
    { wall: '#E9D8FD', floor: '#D6BCFA', label: 'Lilás' },
    { wall: '#D8F8E8', floor: '#A7F3D0', label: 'Menta' },
    { wall: '#FFE5D0', floor: '#FBC7A4', label: 'Pêssego' },
  ];

  const PIANO_NOTES = [
    { label: 'Dó', freq: 523.25, color: '#FF5E9C' },
    { label: 'Ré', freq: 587.33, color: '#FF9F1C' },
    { label: 'Mi', freq: 659.25, color: '#FFD166' },
    { label: 'Fá', freq: 698.46, color: '#2ECC71' },
    { label: 'Sol', freq: 783.99, color: '#3B8EDB' },
  ];

  function skyGradient(timeOfDay) {
    if (timeOfDay === 'noite') return ['#1C2559', '#394687'];
    if (timeOfDay === 'tarde') return ['#FF9A62', '#FFD6A5'];
    return ['#7AD7FF', '#DDF7FF'];
  }

  function renderBackground(place, timeOfDay) {
    const [sky1, sky2] = skyGradient(timeOfDay);
    const customColors = window.Jogo.State.data.houseColors[place.id];
    const wall = (customColors && customColors.wall) || place.defaultWall || '#FFE0EE';
    const floor = (customColors && customColors.floor) || place.defaultFloor || '#F4C7D8';

    const baseWindow = `
      <defs>
        <linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${sky1}"/>
          <stop offset="100%" stop-color="${sky2}"/>
        </linearGradient>
      </defs>`;
    const baseboard = `<rect y="454" width="1200" height="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="3.5"/>`;

    switch (place.theme) {
      case 'casa1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="440" y="90" width="320" height="200" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <rect x="448" y="98" width="304" height="184" rx="14" fill="none" stroke="#FFF8EE" stroke-width="8"/>
          <line x1="600" y1="94" x2="600" y2="286" stroke="#2B2438" stroke-width="5"/>
          <rect x="130" y="340" width="290" height="135" rx="30" fill="#F25C78" stroke="#2B2438" stroke-width="6"/>
          <rect x="120" y="395" width="310" height="82" rx="22" fill="#FF8CA3" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="600" cy="580" rx="320" ry="68" fill="#FFF8EE" stroke="#2B2438" stroke-width="4" opacity="0.9"/>
          <rect x="900" y="130" width="120" height="110" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <circle cx="960" cy="185" r="24" fill="#F7B731" stroke="#2B2438" stroke-width="4"/>
          <rect x="926" y="388" width="68" height="72" rx="12" fill="#E76F51" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="960" cy="360" rx="46" ry="38" fill="#3DB884" stroke="#2B2438" stroke-width="5"/>`;

      case 'casa2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="450" y="90" width="300" height="190" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <line x1="600" y1="90" x2="600" y2="280" stroke="#2B2438" stroke-width="5"/>
          <rect x="110" y="330" width="310" height="145" rx="20" fill="#4DA6FF" stroke="#2B2438" stroke-width="6"/>
          <rect x="125" y="316" width="92" height="44" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="610" cy="575" rx="290" ry="62" fill="#F7B731" stroke="#2B2438" stroke-width="4" opacity="0.88"/>
          <rect x="860" y="185" width="190" height="270" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <line x1="860" y1="275" x2="1050" y2="275" stroke="#2B2438" stroke-width="5"/>
          <line x1="860" y1="365" x2="1050" y2="365" stroke="#2B2438" stroke-width="5"/>
          <rect x="885" y="220" width="24" height="52" rx="4" fill="#F25C78" stroke="#2B2438" stroke-width="3.5"/>
          <rect x="915" y="232" width="24" height="40" rx="4" fill="#3DB884" stroke="#2B2438" stroke-width="3.5"/>
          <rect x="945" y="216" width="24" height="56" rx="4" fill="#7D5FFF" stroke="#2B2438" stroke-width="3.5"/>`;

      case 'casa3':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="430" y="85" width="340" height="195" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <rect x="120" y="290" width="230" height="170" rx="16" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="150" y="340" width="170" height="90" rx="10" fill="#FFE08A" stroke="#2B2438" stroke-width="4"/>
          <rect x="820" y="325" width="250" height="140" rx="18" fill="#F7B731" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="600" cy="580" rx="300" ry="62" fill="#FFF8EE" stroke="#2B2438" stroke-width="4" opacity="0.85"/>`;

      case 'brinquedos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF0D9"/>
          <rect y="465" width="1200" height="235" fill="#FFD495"/>
          <rect x="90" y="110" width="1020" height="22" rx="10" fill="#FF9F1C"/>
          <rect x="90" y="235" width="1020" height="22" rx="10" fill="#2EC4B6"/>
          <rect x="90" y="360" width="1020" height="22" rx="10" fill="#FF5E9C"/>
          <text x="190" y="106" font-size="68">🧸</text><text x="410" y="106" font-size="68">🚂</text>
          <text x="630" y="106" font-size="68">🪁</text><text x="850" y="106" font-size="68">🎁</text>
          <text x="220" y="230" font-size="68">⚽</text><text x="480" y="230" font-size="68">🪆</text>
          <text x="740" y="230" font-size="68">🧩</text><text x="960" y="230" font-size="68">🎈</text>
          <text x="200" y="355" font-size="68">🦄</text><text x="580" y="355" font-size="68">🚗</text>
          <text x="900" y="355" font-size="68">🤖</text>`;

      case 'restaurante':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF3E4"/>
          <rect y="465" width="1200" height="235" fill="#B82936"/>
          ${baseboard}
          <path d="M0,0 L165,0 L95,465 L0,465 Z" fill="#8C1D28" stroke="#2B2438" stroke-width="5"/>
          <path d="M1200,0 L1035,0 L1105,465 L1200,465 Z" fill="#8C1D28" stroke="#2B2438" stroke-width="5"/>
          <line x1="600" y1="0" x2="600" y2="75" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="600" cy="95" rx="100" ry="26" fill="#F7B731" stroke="#2B2438" stroke-width="5"/>
          <circle cx="535" cy="95" r="10" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <circle cx="600" cy="95" r="12" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <circle cx="665" cy="95" r="10" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <rect x="200" y="350" width="210" height="125" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <rect x="790" y="350" width="210" height="125" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <rect x="490" y="320" width="220" height="150" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="600" cy="312" rx="44" ry="12" fill="#F7B731" stroke="#2B2438" stroke-width="4"/>`;

      case 'medico1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E6FAF7"/>
          <rect y="465" width="1200" height="235" fill="#B8EDE5"/>
          ${baseboard}
          <circle cx="600" cy="140" r="64" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="586" y="102" width="28" height="76" rx="6" fill="#E63946"/>
          <rect x="562" y="126" width="76" height="28" rx="6" fill="#E63946"/>
          <rect x="140" y="355" width="320" height="110" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="155" y="330" width="78" height="36" rx="12" fill="#A8DADC" stroke="#2B2438" stroke-width="4"/>
          <rect x="820" y="210" width="220" height="255" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <path d="M850,290 L895,290 L912,250 L934,325 L954,290 L1010,290" fill="none" stroke="#E63946" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

      case 'medico2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E8F6FF"/>
          <rect y="465" width="1200" height="235" fill="#C2E4FF"/>
          ${baseboard}
          <rect x="440" y="75" width="320" height="110" rx="24" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <text x="600" y="148" text-anchor="middle" font-size="48" font-weight="800" fill="#2B2438">★ CLÍNICA ★</text>
          <rect x="740" y="355" width="320" height="110" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="970" y="330" width="75" height="36" rx="12" fill="#90E0EF" stroke="#2B2438" stroke-width="4"/>
          <rect x="140" y="220" width="220" height="245" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <circle cx="250" cy="340" r="44" fill="#4DA6FF" stroke="#2B2438" stroke-width="5"/>`;

      case 'sapatos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFE8F2"/>
          <rect y="465" width="1200" height="235" fill="#FFC9E0"/>
          <rect x="100" y="130" width="1000" height="22" rx="10" fill="#FF70A6"/>
          <rect x="100" y="275" width="1000" height="22" rx="10" fill="#B388EB"/>
          <text x="200" y="124" font-size="70">👟</text><text x="440" y="124" font-size="70">👠</text>
          <text x="680" y="124" font-size="70">🥾</text><text x="920" y="124" font-size="70">🩰</text>
          <text x="240" y="268" font-size="70">👡</text><text x="580" y="268" font-size="70">🥿</text>
          <text x="890" y="268" font-size="70">👢</text>
          <rect x="460" y="385" width="280" height="80" rx="22" fill="#FFFFFF" stroke="#FF70A6" stroke-width="8"/>
          <text x="600" y="438" text-anchor="middle" font-size="30" font-weight="800" fill="#D63384">PROVAR SAPATOS</text>`;

      case 'parque':
        return `${baseWindow}
          <rect width="1200" height="440" fill="url(#winSky)"/>
          <rect y="420" width="1200" height="280" fill="#74D680"/>
          <circle cx="960" cy="120" r="55" fill="#FFD166"/>
          <!-- Balanço -->
          <path d="M180,450 L250,180 L430,180 L500,450" fill="none" stroke="#E76F51" stroke-width="14" stroke-linecap="round"/>
          <line x1="295" y1="180" x2="295" y2="395" stroke="#8D5524" stroke-width="5"/>
          <line x1="375" y1="180" x2="375" y2="395" stroke="#8D5524" stroke-width="5"/>
          <rect x="280" y="392" width="110" height="16" rx="8" fill="#FFD166" stroke="#D99F26" stroke-width="4"/>
          <text x="820" y="430" font-size="140">🌳</text>
          <text x="640" y="540" font-size="48">🌷 🌼 🌸 🌼</text>`;

      case 'sorveteria':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF0F8"/>
          <rect y="465" width="1200" height="235" fill="#FFD6EC"/>
          <path d="M0,0 L1200,0 L1200,90 Q1140,120 1080,90 Q1020,120 960,90 Q900,120 840,90 Q780,120 720,90 Q660,120 600,90 Q540,120 480,90 Q420,120 360,90 Q300,120 240,90 Q180,120 120,90 Q60,120 0,90 Z" fill="#FF70A6"/>
          <rect x="130" y="310" width="460" height="160" rx="22" fill="#FFFFFF" stroke="#FF70A6" stroke-width="8"/>
          <text x="210" y="395" font-size="68">🍦</text><text x="330" y="395" font-size="68">🍨</text><text x="450" y="395" font-size="68">🍧</text>
          <rect x="760" y="355" width="240" height="115" rx="22" fill="#9BF6FF" stroke="#48BFE3" stroke-width="8"/>
          <text x="880" y="350" text-anchor="middle" font-size="54">🧁</text>`;

      case 'praia':
        return `${baseWindow}
          <rect width="1200" height="330" fill="url(#winSky)"/>
          <rect y="310" width="1200" height="145" fill="#00B4D8"/>
          <rect y="440" width="1200" height="260" fill="#FFE599"/>
          <circle cx="200" cy="115" r="56" fill="#FFD166"/>
          <text x="860" y="455" font-size="140">⛱️</text>
          <text x="190" y="575" font-size="56">🐚 ⭐ 🦀</text>
          <text x="540" y="385" font-size="64">⛵</text>`;

      case 'escola':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF8E1"/>
          <rect y="465" width="1200" height="235" fill="#FDE6A8"/>
          <rect x="260" y="95" width="680" height="235" rx="18" fill="#2D6A4F" stroke="#B07D62" stroke-width="14"/>
          <text x="600" y="190" text-anchor="middle" font-size="48" fill="#FFFFFF" font-weight="800">A B C  •  1 2 3</text>
          <text x="600" y="265" text-anchor="middle" font-size="44" fill="#FFE66D">⭐ Escola Feliz ⭐</text>
          <rect x="280" y="375" width="220" height="95" rx="14" fill="#E0A96D" stroke="#A66A3A" stroke-width="6"/>
          <text x="390" y="370" text-anchor="middle" font-size="46">📚</text>`;

      case 'petshop':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF3E0"/>
          <rect y="465" width="1200" height="235" fill="#FFE0B2"/>
          <rect x="140" y="135" width="920" height="190" rx="26" fill="#FFFFFF" stroke="#F4A261" stroke-width="10"/>
          <text x="270" y="255" font-size="82">🐶</text>
          <text x="450" y="255" font-size="82">🐱</text>
          <text x="630" y="255" font-size="82">🐰</text>
          <text x="810" y="255" font-size="82">🐦</text>
          <text x="955" y="255" font-size="82">🦄</text>
          <text x="600" y="105" text-anchor="middle" font-size="44" font-weight="900" fill="#E76F51">🐾 PET SHOP DOS AMIGOS 🐾</text>`;

      case 'cinema':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#241E4E"/>
          <rect y="465" width="1200" height="235" fill="#3D2C6D"/>
          <rect x="180" y="70" width="840" height="285" rx="18" fill="#FFFDF7" stroke="#FFD166" stroke-width="12"/>
          <text x="600" y="220" text-anchor="middle" font-size="78">🦄 ✨ 🏰 ✨ 🌈</text>
          <text x="600" y="295" text-anchor="middle" font-size="34" font-weight="800" fill="#5E60CE">SESSÃO PIPOCA!</text>
          <rect x="260" y="395" width="140" height="90" rx="22" fill="#E63946"/>
          <rect x="530" y="395" width="140" height="90" rx="22" fill="#E63946"/>
          <rect x="800" y="395" width="140" height="90" rx="22" fill="#E63946"/>`;

      case 'salao':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#F8EDFF"/>
          <rect y="465" width="1200" height="235" fill="#E7C6FF"/>
          <ellipse cx="600" cy="220" rx="140" ry="125" fill="#E0F7FF" stroke="#FFD166" stroke-width="14"/>
          <text x="600" y="238" text-anchor="middle" font-size="70">✨ 💇 ✨</text>
          <text x="230" y="340" font-size="72">💄</text>
          <text x="930" y="340" font-size="72">🎀</text>
          <rect x="510" y="365" width="180" height="105" rx="26" fill="#FF70A6" stroke="#D63384" stroke-width="8"/>`;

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
          const speech = window.Jogo.State.getSpeech(ch.id);
          const poseClass = p.pose ? `pose-${p.pose}` : '';
          const facing = p.facing === -1 ? -1 : 1;
          return `
            <div
              class="scene-char ${isSel ? 'selected-char' : ''} ${poseClass}"
              data-char-id="${ch.id}"
              style="left:${p.x}%; top:${p.y}%;"
              title="Arraste ${ch.name} para qualquer lugar!"
            >
              ${speech ? `<div class="speech-bubble pop-in">${speech}</div>` : ''}
              ${p.pose === 'sleep' ? `<div class="sleep-zzz">Zzz 💤</div>` : ''}
              <div class="char-body-wrap" style="transform:scaleX(${facing});">
                ${window.Jogo.Renderer.renderCharacterSVG(ch)}
              </div>
              <div class="char-name-tag">${ch.name}</div>
            </div>`;
        })
        .join('');

      const handItems = (place.quickItems || [])
        .map((id) => window.Jogo.Data.HAND_ITEMS.find((i) => i.id === id))
        .filter(Boolean);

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

      const holdingItem = window.Jogo.Data.HAND_ITEMS.find(
        (i) => i.id === selectedChar.outfit.handItem
      );
      const eatBtn =
        holdingItem && holdingItem.edible
          ? `<button class="item-chip eat-chip" id="btn-eat-food">😋 Comer ${holdingItem.emoji}!</button>`
          : '';

      // Controles especiais de cada lugar!
      let specialControls = '';
      if (place.furniture) {
        specialControls += `<button class="item-chip" id="btn-furniture">${place.furniture.label}</button>`;
      }
      if (place.paintable) {
        specialControls += `<button class="item-chip" id="btn-paint-house">🎨 Pintar Casa</button>`;
        specialControls += `<button class="item-chip" id="btn-decor-house">🛋️ Decorar</button>`;
      }
      if (place.paintable || place.id === 'escola') {
        specialControls += `<button class="item-chip" id="btn-open-draw">🖍️ Desenhar</button>`;
      }
      if (place.clinic) {
        specialControls += `
          <button class="item-chip" id="btn-doc-heart">🩺 Coração</button>
          <button class="item-chip" id="btn-doc-temp">🌡️ Febre</button>
          <button class="item-chip" id="btn-doc-bandaid">🩹 Curativo</button>`;
      }
      if (place.toyShop) {
        specialControls += `
          <button class="item-chip" id="btn-toy-ball">⚽ Quicar</button>
          <button class="item-chip" id="btn-toy-gift">🎁 Presente</button>
          <button class="item-chip" id="btn-toy-piano">🎹 Pianinho</button>`;
      }
      if (place.petShop) {
        specialControls += window.Jogo.Data.PETS.map(
          (pet) => `<button class="item-chip ${selectedChar.pet === pet.id ? 'active' : ''}" data-pick-pet="${pet.id}">${pet.emoji} ${pet.label}</button>`
        ).join('');
      }

      const primaryBtn = place.wardrobeShortcut
        ? `<button class="btn btn-primary" id="btn-shoe-shop">👟 Sapatos</button>`
        : place.salon
        ? `<button class="btn btn-primary" id="btn-salon-hair">💇 Mudar Cabelo</button>`
        : `<button class="btn btn-primary" id="btn-quick-wardrobe">👗 Vestir</button>`;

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
            <div class="scene-toolbar-actions">
              <button class="btn btn-teal" id="btn-bring-all" title="Trazer todos os amigos aqui">👨‍👩‍👧‍👦 Todos</button>
              <button class="btn btn-yellow" id="btn-photo" title="Tirar foto">📸 Foto</button>
              ${primaryBtn}
            </div>
          </div>

          <div class="scene-characters-layer" id="scene-chars-layer">
            ${window.Jogo.State.getRoomDecor(place.id)
              .map(
                (dec) =>
                  `<div class="room-decor-item" data-decor-id="${dec.id}" style="left:${dec.x}%;top:${dec.y}%;" title="Arraste para decorar!">${dec.emoji}</div>`
              )
              .join('')}
            ${charsHtml}
          </div>

          ${
            placements.length === 0
              ? `<div class="empty-scene-hint">Toque em <strong>👨‍👩‍👧‍👦 Todos</strong> ou abra <strong>👥 Amigos</strong> embaixo para trazer para <strong>${place.name}</strong>!</div>`
              : ''
          }

          <div class="scene-subpanel" id="scene-subpanel" style="display:none;"></div>

          <div class="scene-items-bar ${app.ui && !app.ui.itemsOpen ? 'collapsed' : ''}">
            <button class="item-chip items-toggle-chip" id="btn-items-toggle">
              ${app.ui && !app.ui.itemsOpen ? '🎁 Brincar ▴' : '🎁 Brincar ▾'}
            </button>
            <div class="scene-items-list">
              ${eatBtn}
              ${specialControls}
              <button class="item-chip" id="btn-react-tickle">🤭 Cócegas</button>
              <button class="item-chip" id="btn-react-jump">🦘 Pular</button>
              <button class="item-chip" id="btn-react-kiss">😘 Beijinho</button>
              <button class="item-chip" id="btn-speech-open">💬 Falar</button>
              ${quickItemsHtml}
              <button class="item-chip ${selectedChar.outfit.handItem === 'none' ? 'active' : ''}" data-hand-item="none">✋</button>
            </div>
          </div>
        </div>
      `;

      const subpanel = container.querySelector('#scene-subpanel');
      function openSubpanel(html) {
        subpanel.innerHTML = html;
        subpanel.style.display = 'flex';
      }

      // Botões principais
      container.querySelector('#btn-bring-all').addEventListener('click', () => {
        window.Jogo.State.bringAllToPlace(place.id);
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.confetti();
        app.toast(`Todos os amigos chegaram em ${place.name}! 🎉`);
        app.render();
      });

      container.querySelector('#btn-photo').addEventListener('click', () => {
        const charsHere = placements
          .map((p) => window.Jogo.State.getCharById(p.charId))
          .filter(Boolean);
        window.Jogo.Photo.open(
          `${place.emoji} ${place.name}`,
          charsHere.length ? charsHere : [selectedChar]
        );
      });

      const wardrobeBtn = container.querySelector('#btn-quick-wardrobe');
      if (wardrobeBtn) wardrobeBtn.addEventListener('click', () => app.openWardrobe('tops'));
      const shoeBtn = container.querySelector('#btn-shoe-shop');
      if (shoeBtn) shoeBtn.addEventListener('click', () => app.openWardrobe('shoes'));
      const salonBtn = container.querySelector('#btn-salon-hair');
      if (salonBtn) salonBtn.addEventListener('click', () => app.openCreator());

      // Toggle bandeja
      container.querySelector('#btn-items-toggle').addEventListener('click', () => {
        if (!app.ui) return;
        app.ui.itemsOpen = !app.ui.itemsOpen;
        window.Jogo.Audio.pop();
        app.render();
      });

      // Comer comida (#8)
      const eatEl = container.querySelector('#btn-eat-food');
      if (eatEl) {
        eatEl.addEventListener('click', () => {
          window.Jogo.Audio.eat();
          window.Jogo.Effects.hearts();
          selectedChar.expression = 'rindo';
          selectedChar.outfit.handItem = 'none';
          window.Jogo.State.setSpeech(selectedChar.id, 'Nham nham! Que delícia! 😋');
          window.Jogo.State.save();
          app.toast(`${selectedChar.name} adorou! 😋`);
          app.render();
        });
      }

      // Móvel interativo (#9)
      const furnBtn = container.querySelector('#btn-furniture');
      if (furnBtn && place.furniture) {
        furnBtn.addEventListener('click', () => {
          const f = place.furniture;
          window.Jogo.State.moveCharInPlace(selectedChar.id, place.id, f.x, f.y, 1, f.pose);
          if (f.pose === 'sleep') {
            selectedChar.expression = 'sono';
            window.Jogo.State.setSpeech(selectedChar.id, 'Hora de descansar... 😴');
          } else if (f.pose === 'swing') {
            selectedChar.expression = 'rindo';
            window.Jogo.Audio.boing();
            window.Jogo.State.setSpeech(selectedChar.id, 'Uhuuu! Que alto! 🎠');
          } else {
            window.Jogo.Audio.pop();
          }
          window.Jogo.State.save();
          app.render();
        });
      }

      // Pintar casa (#10)
      const paintBtn = container.querySelector('#btn-paint-house');
      if (paintBtn) {
        paintBtn.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:800;">🎨 Cor da Casa:</span>
            ${HOUSE_PALETTES.map(
              (pal, idx) => `<button class="color-swatch" data-house-pal="${idx}" title="${pal.label}" style="background:${pal.wall};border-color:${pal.floor};width:34px;height:34px;"></button>`
            ).join('')}
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelectorAll('[data-house-pal]').forEach((b) => {
            b.addEventListener('click', () => {
              const pal = HOUSE_PALETTES[Number(b.dataset.housePal)];
              window.Jogo.State.setHouseColor(place.id, pal.wall, pal.floor);
              window.Jogo.Audio.sparkle();
              app.toast(`Casa pintada de ${pal.label}! 🎨`);
              app.render();
            });
          });
        });
      }

      // Decorar casa com adesivos/móveis arrastáveis!
      const decorBtn = container.querySelector('#btn-decor-house');
      if (decorBtn) {
        const DECOR_ITEMS = ['🪴', '🎈', '🧸', '🎂', '🖼️', '⭐', '🎁', '🎸', '🌸', '🛋️'];
        decorBtn.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:700;">🛋️ Colocar na casa:</span>
            ${DECOR_ITEMS.map((em) => `<button class="item-chip" data-add-decor="${em}">${em}</button>`).join('')}
            <button class="item-chip" id="btn-clear-decor">🧹 Limpar</button>
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelector('#btn-clear-decor').addEventListener('click', () => {
            window.Jogo.State.clearRoomDecor(place.id);
            window.Jogo.Audio.toggle();
            app.render();
          });
          subpanel.querySelectorAll('[data-add-decor]').forEach((b) => {
            b.addEventListener('click', () => {
              window.Jogo.State.addRoomDecor(place.id, b.dataset.addDecor);
              window.Jogo.Audio.pop();
              app.render();
            });
          });
        });
      }

      const drawBtn = container.querySelector('#btn-open-draw');
      if (drawBtn) {
        drawBtn.addEventListener('click', () => window.Jogo.DrawPad.open());
      }

      // Arrastar itens de decoração da casa
      container.querySelectorAll('.room-decor-item').forEach((el) => {
        const decId = el.dataset.decorId;
        let dragging = false;
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragging = true;
          el.setPointerCapture(e.pointerId);
        });
        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const layerEl = container.querySelector('#scene-chars-layer');
          const rect = layerEl.getBoundingClientRect();
          const x = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
          const y = Math.max(24, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
          el.style.left = x + '%';
          el.style.top = y + '%';
        });
        el.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          const layerEl = container.querySelector('#scene-chars-layer');
          const rect = layerEl.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          window.Jogo.State.moveRoomDecor(place.id, decId, x, y);
          window.Jogo.Audio.pop();
        });
      });

      // Consulta médica (#12)
      const docHeart = container.querySelector('#btn-doc-heart');
      if (docHeart) {
        docHeart.addEventListener('click', () => {
          window.Jogo.Audio.heartbeat();
          window.Jogo.Effects.hearts();
          window.Jogo.State.setSpeech(selectedChar.id, 'Tum-tum! Coração forte! 💖');
          app.render();
        });
      }
      const docTemp = container.querySelector('#btn-doc-temp');
      if (docTemp) {
        docTemp.addEventListener('click', () => {
          window.Jogo.Audio.beep();
          window.Jogo.State.setSpeech(selectedChar.id, '36,5°C — Sem febre! ⭐');
          app.toast(`${selectedChar.name} está 100% saudável! 🌡️`);
          app.render();
        });
      }
      const docBandaid = container.querySelector('#btn-doc-bandaid');
      if (docBandaid) {
        docBandaid.addEventListener('click', () => {
          selectedChar.bandaid = !selectedChar.bandaid;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          window.Jogo.State.setSpeech(
            selectedChar.id,
            selectedChar.bandaid ? 'Curativo colocado! Ganhei ⭐!' : 'Sarou tudinho! 😄'
          );
          app.render();
        });
      }

      // Loja de brinquedos (#11)
      const toyBall = container.querySelector('#btn-toy-ball');
      if (toyBall) {
        toyBall.addEventListener('click', () => {
          window.Jogo.Audio.boing();
          window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.5);
          window.Jogo.State.setSpeech(selectedChar.id, 'Boing! Peguei a bola! ⚽');
          app.render();
        });
      }
      const toyGift = container.querySelector('#btn-toy-gift');
      if (toyGift) {
        toyGift.addEventListener('click', () => {
          const toys = ['ursinho', 'bola', 'boneca', 'varinha'];
          const prize = toys[Math.floor(Math.random() * toys.length)];
          selectedChar.outfit.handItem = prize;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          window.Jogo.State.setSpeech(selectedChar.id, 'Ebaaa! Ganhei um presente! 🎁');
          app.render();
        });
      }
      const toyPiano = container.querySelector('#btn-toy-piano');
      if (toyPiano) {
        toyPiano.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:800;">🎹 Pianinho:</span>
            ${PIANO_NOTES.map(
              (n) => `<button class="btn" style="background:${n.color};color:#fff;padding:6px 12px;" data-note="${n.freq}">${n.label}</button>`
            ).join('')}
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelectorAll('[data-note]').forEach((b) => {
            b.addEventListener('click', () => {
              window.Jogo.Audio.note(Number(b.dataset.note));
              window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.65);
            });
          });
        });
      }

      // Pet Shop (#6)
      container.querySelectorAll('[data-pick-pet]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChar.pet = btn.dataset.pickPet;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.hearts();
          app.toast(`${selectedChar.name} escolheu ${btn.textContent.trim()}!`);
          app.render();
        });
      });

      // Reações (#17)
      container.querySelector('#btn-react-tickle').addEventListener('click', () => {
        selectedChar.expression = 'rindo';
        window.Jogo.State.setSpeech(selectedChar.id, 'Hihihi! Que cócegas! 🤭');
        window.Jogo.Audio.giggle();
        window.Jogo.Effects.hearts();
        window.Jogo.State.save();
        app.render();
      });

      container.querySelector('#btn-react-jump').addEventListener('click', () => {
        window.Jogo.Audio.boing();
        window.Jogo.State.setSpeech(selectedChar.id, 'Uhuuu! 🦘');
        app.render();
        const el = document.querySelector(`.scene-char[data-char-id="${selectedChar.id}"]`);
        if (el) el.classList.add('anim-jump');
      });

      container.querySelector('#btn-react-kiss').addEventListener('click', () => {
        selectedChar.expression = 'fofo';
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.hearts();
        window.Jogo.State.setSpeech(selectedChar.id, 'Muuá! Beijinho! 😘');
        window.Jogo.State.save();
        app.render();
      });

      // Balão de fala (#15)
      container.querySelector('#btn-speech-open').addEventListener('click', () => {
        openSubpanel(`
          ${window.Jogo.Data.SPEECH_PHRASES.map(
            (ph) => `<button class="item-chip" data-say="${ph}">${ph}</button>`
          ).join('')}
          <input type="text" id="custom-say-input" class="speech-input" maxlength="34" placeholder="Escreva uma fala..." />
          <button class="btn btn-primary" id="custom-say-btn" style="padding:6px 12px;">Falar</button>
          <button class="item-chip" id="close-subpanel">✕</button>
        `);
        subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
          subpanel.style.display = 'none';
        });
        subpanel.querySelectorAll('[data-say]').forEach((b) => {
          b.addEventListener('click', () => {
            window.Jogo.State.setSpeech(selectedChar.id, b.dataset.say);
            window.Jogo.Audio.pop();
            app.render();
          });
        });
        subpanel.querySelector('#custom-say-btn').addEventListener('click', () => {
          const val = subpanel.querySelector('#custom-say-input').value.trim();
          if (val) {
            window.Jogo.State.setSpeech(selectedChar.id, val);
            window.Jogo.Audio.pop();
            app.render();
          }
        });
      });

      // Itens de mão
      container.querySelectorAll('[data-hand-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChar.outfit.handItem = btn.dataset.handItem;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      // Arrastar personagens virando para os lados + passinhos (#20)
      const layer = container.querySelector('#scene-chars-layer');
      layer.querySelectorAll('.scene-char').forEach((el) => {
        const charId = el.dataset.charId;
        let dragging = false;
        let moved = false;
        let lastX = 0;
        let facing = 1;

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragging = true;
          moved = false;
          lastX = e.clientX;
          el.classList.add('dragging');
          el.setPointerCapture(e.pointerId);
          window.Jogo.State.data.selectedCharId = charId;
        });

        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          moved = true;
          el.classList.add('walking');
          if (Math.abs(e.clientX - lastX) > 3) {
            facing = e.clientX >= lastX ? 1 : -1;
            const bodyWrap = el.querySelector('.char-body-wrap');
            if (bodyWrap) bodyWrap.style.transform = `scaleX(${facing})`;
            lastX = e.clientX;
          }
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          el.style.left = Math.max(8, Math.min(92, x)) + '%';
          el.style.top = Math.max(40, Math.min(90, y)) + '%';
        });

        el.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          el.classList.remove('dragging', 'walking');
          try {
            el.releasePointerCapture(e.pointerId);
          } catch (err) {}
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          if (moved) {
            window.Jogo.State.moveCharInPlace(charId, place.id, x, y, facing, 'stand');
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
