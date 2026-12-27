/* Cidade das Roupas — Mapa da Cidade com Fachadas Ilustradas em SVG (Estilo Livro Ilustrado) */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const INK = '#2B2438';

  function renderBuildingSVG(place) {
    const c = place.color;
    const r = place.roofColor;

    // Casas 1, 2, 3 — telhado triangular, chaminé, janelas e porta arqueada
    if (place.theme === 'casa1' || place.theme === 'casa2' || place.theme === 'casa3') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="102" y="16" width="16" height="28" rx="3" fill="${r}" stroke="${INK}" stroke-width="3"/>
          <rect x="24" y="52" width="102" height="66" rx="8" fill="${c}" stroke="${INK}" stroke-width="3.2"/>
          <polygon points="12,56 75,12 138,56" fill="${r}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M62,118 L62,84 A13,13 0 0,1 88,84 L88,118 Z" fill="#FFF8EE" stroke="${INK}" stroke-width="3"/>
          <circle cx="82" cy="100" r="2.8" fill="${INK}"/>
          <rect x="34" y="68" width="20" height="20" rx="5" fill="#DFF4FF" stroke="${INK}" stroke-width="2.6"/>
          <rect x="96" y="68" width="20" height="20" rx="5" fill="#DFF4FF" stroke="${INK}" stroke-width="2.6"/>
          <line x1="44" y1="68" x2="44" y2="88" stroke="${INK}" stroke-width="2"/>
          <line x1="106" y1="68" x2="106" y2="88" stroke="${INK}" stroke-width="2"/>
          <circle cx="75" cy="37" r="9" fill="#FFF8EE" stroke="${INK}" stroke-width="2.6"/>
        </svg>`;
    }

    // Médicos 1 e 2 — clínica branca com teto colorido e cruz vermelha
    if (place.theme === 'medico1' || place.theme === 'medico2') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="38" width="110" height="80" rx="10" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
          <rect x="16" y="30" width="118" height="16" rx="7" fill="${r}" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="75" cy="24" r="17" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>
          <rect x="71" y="13" width="8" height="22" rx="2" fill="#E63946"/>
          <rect x="64" y="20" width="22" height="8" rx="2" fill="#E63946"/>
          <rect x="60" y="78" width="30" height="40" rx="6" fill="#D8F3FF" stroke="${INK}" stroke-width="2.8"/>
          <line x1="75" y1="78" x2="75" y2="118" stroke="${INK}" stroke-width="2.4"/>
          <rect x="30" y="58" width="20" height="22" rx="4" fill="#E6FAF7" stroke="${INK}" stroke-width="2.4"/>
          <rect x="100" y="58" width="20" height="22" rx="4" fill="#E6FAF7" stroke="${INK}" stroke-width="2.4"/>
        </svg>`;
    }

    // Restaurante Chique — toldo listrado, fachada creme e coroa dourada
    if (place.theme === 'restaurante') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="36" width="114" height="82" rx="10" fill="#FFF3E4" stroke="${INK}" stroke-width="3.2"/>
          <rect x="14" y="26" width="122" height="18" rx="6" fill="#9B2226" stroke="${INK}" stroke-width="3.2"/>
          <path d="M18,44 L132,44 L126,60 L24,60 Z" fill="#E63946" stroke="${INK}" stroke-width="2.8"/>
          <path d="M38,44 L36,60 M58,44 L57,60 M75,44 L75,60 M92,44 L93,60 M112,44 L114,60" stroke="#FFF8EE" stroke-width="5"/>
          <path d="M63,118 L63,80 A12,12 0 0,1 87,80 L87,118 Z" fill="#9B2226" stroke="${INK}" stroke-width="2.8"/>
          <rect x="28" y="72" width="26" height="26" rx="6" fill="#FFE8A3" stroke="${INK}" stroke-width="2.6"/>
          <rect x="96" y="72" width="26" height="26" rx="6" fill="#FFE8A3" stroke="${INK}" stroke-width="2.6"/>
          <polygon points="62,26 67,12 75,20 83,12 88,26" fill="#F7B731" stroke="${INK}" stroke-width="2.5"/>
        </svg>`;
    }

    // Cinema — letreiro luminoso retrô
    if (place.theme === 'cinema') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="32" width="114" height="86" rx="10" fill="#4B4EAB" stroke="${INK}" stroke-width="3.2"/>
          <rect x="26" y="18" width="98" height="28" rx="8" fill="#F7B731" stroke="${INK}" stroke-width="3"/>
          <rect x="34" y="25" width="82" height="14" rx="4" fill="#FFF8EE"/>
          <circle cx="32" cy="22" r="2.5" fill="#FFF"/><circle cx="75" cy="21" r="2.5" fill="#FFF"/><circle cx="118" cy="22" r="2.5" fill="#FFF"/>
          <rect x="54" y="76" width="42" height="42" rx="6" fill="#E63946" stroke="${INK}" stroke-width="2.8"/>
          <rect x="28" y="60" width="18" height="28" rx="4" fill="#FFD166" stroke="${INK}" stroke-width="2.4"/>
          <rect x="104" y="60" width="18" height="28" rx="4" fill="#FFD166" stroke="${INK}" stroke-width="2.4"/>
        </svg>`;
    }

    // Parque — árvore frondosa e balanço
    if (place.theme === 'parque') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="75" cy="112" rx="62" ry="11" fill="#52B788" stroke="${INK}" stroke-width="2.8"/>
          <rect x="36" y="66" width="16" height="44" rx="5" fill="#9C6644" stroke="${INK}" stroke-width="3"/>
          <circle cx="44" cy="48" r="26" fill="#3DB884" stroke="${INK}" stroke-width="3"/>
          <circle cx="28" cy="56" r="16" fill="#52B788" stroke="${INK}" stroke-width="2.8"/>
          <path d="M74,110 L88,48 L124,48 L136,110" fill="none" stroke="#E76F51" stroke-width="6" stroke-linecap="round"/>
          <line x1="98" y1="48" x2="98" y2="94" stroke="${INK}" stroke-width="2.5"/>
          <line x1="114" y1="48" x2="114" y2="94" stroke="${INK}" stroke-width="2.5"/>
          <rect x="92" y="92" width="28" height="8" rx="4" fill="#F7B731" stroke="${INK}" stroke-width="2.4"/>
        </svg>`;
    }

    // Praia — mar ondulado, areia e guarda-sol listrado
    if (place.theme === 'praia') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="72" width="122" height="26" rx="10" fill="#4CC9F0" stroke="${INK}" stroke-width="3"/>
          <ellipse cx="75" cy="108" rx="64" ry="14" fill="#FFE08A" stroke="${INK}" stroke-width="3"/>
          <circle cx="34" cy="34" r="16" fill="#F7B731" stroke="${INK}" stroke-width="3"/>
          <line x1="96" y1="46" x2="96" y2="106" stroke="#8C542B" stroke-width="5" stroke-linecap="round"/>
          <path d="M56,56 C56,28 136,28 136,56 Z" fill="#F25C78" stroke="${INK}" stroke-width="3"/>
          <path d="M76,56 C78,34 114,34 116,56 Z" fill="#FFF8EE" stroke="${INK}" stroke-width="2.6"/>
        </svg>`;
    }

    // Escola — prédio amarelo com torre do sino
    if (place.theme === 'escola') {
      return `
        <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
          <rect x="58" y="14" width="34" height="28" rx="5" fill="#F7B731" stroke="${INK}" stroke-width="3"/>
          <polygon points="52,18 75,4 98,18" fill="#E76F51" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="75" cy="27" r="7" fill="#FFF8EE" stroke="${INK}" stroke-width="2.4"/>
          <rect x="18" y="42" width="114" height="76" rx="8" fill="#F9C74F" stroke="${INK}" stroke-width="3.2"/>
          <rect x="60" y="76" width="30" height="42" rx="6" fill="#E76F51" stroke="${INK}" stroke-width="2.8"/>
          <rect x="28" y="56" width="22" height="24" rx="4" fill="#DFF4FF" stroke="${INK}" stroke-width="2.4"/>
          <rect x="100" y="56" width="22" height="24" rx="4" fill="#DFF4FF" stroke="${INK}" stroke-width="2.4"/>
        </svg>`;
    }

    // Lojas com toldo listrado (Depósito de Roupas, Sapatos, Brinquedos, Sorveteria, Pet Shop, Salão)
    const iconBadge = {
      roupas: `<path d="M64,26 L70,18 L80,18 L86,26 L82,30 L80,26 L80,38 L70,38 L70,26 L68,30 Z" fill="#FFF8EE" stroke="${INK}" stroke-width="2.2"/>`,
      sapatos: `<path d="M62,34 L66,22 L76,22 L80,30 L88,30 L88,36 L62,36 Z" fill="#FFF8EE" stroke="${INK}" stroke-width="2.2"/>`,
      brinquedos: `<circle cx="75" cy="28" r="10" fill="#FFF8EE" stroke="${INK}" stroke-width="2.2"/><circle cx="67" cy="20" r="4" fill="#FFF8EE" stroke="${INK}" stroke-width="2"/><circle cx="83" cy="20" r="4" fill="#FFF8EE" stroke="${INK}" stroke-width="2"/>`,
      sorveteria: `<polygon points="69,28 81,28 75,40" fill="#F4A261" stroke="${INK}" stroke-width="2"/><circle cx="75" cy="23" r="7" fill="#FFF8EE" stroke="${INK}" stroke-width="2"/>`,
      petshop: `<circle cx="75" cy="31" r="6" fill="#FFF8EE" stroke="${INK}" stroke-width="2"/><circle cx="67" cy="23" r="3" fill="#FFF8EE"/><circle cx="75" cy="20" r="3" fill="#FFF8EE"/><circle cx="83" cy="23" r="3" fill="#FFF8EE"/>`,
      salao: `<circle cx="75" cy="27" r="9" fill="#FFF8EE" stroke="${INK}" stroke-width="2.2"/><path d="M68,24 Q75,18 82,24" fill="none" stroke="${r}" stroke-width="3"/>`,
    }[place.theme] || '';

    return `
      <svg viewBox="0 0 150 124" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="38" width="110" height="80" rx="10" fill="${c}" stroke="${INK}" stroke-width="3.2"/>
        <rect x="46" y="10" width="58" height="32" rx="10" fill="${r}" stroke="${INK}" stroke-width="3"/>
        ${iconBadge}
        <path d="M16,42 L134,42 L128,60 L22,60 Z" fill="${r}" stroke="${INK}" stroke-width="3"/>
        <path d="M38,42 L36,60 M58,42 L57,60 M75,42 L75,60 M92,42 L93,60 M112,42 L114,60" stroke="#FFF8EE" stroke-width="5"/>
        <rect x="28" y="70" width="44" height="34" rx="7" fill="#FFF8EE" stroke="${INK}" stroke-width="2.8"/>
        <rect x="84" y="74" width="34" height="44" rx="6" fill="#DFF4FF" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="91" cy="96" r="2.6" fill="${INK}"/>
      </svg>`;
  }

  window.Jogo.Views.CityMap = {
    render(container, app) {
      const state = window.Jogo.State.data;
      const places = window.Jogo.Data.PLACES;

      const buildingsHtml = places
        .map((place) => {
          const count =
            place.type === 'wardrobe'
              ? 0
              : window.Jogo.State.getPlacements(place.id).length;
          const badge =
            count > 0 ? `<span class="building-count" title="Amigos aqui">${count}</span>` : '';
          return `
            <button
              class="map-building pop-in"
              data-place-id="${place.id}"
            >
              <div class="building-svg-wrap">
                ${renderBuildingSVG(place)}
                ${badge}
              </div>
              <div class="building-label">
                ${place.name}
                <span class="building-sub">${place.subtitle}</span>
              </div>
            </button>`;
        })
        .join('');

      container.innerHTML = `
        <div class="city-map time-${state.timeOfDay}">
          <svg class="city-rough-backdrop" id="city-rough-svg" viewBox="0 0 1200 760" preserveAspectRatio="none"></svg>
          <div class="map-hint">Escolha um dos ${places.length} lugares da cidade</div>
          <div class="map-buildings-layer">
            ${buildingsHtml}
          </div>
        </div>
      `;

      // Desenha colinas, nuvens e trilha de pedrinhas com traço orgânico Rough.js!
      const roughSvgEl = container.querySelector('#city-rough-svg');
      if (roughSvgEl && typeof window.rough !== 'undefined') {
        try {
          const rs = window.rough.svg(roughSvgEl);
          roughSvgEl.appendChild(rs.ellipse(190, 88, 130, 46, { fill: 'rgba(255,255,255,0.75)', fillStyle: 'solid', stroke: '#2B2438', strokeWidth: 1.8, roughness: 1.5 }));
          roughSvgEl.appendChild(rs.ellipse(980, 96, 150, 52, { fill: 'rgba(255,255,255,0.72)', fillStyle: 'solid', stroke: '#2B2438', strokeWidth: 1.8, roughness: 1.5 }));
          roughSvgEl.appendChild(rs.curve([[60, 290], [420, 265], [790, 300], [1140, 278]], { stroke: '#E9DFC8', strokeWidth: 26, roughness: 1.8 }));
          roughSvgEl.appendChild(rs.curve([[80, 520], [460, 545], [820, 512], [1120, 535]], { stroke: '#E9DFC8', strokeWidth: 26, roughness: 1.8 }));
        } catch (e) {}
      }

      container.querySelectorAll('.map-building').forEach((btn) => {
        btn.addEventListener('click', () => {
          app.goToPlace(btn.dataset.placeId);
        });
      });
    },
  };
})();
