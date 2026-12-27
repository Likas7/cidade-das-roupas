/* Cidade das Roupas — Renderizador SVG dos Personagens Humanos em Camadas
 * Tudo é desenhado em camadas limpas para que qualquer roupa encaixe em qualquer um dos 5 personagens!
 */
window.Jogo = window.Jogo || {};

(function () {
  function findColor(list, id, fallback) {
    const found = list.find((item) => item.id === id);
    return found || fallback || list[0];
  }

  function darken(hex, amt) {
    try {
      const c = hex.replace('#', '');
      const num = parseInt(c, 16);
      const r = Math.max(0, ((num >> 16) & 255) - amt);
      const g = Math.max(0, ((num >> 8) & 255) - amt);
      const b = Math.max(0, (num & 255) - amt);
      return `rgb(${r},${g},${b})`;
    } catch (e) {
      return '#444';
    }
  }

  function renderBackHair(style, color) {
    const dark = darken(color, 26);
    switch (style) {
      case 'longo':
        return `<path d="M52,66 C44,96 42,135 50,158 C65,164 135,164 150,158 C158,135 156,96 148,66 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
      case 'cacheado':
        return `
          <g fill="${color}" stroke="${dark}" stroke-width="2">
            <circle cx="54" cy="70" r="18"/><circle cx="146" cy="70" r="18"/>
            <circle cx="48" cy="96" r="19"/><circle cx="152" cy="96" r="19"/>
            <circle cx="54" cy="122" r="17"/><circle cx="146" cy="122" r="17"/>
            <circle cx="72" cy="134" r="16"/><circle cx="128" cy="134" r="16"/>
            <circle cx="100" cy="40" r="22"/><circle cx="74" cy="48" r="20"/><circle cx="126" cy="48" r="20"/>
          </g>`;
      case 'rabo':
        return `
          <path d="M132,68 C164,62 174,98 164,138 C158,134 150,132 146,120 C148,96 142,82 132,76 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>
          <ellipse cx="138" cy="70" rx="8" ry="11" fill="#FF5E9C" stroke="#D62D6C" stroke-width="2"/>`;
      case 'maria':
        return `
          <g>
            <path d="M58,72 C32,76 26,112 36,138 C46,136 52,126 54,108 C56,94 60,84 64,78 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>
            <path d="M142,72 C168,76 174,112 164,138 C154,136 148,126 146,108 C144,94 140,84 136,78 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>
            <circle cx="56" cy="76" r="7" fill="#FF5E9C" stroke="#fff" stroke-width="2"/>
            <circle cx="144" cy="76" r="7" fill="#FF5E9C" stroke="#fff" stroke-width="2"/>
          </g>`;
      case 'coque':
        return `
          <circle cx="100" cy="24" r="22" fill="${color}" stroke="${dark}" stroke-width="2.5"/>
          <rect x="82" y="39" width="36" height="9" rx="4.5" fill="#FF5E9C" stroke="#fff" stroke-width="1.5"/>`;
      case 'franja':
        return `<path d="M53,68 C48,98 50,122 58,132 L142,132 C150,122 152,98 147,68 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
      default:
        return '';
    }
  }

  function renderFrontHair(style, color) {
    const dark = darken(color, 26);
    switch (style) {
      case 'topete':
        return `<path d="M58,74 C56,42 78,24 108,26 C128,28 144,44 142,74 C132,60 116,52 96,56 C78,60 66,66 58,74 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>
                <path d="M86,32 C98,14 126,18 128,36" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
      case 'curto':
        return `<path d="M57,78 C54,44 74,28 100,28 C126,28 146,44 143,78 C134,62 118,56 100,56 C82,56 66,62 57,78 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
      case 'cacheado':
        return `
          <g fill="${color}" stroke="${dark}" stroke-width="2">
            <circle cx="64" cy="60" r="13"/><circle cx="80" cy="48" r="14"/>
            <circle cx="100" cy="44" r="15"/><circle cx="120" cy="48" r="14"/>
            <circle cx="136" cy="60" r="13"/>
          </g>`;
      case 'franja':
        return `<path d="M56,82 C54,42 74,28 100,28 C126,28 146,42 144,82 L134,82 L132,62 C118,64 108,65 100,65 C92,65 82,64 68,62 L66,82 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
      default:
        return `<path d="M56,78 C55,44 75,28 100,28 C125,28 145,44 144,78 C132,58 112,50 96,54 C78,58 64,66 56,78 Z" fill="${color}" stroke="${dark}" stroke-width="2.5"/>`;
    }
  }

  function renderEyes(expr, eyeColor) {
    const blush = `<ellipse cx="72" cy="96" rx="8" ry="4.5" fill="#FF8FA3" opacity="0.55"/>
                   <ellipse cx="128" cy="96" rx="8" ry="4.5" fill="#FF8FA3" opacity="0.55"/>`;
    if (expr === 'sono') {
      return `
        ${blush}
        <path d="M73,84 Q81,91 89,84" fill="none" stroke="#2D2645" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M111,84 Q119,91 127,84" fill="none" stroke="#2D2645" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="100" cy="101" rx="5" ry="4" fill="#B5486A"/>`;
    }
    const leftEye = `
      <ellipse cx="81" cy="83" rx="8.5" ry="9.5" fill="#2D2645"/>
      <circle cx="81" cy="85" r="5" fill="${eyeColor}"/>
      <circle cx="81" cy="84" r="3" fill="#1A1626"/>
      <circle cx="78" cy="79" r="2.8" fill="#FFFFFF"/>`;
    const rightEye = expr === 'piscando'
      ? `<path d="M111,84 Q119,76 127,84" fill="none" stroke="#2D2645" stroke-width="3.5" stroke-linecap="round"/>`
      : `<ellipse cx="119" cy="83" rx="8.5" ry="9.5" fill="#2D2645"/>
         <circle cx="119" cy="85" r="5" fill="${eyeColor}"/>
         <circle cx="119" cy="84" r="3" fill="#1A1626"/>
         <circle cx="116" cy="79" r="2.8" fill="#FFFFFF"/>`;
    let mouth = `<path d="M89,99 Q100,111 111,99" fill="none" stroke="#7A2E47" stroke-width="3.2" stroke-linecap="round"/>`;
    if (expr === 'rindo') {
      mouth = `<path d="M87,98 Q100,116 113,98 Z" fill="#D94A6F" stroke="#7A2E47" stroke-width="2.5"/>`;
    } else if (expr === 'surpreso') {
      mouth = `<ellipse cx="100" cy="102" rx="6.5" ry="8" fill="#D94A6F" stroke="#7A2E47" stroke-width="2.5"/>`;
    } else if (expr === 'fofo') {
      mouth = `<path d="M90,101 Q95,107 100,101 Q105,107 110,101" fill="none" stroke="#7A2E47" stroke-width="3" stroke-linecap="round"/>`;
    }
    return `${blush}${leftEye}${rightEye}${mouth}`;
  }

  function renderShoes(shoeId, color) {
    if (!shoeId || shoeId === 'none') return '';
    const d = darken(color, 35);
    switch (shoeId) {
      case 'bota':
        return `
          <rect x="69" y="218" width="24" height="32" rx="9" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="107" y="218" width="24" height="32" rx="9" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="66" y="242" width="29" height="8" rx="4" fill="#3A3A4A"/>
          <rect x="105" y="242" width="29" height="8" rx="4" fill="#3A3A4A"/>`;
      case 'sapatilha':
      case 'salto_fofo':
        return `
          <ellipse cx="81" cy="245" rx="15" ry="9" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <ellipse cx="119" cy="245" rx="15" ry="9" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <circle cx="81" cy="241" r="3.5" fill="#FFF"/>
          <circle cx="119" cy="241" r="3.5" fill="#FFF"/>`;
      case 'sandalia':
        return `
          <rect x="67" y="242" width="27" height="8" rx="4" fill="${color}" stroke="${d}" stroke-width="2"/>
          <rect x="106" y="242" width="27" height="8" rx="4" fill="${color}" stroke="${d}" stroke-width="2"/>
          <path d="M70,242 L92,235 M108,242 L130,235" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
      case 'tenis_esporte':
        return `
          <rect x="64" y="234" width="32" height="17" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="104" y="234" width="32" height="17" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <path d="M68,245 L94,245 M106,245 L132,245" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
          <path d="M71,238 L86,242 M114,242 L129,238" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>`;
      default:
        return `
          <rect x="65" y="235" width="30" height="16" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="105" y="235" width="30" height="16" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="66" y="246" width="28" height="5" rx="2.5" fill="#FFFFFF"/>
          <rect x="106" y="246" width="28" height="5" rx="2.5" fill="#FFFFFF"/>`;
    }
  }

  function renderBottom(bottomId, color) {
    if (!bottomId || bottomId === 'none') return '';
    const d = darken(color, 32);
    switch (bottomId) {
      case 'shorts':
        return `
          <path d="M70,176 L130,176 L134,208 L104,208 L100,192 L96,208 L66,208 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'saia_rodada':
        return `
          <path d="M70,176 L130,176 L149,218 Q100,228 51,218 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M62,212 Q100,221 138,212" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3" stroke-linecap="round"/>`;
      case 'saia_pregas':
        return `
          <path d="M70,176 L130,176 L144,214 L56,214 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M84,176 L76,214 M100,176 L100,214 M116,176 L124,214" stroke="${d}" stroke-width="2" opacity="0.5"/>`;
      default:
        return `
          <path d="M70,176 L130,176 L132,237 L106,237 L100,198 L94,237 L68,237 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
          ${bottomId === 'jeans' ? `<path d="M78,186 L92,186 M108,186 L122,186" stroke="#FFD166" stroke-width="2"/>` : ''}`;
    }
  }

  function renderTop(topId, color) {
    const d = darken(color, 30);
    const sleeves = `
      <path d="M68,125 L48,154 L63,163 L75,143 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M132,125 L152,154 L137,163 L125,143 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const body = `<path d="M68,124 Q100,132 132,124 L132,180 L68,180 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;

    let detail = '';
    if (topId === 'camiseta_coracao') {
      detail = `<path d="M100,162 C88,154 84,143 92,140 C97,138 100,143 100,143 C100,143 103,138 108,140 C116,143 112,154 100,162 Z" fill="#FFFFFF" opacity="0.95"/>`;
    } else if (topId === 'blusa_listras') {
      detail = `
        <rect x="70" y="138" width="60" height="7" fill="rgba(255,255,255,0.65)"/>
        <rect x="70" y="153" width="60" height="7" fill="rgba(255,255,255,0.65)"/>
        <rect x="70" y="168" width="60" height="7" fill="rgba(255,255,255,0.65)"/>`;
    } else if (topId === 'moletom') {
      detail = `
        <rect x="79" y="158" width="42" height="16" rx="6" fill="${darken(color, 18)}" opacity="0.7"/>
        <path d="M92,126 L92,146 M108,126 L108,146" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>`;
    } else if (topId === 'jaqueta') {
      detail = `
        <rect x="92" y="126" width="16" height="53" fill="#FFFFFF"/>
        <line x1="92" y1="126" x2="92" y2="179" stroke="${d}" stroke-width="2.5"/>
        <line x1="108" y1="126" x2="108" y2="179" stroke="${d}" stroke-width="2.5"/>`;
    } else if (topId === 'regata_estrela') {
      detail = `<text x="100" y="161" text-anchor="middle" font-size="24" fill="#FFD166">★</text>`;
    } else if (topId === 'blusa_babado') {
      detail = `<path d="M68,176 Q78,186 88,176 Q100,186 112,176 Q122,186 132,176" fill="${color}" stroke="${d}" stroke-width="2.5"/>`;
    }
    return `${sleeves}${body}${detail}`;
  }

  function renderDress(dressId, color) {
    if (!dressId || dressId === 'none') return '';
    const d = darken(color, 30);
    if (dressId === 'jaleco_medico') {
      return `
        <path d="M66,125 L47,158 L61,165 L73,144 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5"/>
        <path d="M134,125 L153,158 L139,165 L127,144 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5"/>
        <path d="M66,124 L134,124 L142,226 L58,226 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M90,124 L100,152 L110,124" fill="#7BDFF2" stroke="#B8C4D4" stroke-width="2"/>
        <rect x="70" y="166" width="18" height="16" rx="3" fill="#EDF6FF" stroke="#B8C4D4" stroke-width="1.8"/>
        <text x="118" y="160" font-size="18" fill="#E63946">✚</text>`;
    }
    if (dressId === 'macacao') {
      return `
        <path d="M68,125 L48,154 L63,163 L75,143 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
        <path d="M132,125 L152,154 L137,163 L125,143 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
        <path d="M68,124 L132,124 L132,237 L106,237 L100,198 L94,237 L68,237 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="80" cy="138" r="4" fill="#FFD166"/>
        <circle cx="120" cy="138" r="4" fill="#FFD166"/>
        <rect x="85" y="152" width="30" height="16" rx="5" fill="rgba(255,255,255,0.4)"/>`;
    }
    const extra = dressId === 'vestido_poa'
      ? `<g fill="rgba(255,255,255,0.75)">
           <circle cx="82" cy="156" r="4"/><circle cx="116" cy="158" r="4"/>
           <circle cx="96" cy="182" r="4.5"/><circle cx="122" cy="192" r="4.5"/>
           <circle cx="74" cy="196" r="4.5"/><circle cx="100" cy="208" r="4.5"/>
         </g>`
      : dressId === 'vestido_princesa'
      ? `<path d="M68,162 Q100,174 132,162" fill="none" stroke="#FFD166" stroke-width="6"/>
         <text x="100" y="204" text-anchor="middle" font-size="22" fill="#FFD166">✦</text>`
      : `<rect x="66" y="158" width="68" height="8" rx="4" fill="rgba(255,255,255,0.65)"/>`;
    const flare = dressId === 'vestido_princesa' ? '156,226' : '148,220';
    const flareL = dressId === 'vestido_princesa' ? '44,226' : '52,220';
    return `
      <path d="M68,125 L50,150 L62,158 L75,140 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
      <path d="M132,125 L150,150 L138,158 L125,140 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
      <path d="M68,124 Q100,132 132,124 L${flare} Q100,235 ${flareL} Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
      ${extra}`;
  }

  function renderHat(hatId, color) {
    if (!hatId || hatId === 'none') return '';
    const d = darken(color, 30);
    switch (hatId) {
      case 'laco':
        return `
          <g transform="translate(100,34)">
            <ellipse cx="-16" cy="0" rx="15" ry="10" fill="${color}" stroke="${d}" stroke-width="2.5" transform="rotate(-12 -16 0)"/>
            <ellipse cx="16" cy="0" rx="15" ry="10" fill="${color}" stroke="${d}" stroke-width="2.5" transform="rotate(12 16 0)"/>
            <circle cx="0" cy="0" r="7" fill="${d}"/>
          </g>`;
      case 'coroa':
        return `<path d="M70,42 L66,14 L84,29 L100,10 L116,29 L134,14 L130,42 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
                <circle cx="100" cy="30" r="4" fill="#FF5E9C"/>`;
      case 'bone':
        return `
          <path d="M56,52 C56,28 144,28 144,52 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <path d="M52,51 L154,51 Q158,58 140,60 L54,58 Z" fill="${d}"/>`;
      case 'tiara_gatinho':
        return `
          <path d="M64,46 L72,18 L88,36 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <path d="M136,46 L128,18 L112,36 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <path d="M64,48 Q100,34 136,48" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
      case 'gorro':
        return `
          <path d="M56,56 C56,22 144,22 144,56 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="52" y="48" width="96" height="14" rx="7" fill="${d}"/>
          <circle cx="100" cy="20" r="10" fill="#FFFFFF" stroke="${d}" stroke-width="2"/>`;
      case 'chapeu_chef':
        return `
          <g fill="#FFFFFF" stroke="#C5CED8" stroke-width="2.5">
            <circle cx="76" cy="28" r="15"/><circle cx="100" cy="20" r="18"/><circle cx="124" cy="28" r="15"/>
            <rect x="64" y="34" width="72" height="18" rx="6"/>
          </g>`;
      default:
        return '';
    }
  }

  function renderAccessory(accId, color) {
    if (!accId || accId === 'none') return '';
    const d = darken(color, 30);
    switch (accId) {
      case 'oculos_redondo':
        return `
          <g fill="rgba(255,255,255,0.22)" stroke="${color}" stroke-width="3.8">
            <circle cx="81" cy="83" r="13"/>
            <circle cx="119" cy="83" r="13"/>
            <line x1="94" y1="83" x2="106" y2="83"/>
          </g>`;
      case 'oculos_sol':
        return `
          <g fill="#2D2645" stroke="${color}" stroke-width="3.5">
            <rect x="66" y="72" width="29" height="20" rx="8"/>
            <rect x="105" y="72" width="29" height="20" rx="8"/>
            <line x1="95" y1="80" x2="105" y2="80"/>
          </g>`;
      case 'colar_perola':
        return `
          <g fill="${color}" stroke="#D8DCE6" stroke-width="1.2">
            <circle cx="82" cy="128" r="4"/><circle cx="91" cy="133" r="4"/>
            <circle cx="100" cy="135" r="4.5"/><circle cx="109" cy="133" r="4"/>
            <circle cx="118" cy="128" r="4"/>
          </g>`;
      case 'cachecol':
        return `
          <rect x="74" y="116" width="52" height="16" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <rect x="108" y="128" width="14" height="30" rx="5" fill="${color}" stroke="${d}" stroke-width="2.5"/>`;
      case 'estetoscopio':
        return `
          <path d="M84,122 C76,144 82,162 100,162 C118,162 124,144 116,122" fill="none" stroke="#3B8EDB" stroke-width="4" stroke-linecap="round"/>
          <circle cx="100" cy="164" r="7" fill="#CFD8DC" stroke="#455A64" stroke-width="2.5"/>`;
      case 'bolsa':
        return `
          <line x1="78" y1="126" x2="132" y2="174" stroke="${d}" stroke-width="3.5"/>
          <rect x="122" y="168" width="24" height="22" rx="6" fill="${color}" stroke="${d}" stroke-width="2.5"/>
          <circle cx="134" cy="177" r="3" fill="#FFFFFF"/>`;
      case 'mochila':
        return `
          <path d="M76,126 L76,162 M124,126 L124,162" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
      default:
        return '';
    }
  }

  function renderHandItem(itemId) {
    if (!itemId || itemId === 'none') return '';
    const map = {
      ursinho: '🧸',
      bola: '⚽',
      boneca: '🪆',
      suco: '🧃',
      bolo: '🧁',
      curativo: '🩹',
      varinha: '🪄',
      sacola: '🛍️',
    };
    const emoji = map[itemId];
    if (!emoji) return '';
    return `<text x="150" y="170" text-anchor="middle" font-size="34">${emoji}</text>`;
  }

  function renderCharacterSVG(char, options) {
    const opts = options || {};
    const skin = findColor(window.Jogo.Data.SKIN_TONES, char.skin);
    const hair = findColor(window.Jogo.Data.HAIR_COLORS, char.hairColor);
    const eye = findColor(window.Jogo.Data.EYE_COLORS, char.eyeColor);
    const o = char.outfit || {};
    const hasDress = o.dress && o.dress !== 'none';

    const viewBox = opts.avatarOnly ? '30 6 140 128' : '16 2 168 258';

    const backpackBack =
      !opts.avatarOnly && o.accessory === 'mochila'
        ? `<rect x="52" y="128" width="96" height="54" rx="18" fill="${o.accessoryColor || '#FFD166'}" stroke="${darken(o.accessoryColor || '#FFD166', 32)}" stroke-width="2.5"/>`
        : '';

    const bodyAndClothes = opts.avatarOnly
      ? ''
      : `
        <!-- Pescoço -->
        <rect x="91" y="110" width="18" height="20" rx="6" fill="${skin.shade}"/>
        <!-- Pernas -->
        <rect x="73" y="186" width="16" height="54" rx="8" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <rect x="111" y="186" width="16" height="54" rx="8" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <!-- Braços -->
        <rect x="46" y="146" width="15" height="36" rx="7.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2" transform="rotate(24 53 164)"/>
        <rect x="139" y="146" width="15" height="36" rx="7.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2" transform="rotate(-24 147 164)"/>
        ${renderShoes(o.shoes, o.shoesColor || '#FF6B6B')}
        ${hasDress ? renderDress(o.dress, o.dressColor || '#FF5E9C') : `${renderBottom(o.bottom, o.bottomColor || '#3B82C4')}${renderTop(o.top, o.topColor || '#FF6B9D')}`}
      `;

    return `
      <svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${char.name}">
        ${backpackBack}
        ${renderBackHair(char.hairStyle, hair.color)}
        ${bodyAndClothes}
        <!-- Orelhas -->
        <circle cx="57" cy="84" r="9.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <circle cx="143" cy="84" r="9.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <!-- Cabeça -->
        <ellipse cx="100" cy="76" rx="43" ry="44" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2.5"/>
        ${renderEyes(char.expression, eye.color)}
        ${renderFrontHair(char.hairStyle, hair.color)}
        ${renderAccessory(o.accessory, o.accessoryColor || '#6C5CE7')}
        ${renderHat(o.hat, o.hatColor || '#FFD166')}
        ${opts.avatarOnly ? '' : renderHandItem(o.handItem)}
      </svg>`;
  }

  window.Jogo.Renderer = { renderCharacterSVG };
})();
