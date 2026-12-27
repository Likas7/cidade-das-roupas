/* Cidade das Roupas — Controlador Principal */
window.Jogo = window.Jogo || {};

(function () {
  let toastTimer = null;

  const App = {
    init() {
      this.stageEl = document.getElementById('main-stage');
      this.dockEl = document.getElementById('character-dock');
      this.dockWrapperEl = document.getElementById('dock-wrapper');
      this.dockToggleLabelEl = document.getElementById('dock-toggle-label');
      this.mobileMenuEl = document.getElementById('mobile-menu-drawer');
      this.titleEl = document.getElementById('topbar-title');
      this.toastEl = document.getElementById('toast');

      this.ui = {
        mobileMenuOpen: false,
        dockCollapsed: window.innerWidth <= 720,
        itemsOpen: window.innerWidth > 720,
        closetCollapsed: false,
      };

      const closeMenu = () => {
        this.ui.mobileMenuOpen = false;
        this.syncMenus();
      };

      document.getElementById('btn-nav-map').addEventListener('click', () => {
        window.Jogo.Audio.door();
        closeMenu();
        this.goToMap();
      });

      document.getElementById('btn-nav-wardrobe').addEventListener('click', () => {
        window.Jogo.Audio.door();
        closeMenu();
        this.openWardrobe('tops');
      });

      document.getElementById('btn-nav-creator').addEventListener('click', () => {
        window.Jogo.Audio.door();
        closeMenu();
        this.openCreator();
      });

      document.getElementById('btn-time-toggle').addEventListener('click', () => {
        const order = ['dia', 'tarde', 'noite'];
        const cur = window.Jogo.State.data.timeOfDay;
        const next = order[(order.indexOf(cur) + 1) % order.length];
        window.Jogo.State.data.timeOfDay = next;
        window.Jogo.State.save();
        window.Jogo.Audio.toggle();
        const names = { dia: 'Dia ensolarado! ☀️', tarde: 'Tarde dourada! 🌅', noite: 'Noite estrelada! 🌙' };
        this.toast(names[next]);
        closeMenu();
        this.render();
      });

      document.getElementById('btn-sound-toggle').addEventListener('click', () => {
        const next = !window.Jogo.State.data.soundOn;
        window.Jogo.State.data.soundOn = next;
        window.Jogo.State.save();
        this.updateTopButtons();
        if (next) window.Jogo.Audio.sparkle();
        this.toast(next ? 'Som ligado! 🔊' : 'Som desligado 🔇');
        closeMenu();
      });

      document.getElementById('btn-mobile-menu').addEventListener('click', () => {
        window.Jogo.Audio.pop();
        this.ui.mobileMenuOpen = !this.ui.mobileMenuOpen;
        this.syncMenus();
      });

      document.querySelectorAll('[data-proxy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.proxy);
          if (target) target.click();
        });
      });

      document.getElementById('btn-dock-toggle').addEventListener('click', () => {
        window.Jogo.Audio.pop();
        this.ui.dockCollapsed = !this.ui.dockCollapsed;
        this.syncMenus();
      });

      window.Jogo.Effects.installGlobalTapFX();
      this.syncMenus();
      this.render();
      setTimeout(() => window.Jogo.Effects.confetti(), 350);
    },

    syncMenus() {
      if (this.mobileMenuEl) {
        this.mobileMenuEl.classList.toggle('open', !!this.ui.mobileMenuOpen);
        this.mobileMenuEl.setAttribute('aria-hidden', this.ui.mobileMenuOpen ? 'false' : 'true');
      }
      const menuBtn = document.getElementById('btn-mobile-menu');
      if (menuBtn) {
        menuBtn.textContent = this.ui.mobileMenuOpen ? '✕' : '☰';
      }
      if (this.dockWrapperEl) {
        this.dockWrapperEl.classList.toggle('collapsed', !!this.ui.dockCollapsed);
      }
      if (this.dockToggleLabelEl) {
        this.dockToggleLabelEl.textContent = this.ui.dockCollapsed
          ? '👥 Amigos ▴'
          : '👥 Amigos ▾';
      }
    },

    toast(msg) {
      if (!this.toastEl) return;
      this.toastEl.textContent = msg;
      this.toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        this.toastEl.classList.remove('show');
      }, 2100);
    },

    goToMap() {
      window.Jogo.State.data.view = 'map';
      window.Jogo.State.data.currentPlaceId = null;
      this.render();
    },

    goToPlace(placeId) {
      const place = window.Jogo.State.getPlaceById(placeId);
      if (!place) return;
      window.Jogo.Audio.door();
      if (place.type === 'wardrobe') {
        this.openWardrobe(place.defaultCategory || 'tops');
        window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.4);
        return;
      }
      window.Jogo.State.data.view = 'scene';
      window.Jogo.State.data.currentPlaceId = place.id;
      this.toast(`Bem-vindo a ${place.name}! ${place.emoji}`);
      this.render();
      if (place.id === 'restaurante' || place.id === 'loja_brinquedos') {
        window.Jogo.Effects.confetti(window.innerWidth / 2, window.innerHeight * 0.3);
      }
    },

    openWardrobe(tab) {
      window.Jogo.State.data.view = 'wardrobe';
      window.Jogo.State.data.wardrobeTab = tab || 'tops';
      this.render();
      window.Jogo.Effects.sparkles();
    },

    openCreator() {
      window.Jogo.State.data.view = 'creator';
      this.render();
    },

    updateTopButtons() {
      const s = window.Jogo.State.data;
      const timeIcon = { dia: '☀️', tarde: '🌅', noite: '🌙' }[s.timeOfDay] || '☀️';
      document.getElementById('btn-time-toggle').textContent = timeIcon;
      document.getElementById('btn-sound-toggle').textContent = s.soundOn ? '🔊' : '🔇';

      if (s.view === 'map') {
        this.titleEl.textContent = '🗺️ Cidade (9 lugares)';
      } else if (s.view === 'wardrobe') {
        this.titleEl.textContent = '👗 Depósito de Roupas';
      } else if (s.view === 'creator') {
        this.titleEl.textContent = '🎨 Criar Personagem';
      } else {
        const place = window.Jogo.State.getPlaceById(s.currentPlaceId);
        this.titleEl.textContent = place ? `${place.emoji} ${place.name}` : 'Cidade';
      }
    },

    renderDock() {
      const s = window.Jogo.State.data;
      const chars = s.characters;
      const inSceneMode = s.view === 'scene' && s.currentPlaceId;

      this.dockEl.innerHTML = chars
        .map((ch) => {
          const isSel = ch.id === s.selectedCharId;
          const inHere = inSceneMode && window.Jogo.State.isCharInPlace(ch.id, s.currentPlaceId);
          return `
            <button
              class="dock-char ${isSel ? 'selected' : ''} ${inHere ? 'in-scene' : ''}"
              data-dock-char-id="${ch.id}"
              title="${inSceneMode ? (inHere ? 'Clique para tirar ou selecionar ' : 'Clique para trazer ') + ch.name : 'Escolher ' + ch.name}"
            >
              <div class="dock-avatar">
                ${window.Jogo.Renderer.renderCharacterSVG(ch, { avatarOnly: true })}
              </div>
              <span class="dock-name">${ch.name}</span>
            </button>`;
        })
        .join('');

      this.dockEl.querySelectorAll('[data-dock-char-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const charId = btn.dataset.dockCharId;
          const ch = window.Jogo.State.getCharById(charId);
          if (!ch) return;

          if (inSceneMode) {
            const wasSelected = s.selectedCharId === charId;
            const inHere = window.Jogo.State.isCharInPlace(charId, s.currentPlaceId);
            s.selectedCharId = charId;
            if (!inHere) {
              window.Jogo.State.toggleCharInPlace(charId, s.currentPlaceId);
              window.Jogo.Audio.pop();
              window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.6);
              this.toast(`${ch.name} chegou aqui! 👋`);
            } else if (wasSelected) {
              window.Jogo.State.toggleCharInPlace(charId, s.currentPlaceId);
              window.Jogo.Audio.toggle();
              this.toast(`${ch.name} voltou para passear!`);
            } else {
              window.Jogo.Audio.pop();
            }
          } else {
            s.selectedCharId = charId;
            window.Jogo.Audio.pop();
          }

          window.Jogo.State.save();
          this.render();
        });
      });
    },

    render() {
      const s = window.Jogo.State.data;
      this.updateTopButtons();

      if (s.view === 'map') {
        window.Jogo.Views.CityMap.render(this.stageEl, this);
      } else if (s.view === 'wardrobe') {
        window.Jogo.Views.WardrobeView.render(this.stageEl, this);
      } else if (s.view === 'creator') {
        window.Jogo.Views.CreatorView.render(this.stageEl, this);
      } else {
        const place = window.Jogo.State.getPlaceById(s.currentPlaceId);
        if (place) {
          window.Jogo.Views.SceneView.render(this.stageEl, this, place);
        } else {
          window.Jogo.Views.CityMap.render(this.stageEl, this);
        }
      }

      this.renderDock();
    },
  };

  window.Jogo.App = App;
  document.addEventListener('DOMContentLoaded', () => App.init());
})();
