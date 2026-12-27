/* Cidade das Roupas — Mapa Interativo com os 16 Lugares (Retrato, Paisagem e Desktop!) */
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
            style="--b-color:${place.color}; --r-color:${place.roofColor};"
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
        <div class="cloud-deco" style="width:110px;height:36px;top:6%;left:8%;"></div>
        <div class="cloud-deco" style="width:140px;height:42px;top:8%;left:68%;animation-delay:-2s;"></div>

        <div class="map-hint">Escolha um dos ${places.length} lugares para visitar! 👆</div>
        <div class="map-buildings-layer">
          ${buildingsHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('.map-building').forEach((btn) => {
      btn.addEventListener('click', () => {
        app.goToPlace(btn.dataset.placeId);
      });
    });
  },
};
