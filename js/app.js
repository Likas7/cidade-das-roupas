/* Cidade das Roupas — Controlador Principal (Clima, Música, Novos Amigos, Retrato & Paisagem!) */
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

      const isCompact = window.innerWidth <= 820 || window.innerHeight <= 520;
      this.ui = {
        mobileMenuOpen: false,
        dockCollapsed: isCompact,
        itemsOpen: !isCompact,
        closetCollapsed: false,
      };

      // Injeta ícones vetoriais SVG (zero emoji nativo no HUD)
      document.querySelectorAll('[data-ui-icon]').forEach((el) => {
        el.innerHTML = window.Jogo.Icons.svg(el.dataset.uiIcon, 20);
      });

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

      document.getElementById('btn-nav-arcade').addEventListener('click', () => {
        window.Jogo.Audio.sparkle();
        closeMenu();
        this.openArcade();
      });

      document.getElementById('btn-nav-gacha').addEventListener('click', () => {
        window.Jogo.Audio.sparkle();
        closeMenu();
        window.Jogo.Gacha.open();
      });

      document.getElementById('btn-nav-runway').addEventListener('click', () => {
        closeMenu();
        window.Jogo.Runway.open();
      });

      document.getElementById('btn-nav-trophies').addEventListener('click', () => {
        closeMenu();
        window.Jogo.Trophies.open();
      });

      const kitchenTopBtn = document.getElementById('btn-nav-kitchen');
      if (kitchenTopBtn) {
        kitchenTopBtn.addEventListener('click', () => {
          closeMenu();
          window.Jogo.Kitchen.open();
        });
      }

      const coloringTopBtn = document.getElementById('btn-nav-coloring');
      if (coloringTopBtn) {
        coloringTopBtn.addEventListener('click', () => {
          closeMenu();
          window.Jogo.DrawPad.open();
        });
      }

      const fsBtn = document.getElementById('btn-fullscreen');
      if (fsBtn) {
        fsBtn.addEventListener('click', () => {
          closeMenu();
          const docEl = document.documentElement;
          if (!document.fullscreenElement) {
            if (docEl.requestFullscreen) docEl.requestFullscreen().catch(() => {});
          } else if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        });
      }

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

      document.getElementById('btn-weather-toggle').addEventListener('click', () => {
        const order = ['sol', 'chuva', 'neve', 'arcoiris'];
        const cur = window.Jogo.State.data.weather || 'sol';
        const next = order[(order.indexOf(cur) + 1) % order.length];
        window.Jogo.State.data.weather = next;
        window.Jogo.State.save();
        window.Jogo.Effects.setWeather(next);
        window.Jogo.Audio.sparkle();
        const names = {
          sol: 'Céu limpo! 🌤️',
          chuva: 'Chuvinha gostosa! 🌧️',
          neve: 'Nevando! ❄️',
          arcoiris: 'Arco-íris mágico! 🌈',
        };
        this.toast(names[next]);
        this.updateTopButtons();
        closeMenu();
      });

      document.getElementById('btn-music-toggle').addEventListener('click', () => {
        const next = !window.Jogo.State.data.musicOn;
        window.Jogo.State.data.musicOn = next;
        window.Jogo.State.save();
        const place = window.Jogo.State.getPlaceById(window.Jogo.State.data.currentPlaceId);
        window.Jogo.Audio.setMusic(place ? place.music : 'cozy', next);
        this.updateTopButtons();
        this.toast(next ? 'Musiquinha ligada! 🎵' : 'Musiquinha desligada');
        closeMenu();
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

      window.addEventListener('orientationchange', () => {
        setTimeout(() => this.render(), 180);
      });

      window.Jogo.Effects.installGlobalTapFX();
      window.Jogo.Effects.setWeather(window.Jogo.State.data.weather);
      if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
      this.syncMenus();
      this.render();
      setTimeout(() => window.Jogo.Effects.confetti(), 350);
    },

    syncMenus() {
      const I = window.Jogo.Icons;
      if (this.mobileMenuEl) {
        this.mobileMenuEl.classList.toggle('open', !!this.ui.mobileMenuOpen);
        this.mobileMenuEl.setAttribute('aria-hidden', this.ui.mobileMenuOpen ? 'false' : 'true');
      }
      const menuBtn = document.getElementById('btn-mobile-menu');
      if (menuBtn) menuBtn.innerHTML = I.svg(this.ui.mobileMenuOpen ? 'close' : 'menu', 22);
      if (this.dockWrapperEl) this.dockWrapperEl.classList.toggle('collapsed', !!this.ui.dockCollapsed);
      if (this.dockToggleLabelEl) {
        const total = window.Jogo.State.data.characters.length;
        this.dockToggleLabelEl.innerHTML = `${I.svg('users', 18)} Amigos (${total}) ${this.ui.dockCollapsed ? '▴' : '▾'}`;
      }
    },

    toast(msg) {
      if (!this.toastEl) return;
      this.toastEl.textContent = msg;
      this.toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        this.toastEl.classList.remove('show');
      }, 2200);
    },

    goToMap() {
      window.Jogo.State.data.view = 'map';
      window.Jogo.State.data.currentPlaceId = null;
      if (window.Jogo.State.data.musicOn) window.Jogo.Audio.setMusic('sunny', true);
      this.render();
    },

    goToPlace(placeId) {
      const place = window.Jogo.State.getPlaceById(placeId);
      if (!place) return;
      window.Jogo.Audio.door();
      if (window.Jogo.State.data.musicOn) window.Jogo.Audio.setMusic(place.music || 'cozy', true);
      if (place.type === 'wardrobe') {
        this.openWardrobe(place.defaultCategory || 'tops');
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
      if (window.Jogo.Views.ArcadeView) window.Jogo.Views.ArcadeView.cleanup();
      window.Jogo.State.data.view = 'creator';
      this.render();
    },

    openArcade() {
      window.Jogo.State.data.view = 'arcade';
      if (window.Jogo.Views.ArcadeView) {
        window.Jogo.Views.ArcadeView.activeGame = null;
        window.Jogo.Views.ArcadeView.session = null;
      }
      this.render();
    },

    updateTopButtons() {
      const s = window.Jogo.State.data;
      const I = window.Jogo.Icons;
      const timeIconName = { dia: 'sun', tarde: 'sunset', noite: 'moon' }[s.timeOfDay] || 'sun';
      document.getElementById('btn-time-toggle').innerHTML = I.svg(timeIconName, 21);
      document.getElementById('btn-weather-toggle').innerHTML = I.svg('cloud', 21);
      document.getElementById('btn-music-toggle').innerHTML = I.svg(s.musicOn ? 'musicOn' : 'musicOff', 21);
      document.getElementById('btn-sound-toggle').innerHTML = I.svg(s.soundOn ? 'soundOn' : 'soundOff', 21);
      const coinsEl = document.getElementById('top-coins');
      if (coinsEl) coinsEl.textContent = s.coins || 0;

      if (s.view === 'map') {
        this.titleEl.textContent = `Cidade (${window.Jogo.Data.PLACES.length})`;
      } else if (s.view === 'wardrobe') {
        this.titleEl.textContent = 'Depósito de Roupas';
      } else if (s.view === 'creator') {
        this.titleEl.textContent = 'Criar Amigo';
      } else if (s.view === 'arcade') {
        this.titleEl.textContent = `${window.Jogo.Data.MINIGAMES.length} Minijogos`;
      } else {
        const place = window.Jogo.State.getPlaceById(s.currentPlaceId);
        this.titleEl.textContent = place ? place.name : 'Cidade';
      }
    },

    renderDock() {
      const s = window.Jogo.State.data;
      const chars = s.characters;
      const inSceneMode = s.view === 'scene' && s.currentPlaceId;

      const charsHtml = chars
        .map((ch) => {
          const isSel = ch.id === s.selectedCharId;
          const inHere = inSceneMode && window.Jogo.State.isCharInPlace(ch.id, s.currentPlaceId);
          return `
            <button
              class="dock-char ${isSel ? 'selected' : ''} ${inHere ? 'in-scene' : ''}"
              data-dock-char-id="${ch.id}"
            >
              <div class="dock-avatar">
                ${window.Jogo.Renderer.renderCharacterSVG(ch, { avatarOnly: true })}
              </div>
              <span class="dock-name">${ch.name}</span>
            </button>`;
        })
        .join('');

      const addBtnHtml =
        chars.length < 12
          ? `
            <button class="dock-char dock-add-btn" id="btn-dock-add-char" title="Criar novo personagem">
              <div class="dock-add-plus">➕</div>
              <span class="dock-name">Novo</span>
            </button>`
          : '';

      this.dockEl.innerHTML = charsHtml + addBtnHtml;
      this.syncMenus();

      const addBtn = this.dockEl.querySelector('#btn-dock-add-char');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const created = window.Jogo.State.addCharacter();
          if (created) {
            window.Jogo.Audio.sparkle();
            window.Jogo.Effects.confetti();
            this.toast(`${created.name} chegou! Personalize agora! 🎨`);
            this.openCreator();
          }
        });
      }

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
        if (window.Jogo.Views.ArcadeView) window.Jogo.Views.ArcadeView.cleanup();
        window.Jogo.Views.CreatorView.render(this.stageEl, this);
      } else if (s.view === 'arcade') {
        window.Jogo.Views.ArcadeView.render(this.stageEl, this);
      } else {
        if (window.Jogo.Views.ArcadeView) window.Jogo.Views.ArcadeView.cleanup();
        const place = window.Jogo.State.getPlaceById(s.currentPlaceId);
        if (place) {
          window.Jogo.Views.SceneView.render(this.stageEl, this, place);
        } else {
          window.Jogo.Views.CityMap.render(this.stageEl, this);
        }
      }

      this.renderDock();
      if (window.Jogo.Effects) {
        window.Jogo.Effects.parseIcons(this.stageEl);
        window.Jogo.Effects.springStage(this.stageEl);
      }
    },
  };

  window.Jogo.App = App;
  document.addEventListener('DOMContentLoaded', () => App.init());
})();
