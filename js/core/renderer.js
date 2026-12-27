/* Cidade das Roupas — Renderizador SVG Completo
 * Suporta: Estampas, Degradê no Cabelo, Novos Penteados, Asas/Capas, Profissões, Curativo e Pets!
 */
window.Jogo = window.Jogo || {};

(function () {
  let uidCounter = 1;

  function findColor(list, id, fallback) {
    return list.find((item) => item.id === id) || fallback || list[0];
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

  function buildPatternDefs(uid, baseColor, patternId) {
    if (!patternId || patternId === 'liso') return { def: '', fill: baseColor };
    const pid = `pat_${uid}`;
    if (patternId === 'arcoiris') {
      return {
        def: `<linearGradient id="${pid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF5E9C"/><stop offset="25%" stop-color="#FFD166"/>
          <stop offset="50%" stop-color="#2ECC71"/><stop offset="75%" stop-color="#3B8EDB"/>
          <stop offset="100%" stop-color="#9B5DE5"/>
        </linearGradient>`,
        fill: `url(#${pid})`,
      };
    }
    if (patternId === 'tiedye') {
      return {
        def: `<radialGradient id="${pid}" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#FFD166"/><stop offset="45%" stop-color="${baseColor}"/>
          <stop offset="80%" stop-color="#4CC9F0"/><stop offset="100%" stop-color="#B388EB"/>
        </radialGradient>`,
        fill: `url(#${pid})`,
      };
    }
    if (patternId === 'listras') {
      return {
        def: `<pattern id="${pid}" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="${baseColor}"/>
          <rect y="0" width="12" height="5" fill="rgba(255,255,255,0.48)"/>
        </pattern>`,
        fill: `url(#${pid})`,
      };
    }
    if (patternId === 'bolinhas') {
      return {
        def: `<pattern id="${pid}" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="${baseColor}"/>
          <circle cx="5" cy="5" r="3" fill="rgba(255,255,255,0.72)"/>
          <circle cx="12" cy="12" r="2.2" fill="rgba(255,255,255,0.55)"/>
        </pattern>`,
        fill: `url(#${pid})`,
      };
    }
    if (patternId === 'coracoes') {
      return {
        def: `<pattern id="${pid}" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="${baseColor}"/>
          <text x="9" y="13" text-anchor="middle" font-size="10" fill="rgba(255,255,255,0.85)">♥</text>
        </pattern>`,
        fill: `url(#${pid})`,
      };
    }
    if (patternId === 'estrelas') {
      return {
        def: `<pattern id="${pid}" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="${baseColor}"/>
          <text x="9" y="13" text-anchor="middle" font-size="10" fill="#FFE66D">★</text>
        </pattern>`,
        fill: `url(#${pid})`,
      };
    }
    return { def: '', fill: baseColor };
  }

  function buildHairDef(uid, hairObj) {
    if (!hairObj.gradient) return { def: '', fill: hairObj.color, stroke: darken(hairObj.color, 26) };
    const gid = `hgrad_${uid}`;
    const stops = hairObj.gradient
      .map((c, idx) => `<stop offset="${Math.round((idx / (hairObj.gradient.length - 1)) * 100)}%" stop-color="${c}"/>`)
      .join('');
    return {
      def: `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>`,
      fill: `url(#${gid})`,
      stroke: darken(hairObj.color, 35),
    };
  }

  function renderBackHair(style, fill, stroke) {
    switch (style) {
      case 'longo':
      case 'meio_preso':
        return `<path d="M52,66 C44,96 42,135 50,158 C65,164 135,164 150,158 C158,135 156,96 148,66 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      case 'trancas':
        return `
          <g fill="${fill}" stroke="${stroke}" stroke-width="2.2">
            <ellipse cx="52" cy="96" rx="11" ry="13"/><ellipse cx="48" cy="116" rx="10" ry="12"/>
            <ellipse cx="46" cy="135" rx="9" ry="11"/><circle cx="46" cy="150" r="6" fill="#FF5E9C"/>
            <ellipse cx="148" cy="96" rx="11" ry="13"/><ellipse cx="152" cy="116" rx="10" ry="12"/>
            <ellipse cx="154" cy="135" rx="9" ry="11"/><circle cx="154" cy="150" r="6" fill="#FF5E9C"/>
          </g>`;
      case 'cachos_soltos':
        return `
          <g fill="${fill}" stroke="${stroke}" stroke-width="2">
            <circle cx="49" cy="86" r="18"/><circle cx="151" cy="86" r="18"/>
            <circle cx="46" cy="112" r="18"/><circle cx="154" cy="112" r="18"/>
            <circle cx="52" cy="138" r="17"/><circle cx="148" cy="138" r="17"/>
            <circle cx="72" cy="152" r="16"/><circle cx="128" cy="152" r="16"/>
            <circle cx="100" cy="156" r="16"/>
          </g>`;
      case 'cacheado':
        return `
          <g fill="${fill}" stroke="${stroke}" stroke-width="2">
            <circle cx="54" cy="70" r="18"/><circle cx="146" cy="70" r="18"/>
            <circle cx="48" cy="96" r="19"/><circle cx="152" cy="96" r="19"/>
            <circle cx="54" cy="122" r="17"/><circle cx="146" cy="122" r="17"/>
            <circle cx="72" cy="134" r="16"/><circle cx="128" cy="134" r="16"/>
            <circle cx="100" cy="40" r="22"/><circle cx="74" cy="48" r="20"/><circle cx="126" cy="48" r="20"/>
          </g>`;
      case 'rabo':
        return `
          <path d="M132,68 C164,62 174,98 164,138 C158,134 150,132 146,120 C148,96 142,82 132,76 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <ellipse cx="138" cy="70" rx="8" ry="11" fill="#FF5E9C" stroke="#D62D6C" stroke-width="2"/>`;
      case 'maria':
        return `
          <g>
            <path d="M58,72 C32,76 26,112 36,138 C46,136 52,126 54,108 C56,94 60,84 64,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
            <path d="M142,72 C168,76 174,112 164,138 C154,136 148,126 146,108 C144,94 140,84 136,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
            <circle cx="56" cy="76" r="7" fill="#FF5E9C" stroke="#fff" stroke-width="2"/>
            <circle cx="144" cy="76" r="7" fill="#FF5E9C" stroke="#fff" stroke-width="2"/>
          </g>`;
      case 'coque':
        return `
          <circle cx="100" cy="24" r="22" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <rect x="82" y="39" width="36" height="9" rx="4.5" fill="#FF5E9C" stroke="#fff" stroke-width="1.5"/>`;
      case 'franja':
      case 'franja_lateral':
        return `<path d="M53,68 C48,98 50,122 58,132 L142,132 C150,122 152,98 147,68 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      default:
        return '';
    }
  }

  function renderFrontHair(style, fill, stroke) {
    switch (style) {
      case 'topete':
        return `<path d="M58,74 C56,42 78,24 108,26 C128,28 144,44 142,74 C132,60 116,52 96,56 C78,60 66,66 58,74 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
                <path d="M86,32 C98,14 126,18 128,36" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      case 'curto':
        return `<path d="M57,78 C54,44 74,28 100,28 C126,28 146,44 143,78 C134,62 118,56 100,56 C82,56 66,62 57,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      case 'cacheado':
      case 'cachos_soltos':
        return `
          <g fill="${fill}" stroke="${stroke}" stroke-width="2">
            <circle cx="64" cy="60" r="13"/><circle cx="80" cy="48" r="14"/>
            <circle cx="100" cy="44" r="15"/><circle cx="120" cy="48" r="14"/>
            <circle cx="136" cy="60" r="13"/>
          </g>`;
      case 'franja':
        return `<path d="M56,82 C54,42 74,28 100,28 C126,28 146,42 144,82 L134,82 L132,62 C118,64 108,65 100,65 C92,65 82,64 68,62 L66,82 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      case 'franja_lateral':
        return `<path d="M56,78 C55,42 75,28 100,28 C125,28 145,42 144,78 C136,52 118,50 96,60 C78,68 65,73 56,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
      case 'meio_preso':
        return `
          <path d="M56,78 C55,44 75,28 100,28 C125,28 145,44 144,78 C132,58 112,50 96,54 C78,58 64,66 56,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
          <circle cx="100" cy="27" r="13" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
          <rect x="89" y="34" width="22" height="6" rx="3" fill="#FFD166"/>`;
      default:
        return `<path d="M56,78 C55,44 75,28 100,28 C125,28 145,44 144,78 C132,58 112,50 96,54 C78,58 64,66 56,78 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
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
    return `${blush}<g class="char-eyes-blink">${leftEye}${rightEye}</g>${mouth}`;
  }

  function renderBackAccessory(accId, color) {
    const d = darken(color, 30);
    if (accId === 'mochila') {
      return `<rect x="52" y="128" width="96" height="54" rx="18" fill="${color}" stroke="${d}" stroke-width="2.5"/>`;
    }
    if (accId === 'capa_heroina') {
      return `<path d="M68,125 L34,228 Q100,242 166,228 L132,125 Z" fill="${color}" stroke="${d}" stroke-width="2.8"/>`;
    }
    if (accId === 'asas_fada') {
      return `
        <g fill="${color}" fill-opacity="0.72" stroke="#FFFFFF" stroke-width="2.5">
          <ellipse cx="44" cy="138" rx="30" ry="18" transform="rotate(-24 44 138)"/>
          <ellipse cx="156" cy="138" rx="30" ry="18" transform="rotate(24 156 138)"/>
          <ellipse cx="52" cy="166" rx="22" ry="13" transform="rotate(18 52 166)"/>
          <ellipse cx="148" cy="166" rx="22" ry="13" transform="rotate(-18 148 166)"/>
        </g>`;
    }
    if (accId === 'asas_borboleta') {
      return `
        <g stroke="${d}" stroke-width="2.5">
          <path d="M96,150 C52,102 18,126 30,162 C38,184 74,178 96,162 Z" fill="${color}"/>
          <path d="M104,150 C148,102 182,126 170,162 C162,184 126,178 104,162 Z" fill="${color}"/>
          <circle cx="52" cy="144" r="8" fill="#FFD166"/>
          <circle cx="148" cy="144" r="8" fill="#FFD166"/>
        </g>`;
    }
    if (accId === 'asas_arcoiris') {
      return `
        <g stroke="#2B2438" stroke-width="2.5">
          <ellipse cx="44" cy="136" rx="34" ry="18" fill="#F25C78" transform="rotate(-24 44 136)"/>
          <ellipse cx="156" cy="136" rx="34" ry="18" fill="#4DA6FF" transform="rotate(24 156 136)"/>
          <ellipse cx="52" cy="166" rx="26" ry="14" fill="#F7B731" transform="rotate(18 52 166)"/>
          <ellipse cx="148" cy="166" rx="26" ry="14" fill="#3DB884" transform="rotate(-18 148 166)"/>
        </g>`;
    }
    return '';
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
        return `<path d="M70,176 L130,176 L134,208 L104,208 L100,192 L96,208 L66,208 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;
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

  function renderTop(topId, fill, baseColor) {
    const d = darken(baseColor, 30);
    const sleeves = `
      <path d="M68,125 L48,154 L63,163 L75,143 Z" fill="${fill}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M132,125 L152,154 L137,163 L125,143 Z" fill="${fill}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const body = `<path d="M68,124 Q100,132 132,124 L132,180 L68,180 Z" fill="${fill}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>`;
    let detail = '';
    if (topId === 'camiseta_coracao') {
      detail = `<path d="M100,162 C88,154 84,143 92,140 C97,138 100,143 100,143 C100,143 103,138 108,140 C116,143 112,154 100,162 Z" fill="#FFFFFF" opacity="0.95"/>`;
    } else if (topId === 'blusa_listras') {
      detail = `<rect x="70" y="138" width="60" height="7" fill="rgba(255,255,255,0.65)"/><rect x="70" y="153" width="60" height="7" fill="rgba(255,255,255,0.65)"/><rect x="70" y="168" width="60" height="7" fill="rgba(255,255,255,0.65)"/>`;
    } else if (topId === 'moletom') {
      detail = `<rect x="79" y="158" width="42" height="16" rx="6" fill="${darken(baseColor, 18)}" opacity="0.7"/><path d="M92,126 L92,146 M108,126 L108,146" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>`;
    } else if (topId === 'jaqueta') {
      detail = `<rect x="92" y="126" width="16" height="53" fill="#FFFFFF"/><line x1="92" y1="126" x2="92" y2="179" stroke="${d}" stroke-width="2.5"/><line x1="108" y1="126" x2="108" y2="179" stroke="${d}" stroke-width="2.5"/>`;
    } else if (topId === 'regata_estrela') {
      detail = `<text x="100" y="161" text-anchor="middle" font-size="24" fill="#FFD166">★</text>`;
    } else if (topId === 'blusa_babado') {
      detail = `<path d="M68,176 Q78,186 88,176 Q100,186 112,176 Q122,186 132,176" fill="${fill}" stroke="${d}" stroke-width="2.5"/>`;
    }
    return `${sleeves}${body}${detail}`;
  }

  function renderDress(dressId, fill, baseColor) {
    if (!dressId || dressId === 'none') return '';
    const d = darken(baseColor, 30);
    if (dressId === 'jaleco_medico') {
      return `
        <path d="M66,125 L47,158 L61,165 L73,144 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5"/>
        <path d="M134,125 L153,158 L139,165 L127,144 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5"/>
        <path d="M66,124 L134,124 L142,226 L58,226 Z" fill="#FFFFFF" stroke="#B8C4D4" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M90,124 L100,152 L110,124" fill="#7BDFF2" stroke="#B8C4D4" stroke-width="2"/>
        <text x="118" y="160" font-size="18" fill="#E63946">✚</text>`;
    }
    if (dressId === 'chef_roupa') {
      return `
        <path d="M66,125 L47,158 L61,165 L73,144 Z" fill="#FFFFFF" stroke="#C0C8D4" stroke-width="2.5"/>
        <path d="M134,125 L153,158 L139,165 L127,144 Z" fill="#FFFFFF" stroke="#C0C8D4" stroke-width="2.5"/>
        <path d="M68,124 L132,124 L132,237 L106,237 L100,198 L94,237 L68,237 Z" fill="#FFFFFF" stroke="#C0C8D4" stroke-width="2.5"/>
        <rect x="68" y="176" width="64" height="52" fill="#E63946" opacity="0.9"/>
        <circle cx="92" cy="144" r="3" fill="#2D2645"/><circle cx="108" cy="144" r="3" fill="#2D2645"/>
        <circle cx="92" cy="158" r="3" fill="#2D2645"/><circle cx="108" cy="158" r="3" fill="#2D2645"/>`;
    }
    if (dressId === 'astronauta') {
      return `
        <path d="M68,125 L46,158 L62,166 L75,144 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>
        <path d="M132,125 L154,158 L138,166 L125,144 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>
        <path d="M68,124 L132,124 L134,237 L106,237 L100,198 L94,237 L66,237 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>
        <rect x="82" y="140" width="36" height="22" rx="5" fill="#3B8EDB"/>
        <circle cx="92" cy="151" r="4" fill="#FF5E9C"/><circle cx="108" cy="151" r="4" fill="#FFD166"/>
        <rect x="68" y="174" width="64" height="8" fill="#FF9F1C"/>`;
    }
    if (dressId === 'policial') {
      return `
        <path d="M68,125 L48,154 L63,163 L75,143 Z" fill="#1D3557" stroke="#0F1F38" stroke-width="2.5"/>
        <path d="M132,125 L152,154 L137,163 L125,143 Z" fill="#1D3557" stroke="#0F1F38" stroke-width="2.5"/>
        <path d="M68,124 L132,124 L132,237 L106,237 L100,198 L94,237 L68,237 Z" fill="#1D3557" stroke="#0F1F38" stroke-width="2.5"/>
        <rect x="68" y="174" width="64" height="9" fill="#222"/>
        <rect x="93" y="174" width="14" height="9" fill="#FFD166"/>
        <text x="115" y="152" text-anchor="middle" font-size="16" fill="#FFD166">★</text>`;
    }
    if (dressId === 'bailarina') {
      return `
        <path d="M74,126 L126,126 L124,172 L76,172 Z" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
        <ellipse cx="100" cy="186" rx="56" ry="22" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
        <path d="M48,186 Q74,204 100,192 Q126,204 152,186" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3"/>`;
    }
    if (dressId === 'vestido_sereia') {
      return `
        <path d="M72,126 L128,126 L124,172 L76,172 Z" fill="#B388EB" stroke="#2B2438" stroke-width="2.5"/>
        <path d="M74,172 L126,172 L118,228 L142,248 Q100,238 58,248 L82,228 Z" fill="#2EC4B6" stroke="#2B2438" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M84,192 Q100,202 116,192 M86,210 Q100,220 114,210" fill="none" stroke="#FFF8EE" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    if (dressId === 'pijama' || dressId === 'macacao') {
      return `
        <path d="M68,125 L48,154 L63,163 L75,143 Z" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
        <path d="M132,125 L152,154 L137,163 L125,143 Z" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
        <path d="M68,124 L132,124 L132,237 L106,237 L100,198 L94,237 L68,237 Z" fill="${fill}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
        ${dressId === 'pijama' ? `<text x="100" y="160" text-anchor="middle" font-size="20" fill="#FFE66D">🌙</text>` : `<circle cx="80" cy="138" r="4" fill="#FFD166"/><circle cx="120" cy="138" r="4" fill="#FFD166"/>`}`;
    }
    const extra = dressId === 'vestido_poa'
      ? `<g fill="rgba(255,255,255,0.75)"><circle cx="82" cy="156" r="4"/><circle cx="116" cy="158" r="4"/><circle cx="96" cy="182" r="4.5"/><circle cx="122" cy="192" r="4.5"/><circle cx="74" cy="196" r="4.5"/><circle cx="100" cy="208" r="4.5"/></g>`
      : dressId === 'vestido_princesa'
      ? `<path d="M68,162 Q100,174 132,162" fill="none" stroke="#FFD166" stroke-width="6"/><text x="100" y="204" text-anchor="middle" font-size="22" fill="#FFD166">✦</text>`
      : `<rect x="66" y="158" width="68" height="8" rx="4" fill="rgba(255,255,255,0.65)"/>`;
    const flare = dressId === 'vestido_princesa' ? '156,226' : '148,220';
    const flareL = dressId === 'vestido_princesa' ? '44,226' : '52,220';
    return `
      <path d="M68,125 L50,150 L62,158 L75,140 Z" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
      <path d="M132,125 L150,150 L138,158 L125,140 Z" fill="${fill}" stroke="${d}" stroke-width="2.5"/>
      <path d="M68,124 Q100,132 132,124 L${flare} Q100,235 ${flareL} Z" fill="${fill}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/>
      ${extra}`;
  }

  function renderHat(hatId, color) {
    if (!hatId || hatId === 'none') return '';
    const d = darken(color, 30);
    switch (hatId) {
      case 'laco':
        return `<g transform="translate(100,34)"><ellipse cx="-16" cy="0" rx="15" ry="10" fill="${color}" stroke="${d}" stroke-width="2.5" transform="rotate(-12 -16 0)"/><ellipse cx="16" cy="0" rx="15" ry="10" fill="${color}" stroke="${d}" stroke-width="2.5" transform="rotate(12 16 0)"/><circle cx="0" cy="0" r="7" fill="${d}"/></g>`;
      case 'coroa':
        return `<path d="M70,42 L66,14 L84,29 L100,10 L116,29 L134,14 L130,42 Z" fill="${color}" stroke="${d}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="30" r="4" fill="#FF5E9C"/>`;
      case 'coroa_diamante':
        return `<path d="M66,42 L62,12 L82,28 L100,6 L118,28 L138,12 L134,42 Z" fill="#9BF6FF" stroke="#2B2438" stroke-width="2.6" stroke-linejoin="round"/><polygon points="100,20 107,30 100,38 93,30" fill="#FFFFFF" stroke="#2B2438" stroke-width="1.8"/>`;
      case 'tiara_unicornio':
        return `
          <path d="M62,48 Q100,32 138,48" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
          <path d="M92,38 L100,4 L108,38 Z" fill="#FFD166" stroke="#D99F26" stroke-width="2.2"/>
          <path d="M68,42 L74,20 L86,36 Z" fill="#FFFFFF" stroke="${color}" stroke-width="2"/>
          <path d="M132,42 L126,20 L114,36 Z" fill="#FFFFFF" stroke="${color}" stroke-width="2"/>`;
      case 'orelha_coelho':
        return `
          <ellipse cx="78" cy="18" rx="9" ry="22" fill="#FFFFFF" stroke="${color}" stroke-width="2.5" transform="rotate(-12 78 18)"/>
          <ellipse cx="78" cy="19" rx="4.5" ry="14" fill="#FF9EC4" transform="rotate(-12 78 19)"/>
          <ellipse cx="122" cy="18" rx="9" ry="22" fill="#FFFFFF" stroke="${color}" stroke-width="2.5" transform="rotate(12 122 18)"/>
          <ellipse cx="122" cy="19" rx="4.5" ry="14" fill="#FF9EC4" transform="rotate(12 122 19)"/>`;
      case 'capacete_astro':
        return `<circle cx="100" cy="76" r="52" fill="rgba(180,235,255,0.22)" stroke="#FFFFFF" stroke-width="5"/>`;
      case 'quepe_policia':
        return `
          <path d="M58,48 L66,24 L134,24 L142,48 Z" fill="#1D3557" stroke="#0F1F38" stroke-width="2.5"/>
          <rect x="54" y="46" width="92" height="10" rx="5" fill="#111"/>
          <text x="100" y="41" text-anchor="middle" font-size="14" fill="#FFD166">★</text>`;
      case 'bone':
        return `<path d="M56,52 C56,28 144,28 144,52 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/><path d="M52,51 L154,51 Q158,58 140,60 L54,58 Z" fill="${d}"/>`;
      case 'tiara_gatinho':
        return `<path d="M64,46 L72,18 L88,36 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/><path d="M136,46 L128,18 L112,36 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/><path d="M64,48 Q100,34 136,48" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
      case 'gorro':
        return `<path d="M56,56 C56,22 144,22 144,56 Z" fill="${color}" stroke="${d}" stroke-width="2.5"/><rect x="52" y="48" width="96" height="14" rx="7" fill="${d}"/><circle cx="100" cy="20" r="10" fill="#FFFFFF" stroke="${d}" stroke-width="2"/>`;
      case 'chapeu_chef':
        return `<g fill="#FFFFFF" stroke="#C5CED8" stroke-width="2.5"><circle cx="76" cy="28" r="15"/><circle cx="100" cy="20" r="18"/><circle cx="124" cy="28" r="15"/><rect x="64" y="34" width="72" height="18" rx="6"/></g>`;
      default:
        return '';
    }
  }

  function renderAccessory(accId, color) {
    if (!accId || accId === 'none') return '';
    const d = darken(color, 30);
    switch (accId) {
      case 'oculos_redondo':
        return `<g fill="rgba(255,255,255,0.22)" stroke="${color}" stroke-width="3.8"><circle cx="81" cy="83" r="13"/><circle cx="119" cy="83" r="13"/><line x1="94" y1="83" x2="106" y2="83"/></g>`;
      case 'oculos_sol':
        return `<g fill="#2D2645" stroke="${color}" stroke-width="3.5"><rect x="66" y="72" width="29" height="20" rx="8"/><rect x="105" y="72" width="29" height="20" rx="8"/><line x1="95" y1="80" x2="105" y2="80"/></g>`;
      case 'oculos_estrela':
        return `<g fill="#F7B731" stroke="#2B2438" stroke-width="2.2"><text x="81" y="92" text-anchor="middle" font-size="28">★</text><text x="119" y="92" text-anchor="middle" font-size="28">★</text><line x1="92" y1="82" x2="108" y2="82" stroke="#2B2438" stroke-width="3"/></g>`;
      case 'oculos_coracao':
        return `<g fill="#F25C78" stroke="#2B2438" stroke-width="2.2"><text x="81" y="92" text-anchor="middle" font-size="26">♥</text><text x="119" y="92" text-anchor="middle" font-size="26">♥</text><line x1="92" y1="82" x2="108" y2="82" stroke="#2B2438" stroke-width="3"/></g>`;
      case 'fone_ouvido':
        return `
          <path d="M52,82 C52,22 148,22 148,82" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
          <rect x="42" y="68" width="16" height="30" rx="8" fill="${color}" stroke="#2B2438" stroke-width="2.5"/>
          <rect x="142" y="68" width="16" height="30" rx="8" fill="${color}" stroke="#2B2438" stroke-width="2.5"/>`;
      case 'colar_perola':
        return `<g fill="${color}" stroke="#D8DCE6" stroke-width="1.2"><circle cx="82" cy="128" r="4"/><circle cx="91" cy="133" r="4"/><circle cx="100" cy="135" r="4.5"/><circle cx="109" cy="133" r="4"/><circle cx="118" cy="128" r="4"/></g>`;
      case 'cachecol':
        return `<rect x="74" y="116" width="52" height="16" rx="8" fill="${color}" stroke="${d}" stroke-width="2.5"/><rect x="108" y="128" width="14" height="30" rx="5" fill="${color}" stroke="${d}" stroke-width="2.5"/>`;
      case 'estetoscopio':
        return `<path d="M84,122 C76,144 82,162 100,162 C118,162 124,144 116,122" fill="none" stroke="#3B8EDB" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="164" r="7" fill="#CFD8DC" stroke="#455A64" stroke-width="2.5"/>`;
      case 'bolsa':
        return `<line x1="78" y1="126" x2="132" y2="174" stroke="${d}" stroke-width="3.5"/><rect x="122" y="168" width="24" height="22" rx="6" fill="${color}" stroke="${d}" stroke-width="2.5"/><circle cx="134" cy="177" r="3" fill="#FFFFFF"/>`;
      case 'mochila':
        return `<path d="M76,126 L76,162 M124,126 L124,162" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
      default:
        return '';
    }
  }

  function renderHandItem(itemId) {
    if (!itemId || itemId === 'none') return '';
    const item = window.Jogo.Data.HAND_ITEMS.find((i) => i.id === itemId);
    if (!item || !item.emoji) return '';
    return `<text x="152" y="170" text-anchor="middle" font-size="34">${item.emoji}</text>`;
  }

  function renderPet(petId) {
    if (!petId || petId === 'none') return '';
    const ink = '#2B2438';
    let petArt = '';
    if (petId === 'cachorrinho') {
      petArt = `
        <ellipse cx="-12" cy="-2" rx="6" ry="11" fill="#8C542B" stroke="${ink}" stroke-width="2" transform="rotate(14 -12 -2)"/>
        <ellipse cx="12" cy="-2" rx="6" ry="11" fill="#8C542B" stroke="${ink}" stroke-width="2" transform="rotate(-14 12 -2)"/>
        <ellipse cx="0" cy="14" rx="13" ry="10" fill="#D99B66" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="13" fill="#E3AD7A" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="-4.5" cy="-1" r="2.1" fill="${ink}"/><circle cx="4.5" cy="-1" r="2.1" fill="${ink}"/>
        <ellipse cx="0" cy="3.5" rx="3" ry="2.2" fill="${ink}"/>`;
    } else if (petId === 'gatinho') {
      petArt = `
        <polygon points="-12,-6 -9,-19 -1,-10" fill="#FFB347" stroke="${ink}" stroke-width="2.2"/>
        <polygon points="12,-6 9,-19 1,-10" fill="#FFB347" stroke="${ink}" stroke-width="2.2"/>
        <ellipse cx="0" cy="14" rx="12" ry="10" fill="#FFB347" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="12.5" fill="#FFC46B" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="-4.5" cy="-1" r="2" fill="${ink}"/><circle cx="4.5" cy="-1" r="2" fill="${ink}"/>
        <polygon points="-2.5,2.5 2.5,2.5 0,5" fill="#F25C78"/>`;
    } else if (petId === 'coelhinho') {
      petArt = `
        <ellipse cx="-5" cy="-18" rx="4.5" ry="12" fill="#FFFFFF" stroke="${ink}" stroke-width="2"/>
        <ellipse cx="5" cy="-18" rx="4.5" ry="12" fill="#FFFFFF" stroke="${ink}" stroke-width="2"/>
        <ellipse cx="0" cy="14" rx="12" ry="10" fill="#FFFFFF" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="12.5" fill="#FFFFFF" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="-4.5" cy="-1" r="2" fill="${ink}"/><circle cx="4.5" cy="-1" r="2" fill="${ink}"/>
        <circle cx="0" cy="3" r="2.2" fill="#FF8FA3"/>`;
    } else if (petId === 'passarinho') {
      petArt = `
        <ellipse cx="0" cy="8" rx="13" ry="11" fill="#4CC9F0" stroke="${ink}" stroke-width="2.2"/>
        <ellipse cx="0" cy="11" rx="8" ry="6" fill="#FFF8EE"/>
        <circle cx="-4.5" cy="4" r="2" fill="${ink}"/><circle cx="4.5" cy="4" r="2" fill="${ink}"/>
        <polygon points="-3,7 3,7 0,11" fill="#F7B731" stroke="${ink}" stroke-width="1.6"/>`;
    } else if (petId === 'unicornio') {
      petArt = `
        <polygon points="-3,-11 0,-24 3,-11" fill="#F7B731" stroke="${ink}" stroke-width="1.8"/>
        <ellipse cx="0" cy="14" rx="13" ry="10" fill="#F8ECFF" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="12.5" fill="#FFFFFF" stroke="${ink}" stroke-width="2.2"/>
        <path d="M-8,-10 Q0,-16 8,-8" fill="none" stroke="#F25C78" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-4.5" cy="0" r="2" fill="${ink}"/><circle cx="4.5" cy="0" r="2" fill="${ink}"/>`;
    } else if (petId === 'pandinha') {
      petArt = `
        <circle cx="-10" cy="-10" r="5" fill="${ink}"/><circle cx="10" cy="-10" r="5" fill="${ink}"/>
        <ellipse cx="0" cy="14" rx="13" ry="10" fill="#FFFFFF" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="12.5" fill="#FFFFFF" stroke="${ink}" stroke-width="2.2"/>
        <ellipse cx="-5" cy="0" rx="3.8" ry="4.5" fill="${ink}"/><ellipse cx="5" cy="0" rx="3.8" ry="4.5" fill="${ink}"/>
        <circle cx="-4.5" cy="-0.5" r="1.3" fill="#FFF"/><circle cx="5.5" cy="-0.5" r="1.3" fill="#FFF"/>
        <ellipse cx="0" cy="4.5" rx="2.5" ry="1.8" fill="${ink}"/>`;
    } else if (petId === 'dragaozinho') {
      petArt = `
        <polygon points="-14,6 -24,-4 -10,-2" fill="#F7B731" stroke="${ink}" stroke-width="1.8"/>
        <polygon points="14,6 24,-4 10,-2" fill="#F7B731" stroke="${ink}" stroke-width="1.8"/>
        <ellipse cx="0" cy="14" rx="13" ry="10" fill="#3DB884" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="0" cy="0" r="12.5" fill="#52D19C" stroke="${ink}" stroke-width="2.2"/>
        <circle cx="-4.5" cy="-1" r="2.2" fill="${ink}"/><circle cx="4.5" cy="-1" r="2.2" fill="${ink}"/>
        <polygon points="-6,-11 -3,-18 0,-12" fill="#F7B731" stroke="${ink}" stroke-width="1.5"/>
        <polygon points="0,-12 3,-18 6,-11" fill="#F7B731" stroke="${ink}" stroke-width="1.5"/>`;
    } else {
      return '';
    }
    return `
      <g class="pet-buddy" transform="translate(162, 224)">
        <ellipse cx="0" cy="24" rx="16" ry="5" fill="rgba(43,36,56,0.16)"/>
        ${petArt}
      </g>`;
  }

  function renderCharacterSVG(char, options) {
    const opts = options || {};
    const uid = uidCounter++;
    const skin = findColor(window.Jogo.Data.SKIN_TONES, char.skin);
    const hairObj = findColor(window.Jogo.Data.HAIR_COLORS, char.hairColor);
    const eye = findColor(window.Jogo.Data.EYE_COLORS, char.eyeColor);
    const o = char.outfit || {};
    const hasDress = o.dress && o.dress !== 'none';

    const hairInfo = buildHairDef(uid, hairObj);
    const topPat = buildPatternDefs(`t${uid}`, o.topColor || '#FF6B9D', o.topPattern);
    const dressPat = buildPatternDefs(`d${uid}`, o.dressColor || '#FF5E9C', o.dressPattern);
    const defs = `${hairInfo.def}${topPat.def}${dressPat.def}`;

    const viewBox = opts.avatarOnly ? '30 6 140 128' : '12 2 184 258';
    const bandaidSvg = char.bandaid
      ? `<g transform="translate(124, 96) rotate(-18)"><rect x="-10" y="-4" width="20" height="8" rx="3" fill="#FFD7A8" stroke="#D99B66" stroke-width="1.4"/><rect x="-3" y="-3" width="6" height="6" fill="#FFF3E0"/></g>`
      : '';

    const bodyAndClothes = opts.avatarOnly
      ? ''
      : `
        <ellipse cx="100" cy="251" rx="34" ry="7" fill="rgba(43,36,56,0.16)"/>
        <rect x="91" y="110" width="18" height="20" rx="6" fill="${skin.shade}"/>
        <rect x="73" y="186" width="16" height="54" rx="8" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <rect x="111" y="186" width="16" height="54" rx="8" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <rect x="46" y="146" width="15" height="36" rx="7.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2" transform="rotate(24 53 164)"/>
        <rect x="139" y="146" width="15" height="36" rx="7.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2" transform="rotate(-24 147 164)"/>
        ${renderShoes(o.shoes, o.shoesColor || '#FF6B6B')}
        ${hasDress ? renderDress(o.dress, dressPat.fill, o.dressColor || '#FF5E9C') : `${renderBottom(o.bottom, o.bottomColor || '#3B82C4')}${renderTop(o.top, topPat.fill, o.topColor || '#FF6B9D')}`}
      `;

    return `
      <svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${char.name}">
        ${defs ? `<defs>${defs}</defs>` : ''}
        ${opts.avatarOnly ? '' : renderBackAccessory(o.accessory, o.accessoryColor || '#FFD166')}
        ${renderBackHair(char.hairStyle, hairInfo.fill, hairInfo.stroke)}
        ${bodyAndClothes}
        <circle cx="57" cy="84" r="9.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <circle cx="143" cy="84" r="9.5" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2"/>
        <ellipse cx="100" cy="76" rx="43" ry="44" fill="${skin.color}" stroke="${skin.shade}" stroke-width="2.5"/>
        ${renderEyes(char.expression, eye.color)}
        ${bandaidSvg}
        ${renderFrontHair(char.hairStyle, hairInfo.fill, hairInfo.stroke)}
        ${renderAccessory(o.accessory, o.accessoryColor || '#6C5CE7')}
        ${renderHat(o.hat, o.hatColor || '#FFD166')}
        ${opts.avatarOnly ? '' : renderHandItem(o.handItem)}
        ${opts.avatarOnly ? '' : renderPet(char.pet)}
      </svg>`;
  }

  function renderItemPreviewSVG(cat, itemId, color) {
    if (!itemId || itemId === 'none') {
      return `<svg viewBox="0 0 60 60" class="cloth-thumb-svg"><circle cx="30" cy="30" r="18" fill="none" stroke="#B8AFC8" stroke-width="3" stroke-dasharray="4 4"/><line x1="18" y1="18" x2="42" y2="42" stroke="#B8AFC8" stroke-width="3"/></svg>`;
    }
    const col = color || '#F25C78';
    let art = '';
    let vb = '42 118 116 74';
    if (cat === 'tops') {
      art = renderTop(itemId, col, col);
      vb = '44 120 112 66';
    } else if (cat === 'bottoms') {
      art = renderBottom(itemId, col);
      vb = '48 172 104 70';
    } else if (cat === 'dresses') {
      art = renderDress(itemId, col, col);
      vb = '40 120 120 132';
    } else if (cat === 'shoes') {
      art = renderShoes(itemId, col);
      vb = '58 214 84 42';
    } else if (cat === 'hats') {
      art = renderHat(itemId, col);
      vb = '44 2 112 66';
    } else if (cat === 'accessories') {
      const back = renderBackAccessory(itemId, col);
      const front = renderAccessory(itemId, col);
      art = `${back}${front}`;
      vb = back ? '14 100 172 142' : '40 24 120 172';
    }
    return `<svg viewBox="${vb}" class="cloth-thumb-svg" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
  }

  window.Jogo.Renderer = { renderCharacterSVG, renderItemPreviewSVG };
})();
