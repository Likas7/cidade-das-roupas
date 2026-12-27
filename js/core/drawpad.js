/* Cidade das Roupas — Estúdio de Desenho & Transformar Foto em Desenho para Colorir!
 * 100% local no navegador (nenhuma foto sai do celular/PC — privacidade total!).
 * Usa filtro Sobel + camada dupla de Canvas: a criança pinta à vontade por baixo e o contorno preto da foto NUNCA apaga!
 */
window.Jogo = window.Jogo || {};

(function () {
  const BRUSH_COLORS = [
    '#F25C78', '#FF9F1C', '#F7B731', '#3DB884',
    '#2EC4B6', '#4DA6FF', '#7D5FFF', '#C77DFF',
    '#F7CEAB', '#9C6644', '#2B2438', 'rainbow',
  ];
  const STAMPS = ['⭐', '💖', '🦋', '🌸', '🌈', '👑'];

  const TEMPLATES = [
    { id: 'none', label: 'Folha Branca' },
    { id: 'gatinho', label: 'Gatinho' },
    { id: 'castelo', label: 'Castelo' },
    { id: 'unicornio', label: 'Unicórnio' },
    { id: 'casinha', label: 'Casinha' },
  ];

  function hexToRgb(hex) {
    const c = hex.replace('#', '');
    const n = parseInt(c, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /* Converte qualquer Image/Video em contorno de livro de colorir (Sobel + dilatação suave) */
  function extractLineArt(sourceImg, width, height, sensitivity) {
    const tmp = document.createElement('canvas');
    tmp.width = width;
    tmp.height = height;
    const tctx = tmp.getContext('2d');
    tctx.fillStyle = '#FFFFFF';
    tctx.fillRect(0, 0, width, height);

    const sw = sourceImg.videoWidth || sourceImg.naturalWidth || sourceImg.width;
    const sh = sourceImg.videoHeight || sourceImg.naturalHeight || sourceImg.height;
    if (!sw || !sh) return tmp;

    const scale = Math.min(width / sw, height / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (width - dw) / 2;
    const dy = (height - dh) / 2;
    tctx.drawImage(sourceImg, dx, dy, dw, dh);

    const imgData = tctx.getImageData(0, 0, width, height);
    const src = imgData.data;
    const gray = new Float32Array(width * height);

    for (let i = 0, p = 0; i < src.length; i += 4, p++) {
      gray[p] = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
    }

    // Blur 3x3 rápido para tirar granulado da câmera do celular
    const blurred = new Float32Array(width * height);
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let sum = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            sum += gray[(y + ky) * width + (x + kx)];
          }
        }
        blurred[y * width + x] = sum / 9;
      }
    }

    // Sobel
    const edges = new Uint8Array(width * height);
    const thresh = sensitivity === 'forte' ? 38 : sensitivity === 'fino' ? 78 : 55;

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const tl = blurred[(y - 1) * width + (x - 1)];
        const tc = blurred[(y - 1) * width + x];
        const tr = blurred[(y - 1) * width + (x + 1)];
        const ml = blurred[y * width + (x - 1)];
        const mr = blurred[y * width + (x + 1)];
        const bl = blurred[(y + 1) * width + (x - 1)];
        const bc = blurred[(y + 1) * width + x];
        const br = blurred[(y + 1) * width + (x + 1)];

        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        const mag = Math.sqrt(gx * gx + gy * gy);
        if (mag > thresh) edges[y * width + x] = 1;
      }
    }

    // Engrossa levemente o traço para ficar gostoso de colorir e fechar áreas para o balde de tinta
    const outCanvas = document.createElement('canvas');
    outCanvas.width = width;
    outCanvas.height = height;
    const octx = outCanvas.getContext('2d');
    const outData = octx.createImageData(width, height);
    const dst = outData.data;

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = y * width + x;
        const hit =
          edges[idx] ||
          edges[idx - 1] ||
          edges[idx + 1] ||
          edges[idx - width] ||
          edges[idx + width];
        if (hit) {
          const o = idx * 4;
          dst[o] = 43;     // #2B2438
          dst[o + 1] = 36;
          dst[o + 2] = 56;
          dst[o + 3] = 255;
        }
      }
    }
    octx.putImageData(outData, 0, 0);
    return outCanvas;
  }

  /* Desenhos prontos com traço orgânico feito à mão via Rough.js (com fallback Canvas nativo) */
  function drawBuiltInTemplate(lctx, w, h, tplId) {
    lctx.clearRect(0, 0, w, h);
    if (tplId === 'none') return;

    if (typeof window.rough !== 'undefined') {
      const rc = window.rough.canvas(lctx.canvas);
      const opt = { stroke: '#2B2438', strokeWidth: 4.2, roughness: 1.35, bowing: 1.2 };
      if (tplId === 'gatinho') {
        rc.ellipse(320, 318, 150, 115, opt);
        rc.circle(320, 185, 165, opt);
        rc.polygon([[245, 128], [218, 62], [288, 106]], opt);
        rc.polygon([[395, 128], [422, 62], [352, 106]], opt);
        rc.circle(286, 178, 26, opt);
        rc.circle(354, 178, 26, opt);
        rc.polygon([[310, 204], [330, 204], [320, 218]], opt);
        rc.curve([[392, 328], [458, 325], [470, 255], [435, 238]], opt);
        rc.line(205, 195, 255, 202, opt);
        rc.line(205, 214, 255, 212, opt);
        rc.line(385, 202, 435, 195, opt);
        rc.line(385, 212, 435, 214, opt);
        return;
      }
      if (tplId === 'castelo') {
        rc.rectangle(200, 175, 240, 185, opt);
        rc.rectangle(142, 132, 58, 228, opt);
        rc.rectangle(440, 132, 58, 228, opt);
        rc.rectangle(275, 96, 90, 79, opt);
        rc.polygon([[134, 132], [171, 68], [208, 132]], opt);
        rc.polygon([[432, 132], [469, 68], [506, 132]], opt);
        rc.polygon([[265, 96], [320, 30], [375, 96]], opt);
        rc.rectangle(292, 268, 56, 92, opt);
        rc.circle(320, 136, 32, opt);
        rc.rectangle(228, 212, 36, 44, opt);
        rc.rectangle(376, 212, 36, 44, opt);
        return;
      }
      if (tplId === 'unicornio') {
        rc.arc(455, 355, 300, 300, Math.PI, 0, false, opt);
        rc.arc(455, 355, 245, 245, Math.PI, 0, false, opt);
        rc.arc(455, 355, 190, 190, Math.PI, 0, false, opt);
        rc.ellipse(258, 288, 172, 118, opt);
        rc.circle(192, 184, 102, opt);
        rc.polygon([[172, 136], [150, 52], [204, 134]], opt);
        rc.rectangle(195, 336, 26, 46, opt);
        rc.rectangle(292, 336, 26, 46, opt);
        rc.circle(176, 176, 16, opt);
        return;
      }
      if (tplId === 'casinha') {
        rc.rectangle(205, 178, 230, 182, opt);
        rc.polygon([[180, 178], [320, 74], [460, 178]], opt);
        rc.rectangle(292, 258, 56, 102, opt);
        rc.rectangle(230, 212, 46, 46, opt);
        rc.rectangle(364, 212, 46, 46, opt);
        rc.circle(105, 88, 64, opt);
        rc.rectangle(515, 252, 28, 108, opt);
        rc.circle(529, 205, 108, opt);
        return;
      }
    }

    lctx.save();
    lctx.strokeStyle = '#2B2438';
    lctx.lineWidth = 6;
    lctx.lineCap = 'round';
    lctx.lineJoin = 'round';

    if (tplId === 'gatinho') {
      // Cabeça e orelhas
      lctx.beginPath();
      lctx.moveTo(220, 145);
      lctx.lineTo(205, 70);
      lctx.lineTo(265, 110);
      lctx.quadraticCurveTo(320, 95, 375, 110);
      lctx.lineTo(435, 70);
      lctx.lineTo(420, 145);
      lctx.quadraticCurveTo(450, 215, 385, 250);
      lctx.quadraticCurveTo(320, 270, 255, 250);
      lctx.quadraticCurveTo(190, 215, 220, 145);
      lctx.closePath();
      lctx.stroke();
      // Corpo
      lctx.beginPath();
      lctx.ellipse(320, 318, 74, 58, 0, 0, Math.PI * 2);
      lctx.stroke();
      // Rabo
      lctx.beginPath();
      lctx.moveTo(392, 330);
      lctx.bezierCurveTo(470, 330, 480, 240, 435, 235);
      lctx.stroke();
      // Olhos e focinho
      lctx.beginPath();
      lctx.arc(282, 175, 14, 0, Math.PI * 2);
      lctx.moveTo(372, 175);
      lctx.arc(358, 175, 14, 0, Math.PI * 2);
      lctx.stroke();
      lctx.beginPath();
      lctx.moveTo(310, 200);
      lctx.lineTo(330, 200);
      lctx.lineTo(320, 214);
      lctx.closePath();
      lctx.stroke();
    } else if (tplId === 'castelo') {
      lctx.strokeRect(200, 170, 240, 185);
      lctx.strokeRect(145, 130, 55, 225);
      lctx.strokeRect(440, 130, 55, 225);
      lctx.strokeRect(275, 95, 90, 75);
      // Telhados
      [[138, 130, 172, 70, 208, 130], [432, 130, 468, 70, 502, 130], [265, 95, 320, 32, 375, 95]].forEach(([x1, y1, x2, y2, x3, y3]) => {
        lctx.beginPath();
        lctx.moveTo(x1, y1);
        lctx.lineTo(x2, y2);
        lctx.lineTo(x3, y3);
        lctx.closePath();
        lctx.stroke();
      });
      // Porta grande
      lctx.beginPath();
      lctx.moveTo(285, 355);
      lctx.lineTo(285, 265);
      lctx.arc(320, 265, 35, Math.PI, 0);
      lctx.lineTo(355, 355);
      lctx.closePath();
      lctx.stroke();
    } else if (tplId === 'unicornio') {
      // Arco-íris ao fundo
      [155, 130, 105].forEach((r) => {
        lctx.beginPath();
        lctx.arc(455, 355, r, Math.PI, 0);
        lctx.stroke();
      });
      // Cabeça e corpo fofo
      lctx.beginPath();
      lctx.ellipse(255, 290, 86, 60, 0, 0, Math.PI * 2);
      lctx.stroke();
      lctx.beginPath();
      lctx.arc(195, 185, 52, 0, Math.PI * 2);
      lctx.stroke();
      // Chifre mágico
      lctx.beginPath();
      lctx.moveTo(175, 138);
      lctx.lineTo(155, 58);
      lctx.lineTo(205, 134);
      lctx.closePath();
      lctx.stroke();
      // Pernas
      lctx.strokeRect(195, 336, 24, 46);
      lctx.strokeRect(290, 336, 24, 46);
    }
    lctx.restore();
  }

  /* Balde de tinta inteligente (respeita tanto a pintura quanto o contorno preto da foto!) */
  function floodFill(pctx, lctx, startX, startY, fillHex) {
    const w = pctx.canvas.width;
    const h = pctx.canvas.height;
    const sx = Math.floor(startX);
    const sy = Math.floor(startY);
    if (sx < 0 || sy < 0 || sx >= w || sy >= h) return;

    const pImg = pctx.getImageData(0, 0, w, h);
    const lImg = lctx.getImageData(0, 0, w, h);
    const pData = pImg.data;
    const lData = lImg.data;

    const startIdx = (sy * w + sx) * 4;
    // Se clicou exatamente em cima de uma linha preta, não preenche
    if (lData[startIdx + 3] > 140) return;

    const [fr, fg, fb] = hexToRgb(fillHex);
    const tr = pData[startIdx];
    const tg = pData[startIdx + 1];
    const tb = pData[startIdx + 2];
    if (Math.abs(tr - fr) < 6 && Math.abs(tg - fg) < 6 && Math.abs(tb - fb) < 6) return;

    const visited = new Uint8Array(w * h);
    const stack = [sx, sy];

    function matches(idx4) {
      if (lData[idx4 + 3] > 130) return false;
      return (
        Math.abs(pData[idx4] - tr) <= 26 &&
        Math.abs(pData[idx4 + 1] - tg) <= 26 &&
        Math.abs(pData[idx4 + 2] - tb) <= 26
      );
    }

    let safety = 0;
    const maxPixels = w * h;
    while (stack.length > 0 && safety < maxPixels) {
      safety++;
      const y = stack.pop();
      const x = stack.pop();
      const p = y * w + x;
      if (visited[p]) continue;
      const idx4 = p * 4;
      if (!matches(idx4)) continue;

      visited[p] = 1;
      pData[idx4] = fr;
      pData[idx4 + 1] = fg;
      pData[idx4 + 2] = fb;
      pData[idx4 + 3] = 255;

      if (x > 0) stack.push(x - 1, y);
      if (x < w - 1) stack.push(x + 1, y);
      if (y > 0) stack.push(x, y - 1);
      if (y < h - 1) stack.push(x, y + 1);
    }

    pctx.putImageData(pImg, 0, 0);
  }

  function openDrawPad(opts) {
    const options = opts || {};
    const old = document.getElementById('draw-modal');
    if (old) old.remove();

    let color = '#F25C78';
    let tool = 'brush'; // 'brush' | 'bucket' | 'eraser' | 'stamp'
    let brushSize = 14;
    let stamp = null;
    let hue = 0;
    let drawing = false;
    let sensitivity = 'medio'; // 'fino' | 'medio' | 'forte'
    let lastPhotoImg = null;
    let activeStream = null;
    let facingMode = 'environment';

    function stopCamera() {
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
      }
    }

    const modal = document.createElement('div');
    modal.id = 'draw-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card draw-studio-card pop-in">
        <div class="modal-header">
          <span>Foto para Colorir & Pintura</span>
          <button class="btn btn-icon" id="draw-close" title="Fechar">✕</button>
        </div>

        <div class="photo-coloring-bar">
          <button class="btn btn-primary" id="btn-live-cam">📷 Tirar Foto</button>
          <label class="btn btn-purple" style="cursor:pointer;">
            🖼️ Escolher Foto
            <input type="file" id="input-pick-photo" accept="image/*" style="display:none;" />
          </label>
          <input type="file" id="input-capture-fallback" accept="image/*" capture="environment" style="display:none;" />
          ${TEMPLATES.map((t) => `<button class="item-chip" data-tpl="${t.id}">${t.label}</button>`).join('')}
          <button class="item-chip" id="btn-line-strength" style="display:none;">Traço: Médio</button>
        </div>

        <div class="camera-live-box" id="camera-live-box" style="display:none;">
          <video id="camera-video" autoplay playsinline muted></video>
          <div class="camera-live-actions">
            <button class="btn btn-yellow" id="btn-flip-cam">🔄 Virar Câmera</button>
            <button class="btn btn-primary" id="btn-snap-cam">📸 Transformar em Desenho!</button>
            <button class="btn" id="btn-cancel-cam">Cancelar</button>
          </div>
        </div>

        <div class="coloring-stage-wrap" id="coloring-stage-wrap">
          <canvas id="draw-canvas" class="draw-canvas" width="640" height="390"></canvas>
          <canvas id="line-canvas" class="line-canvas-overlay" width="640" height="390"></canvas>
        </div>

        <div class="photo-row" id="draw-tools-row">
          <button class="item-chip active" data-dtool="brush">🖍️ Pincel</button>
          <button class="item-chip" data-dtool="bucket">🪣 Balde</button>
          <button class="item-chip" data-dtool="eraser">🧽 Borracha</button>
          <button class="item-chip" id="btn-brush-size">Grossura: Média</button>
          ${STAMPS.map((st) => `<button class="item-chip" data-dstamp="${st}">${st}</button>`).join('')}
          <button class="item-chip" id="draw-clear">🧹 Limpar Pintura</button>
          <button class="btn btn-teal" id="draw-save" style="margin-left:auto;padding:6px 14px;">💾 Salvar</button>
        </div>

        <div class="photo-row" id="draw-colors">
          ${BRUSH_COLORS.map((c) => {
            const bg = c === 'rainbow' ? 'linear-gradient(135deg,#F25C78,#F7B731,#3DB884,#4DA6FF,#7D5FFF)' : c;
            return `<button class="color-swatch ${c === color ? 'active' : ''}" data-dcol="${c}" style="background:${bg};width:36px;height:36px;"></button>`;
          }).join('')}
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    if (window.Jogo.Effects && window.Jogo.Effects.parseIcons) {
      window.Jogo.Effects.parseIcons(modal);
    }

    const pCanvas = modal.querySelector('#draw-canvas');
    const lCanvas = modal.querySelector('#line-canvas');
    const pctx = pCanvas.getContext('2d', { willReadFrequently: true });
    const lctx = lCanvas.getContext('2d', { willReadFrequently: true });

    function clearPaint() {
      pctx.fillStyle = '#FFFFFF';
      pctx.fillRect(0, 0, pCanvas.width, pCanvas.height);
    }
    clearPaint();
    pctx.lineCap = 'round';
    pctx.lineJoin = 'round';

    function applyPhotoToLineLayer(imgSource) {
      lastPhotoImg = imgSource;
      const lineOut = extractLineArt(imgSource, lCanvas.width, lCanvas.height, sensitivity);
      lctx.clearRect(0, 0, lCanvas.width, lCanvas.height);
      lctx.drawImage(lineOut, 0, 0);
      clearPaint();
      const strengthBtn = modal.querySelector('#btn-line-strength');
      if (strengthBtn) strengthBtn.style.display = 'inline-flex';
      window.Jogo.Audio.sparkle();
      window.Jogo.Effects.confetti();
      if (window.Jogo.App) window.Jogo.App.toast('Foto virou desenho! Agora é só colorir! 🎨');
    }

    function handleFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => applyPhotoToLineLayer(img);
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    modal.querySelector('#input-pick-photo').addEventListener('change', (e) => {
      handleFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });

    modal.querySelector('#input-capture-fallback').addEventListener('change', (e) => {
      handleFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });

    // Câmera ao vivo com fallback imediato para câmera nativa do celular
    const camBox = modal.querySelector('#camera-live-box');
    const stageWrap = modal.querySelector('#coloring-stage-wrap');
    const videoEl = modal.querySelector('#camera-video');

    async function startLiveCamera() {
      stopCamera();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        modal.querySelector('#input-capture-fallback').click();
        return;
      }
      try {
        activeStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        videoEl.srcObject = activeStream;
        camBox.style.display = 'flex';
        stageWrap.style.display = 'none';
      } catch (err) {
        modal.querySelector('#input-capture-fallback').click();
      }
    }

    modal.querySelector('#btn-live-cam').addEventListener('click', () => startLiveCamera());

    modal.querySelector('#btn-flip-cam').addEventListener('click', () => {
      facingMode = facingMode === 'environment' ? 'user' : 'environment';
      startLiveCamera();
    });

    modal.querySelector('#btn-cancel-cam').addEventListener('click', () => {
      stopCamera();
      camBox.style.display = 'none';
      stageWrap.style.display = 'block';
    });

    modal.querySelector('#btn-snap-cam').addEventListener('click', () => {
      if (!videoEl.videoWidth) return;
      const snapCanvas = document.createElement('canvas');
      snapCanvas.width = videoEl.videoWidth;
      snapCanvas.height = videoEl.videoHeight;
      snapCanvas.getContext('2d').drawImage(videoEl, 0, 0);
      stopCamera();
      camBox.style.display = 'none';
      stageWrap.style.display = 'block';
      window.Jogo.Audio.camera();
      const img = new Image();
      img.onload = () => applyPhotoToLineLayer(img);
      img.src = snapCanvas.toDataURL('image/png');
    });

    // Ajuste fino/médio/forte do contorno da foto
    const strengthBtn = modal.querySelector('#btn-line-strength');
    strengthBtn.addEventListener('click', () => {
      const order = ['fino', 'medio', 'forte'];
      const labels = { fino: 'Traço: Suave', medio: 'Traço: Médio', forte: 'Traço: Forte' };
      sensitivity = order[(order.indexOf(sensitivity) + 1) % order.length];
      strengthBtn.textContent = labels[sensitivity];
      if (lastPhotoImg) {
        const lineOut = extractLineArt(lastPhotoImg, lCanvas.width, lCanvas.height, sensitivity);
        lctx.clearRect(0, 0, lCanvas.width, lCanvas.height);
        lctx.drawImage(lineOut, 0, 0);
        window.Jogo.Audio.pop();
      }
    });

    // Templates prontos
    modal.querySelectorAll('[data-tpl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastPhotoImg = null;
        strengthBtn.style.display = 'none';
        drawBuiltInTemplate(lctx, lCanvas.width, lCanvas.height, btn.dataset.tpl);
        clearPaint();
        window.Jogo.Audio.pop();
      });
    });

    function getPos(e) {
      const rect = pCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * pCanvas.width,
        y: ((e.clientY - rect.top) / rect.height) * pCanvas.height,
      };
    }

    pCanvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const pos = getPos(e);
      if (tool === 'stamp' && stamp) {
        pctx.font = '44px serif';
        pctx.textAlign = 'center';
        pctx.textBaseline = 'middle';
        pctx.fillText(stamp, pos.x, pos.y);
        window.Jogo.Audio.pop();
        return;
      }
      if (tool === 'bucket') {
        const fillCol = color === 'rainbow' ? '#F25C78' : color;
        floodFill(pctx, lctx, pos.x, pos.y, fillCol);
        window.Jogo.Audio.pop();
        return;
      }
      drawing = true;
      pCanvas.setPointerCapture(e.pointerId);
      pctx.lineWidth = tool === 'eraser' ? brushSize * 1.8 : brushSize;
      pctx.beginPath();
      pctx.moveTo(pos.x, pos.y);
    });

    pCanvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const pos = getPos(e);
      if (tool === 'eraser') {
        pctx.strokeStyle = '#FFFFFF';
      } else if (color === 'rainbow') {
        hue = (hue + 7) % 360;
        pctx.strokeStyle = `hsl(${hue}, 88%, 56%)`;
      } else {
        pctx.strokeStyle = color;
      }
      pctx.lineTo(pos.x, pos.y);
      pctx.stroke();
      pctx.beginPath();
      pctx.moveTo(pos.x, pos.y);
    });

    pCanvas.addEventListener('pointerup', () => {
      drawing = false;
    });

    function syncToolChips() {
      modal.querySelectorAll('[data-dtool]').forEach((b) => {
        b.classList.toggle('active', b.dataset.dtool === tool);
      });
      modal.querySelectorAll('[data-dstamp]').forEach((b) => {
        b.classList.toggle('active', tool === 'stamp' && b.dataset.dstamp === stamp);
      });
    }

    modal.querySelectorAll('[data-dtool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tool = btn.dataset.dtool;
        stamp = null;
        syncToolChips();
        window.Jogo.Audio.pop();
      });
    });

    const sizeBtn = modal.querySelector('#btn-brush-size');
    sizeBtn.addEventListener('click', () => {
      if (brushSize === 8) {
        brushSize = 14;
        sizeBtn.textContent = 'Grossura: Média';
      } else if (brushSize === 14) {
        brushSize = 26;
        sizeBtn.textContent = 'Grossura: Grossa';
      } else {
        brushSize = 8;
        sizeBtn.textContent = 'Grossura: Fina';
      }
      window.Jogo.Audio.pop();
    });

    modal.querySelectorAll('[data-dcol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        color = btn.dataset.dcol;
        if (tool === 'eraser' || tool === 'stamp') tool = 'brush';
        modal.querySelectorAll('[data-dcol]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        syncToolChips();
        window.Jogo.Audio.pop();
      });
    });

    modal.querySelectorAll('[data-dstamp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stamp = btn.dataset.dstamp;
        tool = 'stamp';
        syncToolChips();
        window.Jogo.Audio.pop();
      });
    });

    modal.querySelector('#draw-clear').addEventListener('click', () => {
      clearPaint();
      window.Jogo.Audio.toggle();
    });

    modal.querySelector('#draw-close').addEventListener('click', () => {
      stopCamera();
      modal.remove();
    });

    modal.querySelector('#draw-save').addEventListener('click', () => {
      const merged = document.createElement('canvas');
      merged.width = pCanvas.width;
      merged.height = pCanvas.height;
      const mctx = merged.getContext('2d');
      mctx.drawImage(pCanvas, 0, 0);
      mctx.drawImage(lCanvas, 0, 0);

      window.Jogo.Audio.sparkle();
      window.Jogo.Effects.confetti();
      const link = document.createElement('a');
      link.download = 'colorir-cidade-das-roupas.png';
      link.href = merged.toDataURL('image/png');
      link.click();
      if (window.Jogo.App) window.Jogo.App.toast('Arte salva no aparelho! 🎨✨');
    });

    if (options.startWithTemplate) {
      drawBuiltInTemplate(lctx, lCanvas.width, lCanvas.height, options.startWithTemplate);
    } else if (options.openCamera) {
      startLiveCamera();
    }
  }

  window.Jogo.DrawPad = { open: openDrawPad };
})();
