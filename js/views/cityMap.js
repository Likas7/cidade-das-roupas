/* Cidade das Roupas — Mapa Interativo com os 9 Lugares */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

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
            style="left:${place.mapPos.x}%; top:${place.mapPos.y}%; --b-color:${place.color}; --r-color:${place.roofColor};"
          >
            <div class="building-card">
              <div class="building-roof"></div>
              <span class="building-emoji">${place.emoji}</span>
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
        <div class="cloud-deco" style="width:110px;height:36px;top:9%;left:8%;"></div>
        <div class="cloud-deco" style="width:140px;height:42px;top:12%;left:68%;animation-delay:-2s;"></div>
        <div class="cloud-deco" style="width:90px;height:30px;top:7%;left:42%;animation-delay:-3.5s;"></div>

        <svg class="city-roads" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <!-- Estrada principal -->
          <path d="M 40 270 Q 500 245 960 270" fill="none" stroke="#E5DEC9" stroke-width="46" stroke-linecap="round"/>
          <path d="M 40 270 Q 500 245 960 270" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="18 18" opacity="0.8"/>
          <!-- Estrada de baixo -->
          <path d="M 80 430 Q 500 455 920 420" fill="none" stroke="#E5DEC9" stroke-width="40" stroke-linecap="round"/>
          <path d="M 80 430 Q 500 455 920 420" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="16 16" opacity="0.8"/>
          <!-- Ligação vertical no centro -->
          <path d="M 495 150 L 495 450" fill="none" stroke="#E5DEC9" stroke-width="34" stroke-linecap="round"/>
          <!-- Árvores fofas -->
          <g>
            <rect x="225" y="135" width="12" height="28" rx="4" fill="#8B5A2B"/>
            <circle cx="231" cy="122" r="24" fill="#3DA35D"/>
            <rect x="705" y="140" width="12" height="28" rx="4" fill="#8B5A2B"/>
            <circle cx="711" cy="127" r="23" fill="#46B868"/>
            <rect x="65" y="345" width="12" height="30" rx="4" fill="#8B5A2B"/>
            <circle cx="71" cy="332" r="24" fill="#3DA35D"/>
            <rect x="920" y="335" width="12" height="30" rx="4" fill="#8B5A2B"/>
            <circle cx="926" cy="322" r="25" fill="#46B868"/>
          </g>
        </svg>

        <div class="map-hint">Escolha um lugar para visitar! 👆</div>
        <div class="map-buildings-layer">
          ${buildingsHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('.map-building').forEach((btn) => {
      btn.addEventListener('click', () => {
        const placeId = btn.dataset.placeId;
        app.goToPlace(placeId);
      });
    });
  },
};
