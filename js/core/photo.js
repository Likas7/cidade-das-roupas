/* Cidade das Roupas — Modo Espelho / Foto com Molduras e Figurinhas (Download PNG local!) */
window.Jogo = window.Jogo || {};

(function () {
  const FRAMES = [
    { id: 'coracoes', label: '💖 Corações', border: '#FF5E9C', bg: '#FFF0F6', corners: ['💖', '💕', '💗', '💖'] },
    { id: 'estrelas', label: '⭐ Estrelas', border: '#FFD166', bg: '#FFFBEB', corners: ['⭐', '✨', '🌟', '⭐'] },
    { id: 'arcoiris', label: '🌈 Arco-íris', border: '#2EC4B6', bg: '#E6FCF9', corners: ['🌈', '🦋', '🌸', '☀️'] },
    { id: 'chique', label: '👑 Chique', border: '#7C4DFF', bg: '#F5F0FF', corners: ['👑', '✨', '💎', '👑'] },
  ];

  const STICKERS = ['💖', '⭐', '🦋', '👑', '🌈', '✨', '🎀', '🌸'];

  function openPhotoModal(title, chars) {
    const existing = document.getElementById('photo-modal');
    if (existing) existing.remove();

    let activeFrame = FRAMES[0];
    let placedStickers = [];

    const modal = document.createElement('div');
    modal.id = 'photo-modal';
    modal.className = 'modal-backdrop';

    function renderModal() {
      const charRow = chars
        .slice(0, 5)
        .map(
          (ch) => `
          <div class="photo-char-slot">
            ${window.Jogo.Renderer.renderCharacterSVG(ch)}
            <span class="photo-char-name">${ch.name}</span>
          </div>`
        )
        .join('');

      const stickersHtml = placedStickers
        .map((s) => `<span class="photo-sticker" style="left:${s.x}%;top:${s.y}%;">${s.emoji}</span>`)
        .join('');

      modal.innerHTML = `
        <div class="modal-card pop-in">
          <div class="modal-header">
            <span>📸 Estúdio de Foto</span>
            <button class="btn btn-icon" id="photo-close">✕</button>
          </div>

          <div class="photo-frame" id="photo-capture-area" style="border-color:${activeFrame.border};background:${activeFrame.bg};">
            <span class="frame-corner c-tl">${activeFrame.corners[0]}</span>
            <span class="frame-corner c-tr">${activeFrame.corners[1]}</span>
            <span class="frame-corner c-bl">${activeFrame.corners[2]}</span>
            <span class="frame-corner c-br">${activeFrame.corners[3]}</span>
            <div class="photo-title-ribbon">${title}</div>
            <div class="photo-chars-row">${charRow}</div>
            ${stickersHtml}
          </div>

          <div class="photo-controls">
            <div class="photo-row">
              ${FRAMES.map(
                (f) => `<button class="item-chip ${f.id === activeFrame.id ? 'active' : ''}" data-frame="${f.id}">${f.label}</button>`
              ).join('')}
            </div>
            <div class="photo-row">
              <span style="font-weight:800;font-size:0.85rem;">Figurinhas:</span>
              ${STICKERS.map((st) => `<button class="item-chip" data-sticker="${st}">${st}</button>`).join('')}
              <button class="item-chip" id="photo-clear-stickers">🧹</button>
            </div>
            <div class="photo-row" style="justify-content:center;">
              <button class="btn btn-primary" id="photo-snap">📸 Tirar e Salvar Foto!</button>
            </div>
          </div>
        </div>
      `;

      modal.querySelector('#photo-close').addEventListener('click', () => modal.remove());
      modal.querySelectorAll('[data-frame]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFrame = FRAMES.find((f) => f.id === btn.dataset.frame) || FRAMES[0];
          window.Jogo.Audio.pop();
          renderModal();
        });
      });

      modal.querySelectorAll('[data-sticker]').forEach((btn) => {
        btn.addEventListener('click', () => {
          placedStickers.push({
            emoji: btn.dataset.sticker,
            x: 15 + Math.random() * 70,
            y: 18 + Math.random() * 62,
          });
          window.Jogo.Audio.pop();
          renderModal();
        });
      });

      modal.querySelector('#photo-clear-stickers').addEventListener('click', () => {
        placedStickers = [];
        window.Jogo.Audio.toggle();
        renderModal();
      });

      modal.querySelector('#photo-snap').addEventListener('click', () => {
        window.Jogo.Audio.camera();
        window.Jogo.Effects.confetti();
        savePhotoPNG(title, chars, activeFrame, placedStickers);
        if (window.Jogo.App) window.Jogo.App.toast('Foto salva! 📸✨');
      });
    }

    renderModal();
    document.body.appendChild(modal);
  }

  function savePhotoPNG(title, chars, frame, stickers) {
    const W = 900;
    const H = 620;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = frame.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = frame.border;
    ctx.lineWidth = 24;
    ctx.strokeRect(12, 12, W - 24, H - 24);

    ctx.fillStyle = '#2D2645';
    ctx.font = 'bold 34px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, W / 2, 74);

    ctx.font = '46px serif';
    ctx.fillText(frame.corners[0], 54, 72);
    ctx.fillText(frame.corners[1], W - 54, 72);
    ctx.fillText(frame.corners[2], 54, H - 36);
    ctx.fillText(frame.corners[3], W - 54, H - 36);

    const list = chars.slice(0, 5);
    const promises = list.map((ch, idx) => {
      return new Promise((resolve) => {
        const svgStr = window.Jogo.Renderer.renderCharacterSVG(ch);
        const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const slotW = (W - 120) / list.length;
          const x = 60 + idx * slotW + slotW / 2 - 115;
          ctx.drawImage(img, x, 130, 230, 320);
          ctx.fillStyle = '#2D2645';
          ctx.font = 'bold 26px "Trebuchet MS", sans-serif';
          ctx.fillText(ch.name, x + 115, 488);
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        img.src = url;
      });
    });

    Promise.all(promises).then(() => {
      ctx.font = '44px serif';
      stickers.forEach((s) => {
        ctx.fillText(s.emoji, (s.x / 100) * W, (s.y / 100) * H);
      });
      const link = document.createElement('a');
      link.download = 'foto-cidade-das-roupas.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  window.Jogo.Photo = { open: openPhotoModal };
})();
