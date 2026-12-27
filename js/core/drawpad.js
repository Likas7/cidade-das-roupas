/* Cidade das Roupas — Quadro de Desenho Livre com Cores, Pincel Arco-íris e Figurinhas! */
window.Jogo = window.Jogo || {};

(function () {
  const BRUSH_COLORS = ['#2B2438', '#F25C78', '#FF9F1C', '#F7B731', '#3DB884', '#4DA6FF', '#7D5FFF', 'rainbow'];
  const STAMPS = ['⭐', '💖', '🦋', '🌸', '🌈', '👑'];

  function openDrawPad() {
    const old = document.getElementById('draw-modal');
    if (old) old.remove();

    let color = '#F25C78';
    let stamp = null;
    let hue = 0;
    let drawing = false;

    const modal = document.createElement('div');
    modal.id = 'draw-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card pop-in">
        <div class="modal-header">
          <span>🖍️ Quadro de Desenho</span>
          <button class="btn btn-icon" id="draw-close">✕</button>
        </div>

        <canvas id="draw-canvas" class="draw-canvas" width="600" height="360"></canvas>

        <div class="photo-row" id="draw-colors">
          ${BRUSH_COLORS.map((c) => {
            const bg = c === 'rainbow' ? 'linear-gradient(135deg,#F25C78,#F7B731,#3DB884,#4DA6FF,#7D5FFF)' : c;
            return `<button class="color-swatch ${c === color ? 'active' : ''}" data-dcol="${c}" style="background:${bg};width:34px;height:34px;"></button>`;
          }).join('')}
        </div>

        <div class="photo-row">
          <span style="font-weight:700;font-size:0.85rem;">Carimbos:</span>
          ${STAMPS.map((st) => `<button class="item-chip" data-dstamp="${st}">${st}</button>`).join('')}
          <button class="item-chip" id="draw-clear">🧹 Limpar</button>
          <button class="btn btn-teal" id="draw-save" style="margin-left:auto;padding:6px 12px;">💾 Salvar</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const canvas = modal.querySelector('#draw-canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 8;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const pos = getPos(e);
      if (stamp) {
        ctx.font = '44px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(stamp, pos.x, pos.y);
        window.Jogo.Audio.pop();
        return;
      }
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const pos = getPos(e);
      if (color === 'rainbow') {
        hue = (hue + 6) % 360;
        ctx.strokeStyle = `hsl(${hue}, 88%, 55%)`;
      } else {
        ctx.strokeStyle = color;
      }
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    });

    canvas.addEventListener('pointerup', () => {
      drawing = false;
    });

    modal.querySelector('#draw-close').addEventListener('click', () => modal.remove());

    modal.querySelectorAll('[data-dcol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        color = btn.dataset.dcol;
        stamp = null;
        modal.querySelectorAll('[data-dcol]').forEach((b) => b.classList.remove('active'));
        modal.querySelectorAll('[data-dstamp]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        window.Jogo.Audio.pop();
      });
    });

    modal.querySelectorAll('[data-dstamp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stamp = stamp === btn.dataset.dstamp ? null : btn.dataset.dstamp;
        modal.querySelectorAll('[data-dstamp]').forEach((b) => b.classList.remove('active'));
        if (stamp) btn.classList.add('active');
        window.Jogo.Audio.pop();
      });
    });

    modal.querySelector('#draw-clear').addEventListener('click', () => {
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      window.Jogo.Audio.toggle();
    });

    modal.querySelector('#draw-save').addEventListener('click', () => {
      window.Jogo.Audio.sparkle();
      window.Jogo.Effects.confetti();
      const link = document.createElement('a');
      link.download = 'desenho-cidade-das-roupas.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      if (window.Jogo.App) window.Jogo.App.toast('Desenho salvo! 🖍️✨');
    });
  }

  window.Jogo.DrawPad = { open: openDrawPad };
})();
