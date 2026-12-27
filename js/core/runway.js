/* Cidade das Roupas — Passarela / Desfile de Moda! */
window.Jogo = window.Jogo || {};

(function () {
  function openRunway() {
    const old = document.getElementById('runway-modal');
    if (old) old.remove();

    const chars = window.Jogo.State.data.characters;
    let idx = 0;

    const modal = document.createElement('div');
    modal.id = 'runway-modal';
    modal.className = 'modal-backdrop';

    function render() {
      const ch = chars[idx % chars.length];
      modal.innerHTML = `
        <div class="modal-card pop-in">
          <div class="modal-header">
            <span>💃 Desfile de Moda da Cidade</span>
            <button class="btn btn-icon" id="runway-close">✕</button>
          </div>

          <div class="runway-stage">
            <div class="runway-lights">✨ 💡 ✨ 💡 ✨</div>
            <div class="runway-spotlight"></div>
            <div class="runway-model pop-in" id="runway-model">
              ${window.Jogo.Renderer.renderCharacterSVG(ch)}
            </div>
            <div class="runway-carpet">
              <strong>🌟 ${ch.name} (${idx + 1}/${chars.length}) 🌟</strong>
            </div>
          </div>

          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-yellow" id="runway-clap">👏 Aplaudir!</button>
            <button class="btn btn-primary" id="runway-next">➡️ Próximo Modelo</button>
            <button class="btn btn-teal" id="runway-photo">📸 Foto do Desfile</button>
          </div>
        </div>
      `;

      modal.querySelector('#runway-close').addEventListener('click', () => modal.remove());

      modal.querySelector('#runway-clap').addEventListener('click', () => {
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.confetti();
        window.Jogo.Effects.hearts();
        const m = modal.querySelector('#runway-model');
        if (m) {
          m.classList.remove('bounce-once');
          void m.offsetWidth;
          m.classList.add('bounce-once');
        }
      });

      modal.querySelector('#runway-next').addEventListener('click', () => {
        idx = (idx + 1) % chars.length;
        window.Jogo.Audio.door();
        window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.45);
        render();
      });

      modal.querySelector('#runway-photo').addEventListener('click', () => {
        window.Jogo.Photo.open(`💃 Desfile — ${ch.name}`, [ch]);
      });
    }

    window.Jogo.Audio.sparkle();
    window.Jogo.Effects.confetti();
    render();
    document.body.appendChild(modal);
  }

  window.Jogo.Runway = { open: openRunway };
})();
