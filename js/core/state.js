/* Cidade das Roupas — Estado do Jogo e Salvamento Local (localStorage) */
window.Jogo = window.Jogo || {};

(function () {
  const STORAGE_KEY = 'cidade_das_roupas_save_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultPlacements() {
    return {
      casa1: [
        { charId: 'alice', x: 32, y: 80 },
        { charId: 'melissa', x: 64, y: 80 },
      ],
      casa2: [{ charId: 'rafaela', x: 48, y: 80 }],
      casa3: [],
      loja_brinquedos: [{ charId: 'felipe', x: 50, y: 82 }],
      restaurante: [{ charId: 'isabela', x: 50, y: 82 }],
      medico1: [],
      medico2: [],
      loja_sapatos: [],
    };
  }

  function createInitialState() {
    return {
      view: 'map', // 'map' | 'scene' | 'wardrobe' | 'creator'
      currentPlaceId: null,
      selectedCharId: 'alice',
      wardrobeTab: 'tops',
      timeOfDay: 'dia', // 'dia' | 'tarde' | 'noite'
      soundOn: true,
      characters: clone(window.Jogo.Data.DEFAULT_CHARACTERS),
      placements: defaultPlacements(),
      savedLooks: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const saved = JSON.parse(raw);
      const base = createInitialState();
      if (Array.isArray(saved.characters) && saved.characters.length === 5) {
        base.characters = saved.characters;
      }
      if (saved.placements && typeof saved.placements === 'object') {
        base.placements = Object.assign(defaultPlacements(), saved.placements);
      }
      if (Array.isArray(saved.savedLooks)) {
        base.savedLooks = saved.savedLooks.slice(0, 12);
      }
      if (typeof saved.soundOn === 'boolean') base.soundOn = saved.soundOn;
      if (saved.timeOfDay) base.timeOfDay = saved.timeOfDay;
      if (saved.selectedCharId) base.selectedCharId = saved.selectedCharId;
      return base;
    } catch (e) {
      return createInitialState();
    }
  }

  const State = {
    data: loadState(),

    save() {
      try {
        const payload = {
          characters: this.data.characters,
          placements: this.data.placements,
          savedLooks: this.data.savedLooks,
          soundOn: this.data.soundOn,
          timeOfDay: this.data.timeOfDay,
          selectedCharId: this.data.selectedCharId,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {
        // Ignora se localStorage estiver cheio ou bloqueado
      }
    },

    getSelectedChar() {
      return (
        this.data.characters.find((c) => c.id === this.data.selectedCharId) ||
        this.data.characters[0]
      );
    },

    getCharById(id) {
      return this.data.characters.find((c) => c.id === id);
    },

    getPlaceById(id) {
      return window.Jogo.Data.PLACES.find((p) => p.id === id);
    },

    getPlacements(placeId) {
      if (!this.data.placements[placeId]) this.data.placements[placeId] = [];
      return this.data.placements[placeId];
    },

    isCharInPlace(charId, placeId) {
      return this.getPlacements(placeId).some((p) => p.charId === charId);
    },

    toggleCharInPlace(charId, placeId) {
      const list = this.getPlacements(placeId);
      const idx = list.findIndex((p) => p.charId === charId);
      if (idx >= 0) {
        list.splice(idx, 1);
        this.save();
        return false;
      }
      // Remove o personagem de outro lugar antes de levar para o lugar atual
      Object.keys(this.data.placements).forEach((pid) => {
        if (pid !== placeId) {
          this.data.placements[pid] = (this.data.placements[pid] || []).filter(
            (p) => p.charId !== charId
          );
        }
      });
      const offset = ((list.length * 17) % 52) - 26;
      list.push({ charId, x: Math.max(16, Math.min(84, 50 + offset)), y: 80 });
      this.save();
      return true;
    },

    moveCharInPlace(charId, placeId, x, y) {
      const list = this.getPlacements(placeId);
      const entry = list.find((p) => p.charId === charId);
      if (entry) {
        entry.x = Math.max(8, Math.min(92, x));
        entry.y = Math.max(40, Math.min(90, y));
        this.save();
      }
    },

    saveCurrentLook(char) {
      const label = `${char.name} #${this.data.savedLooks.length + 1}`;
      this.data.savedLooks.unshift({
        id: 'look_' + Date.now(),
        label,
        outfit: clone(char.outfit),
      });
      if (this.data.savedLooks.length > 8) this.data.savedLooks.pop();
      this.save();
      return label;
    },

    applyLook(char, look) {
      char.outfit = clone(look.outfit);
      this.save();
    },

    resetAll() {
      this.data = createInitialState();
      this.save();
    },
  };

  window.Jogo.State = State;
})();
