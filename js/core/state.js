/* Cidade das Roupas — Estado do Jogo, Novos Amigos, Casas Pintáveis, Clima e Missões */
window.Jogo = window.Jogo || {};

(function () {
  const STORAGE_KEY = 'cidade_das_roupas_save_v2';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultPlacements() {
    return {
      casa1: [
        { charId: 'alice', x: 32, y: 80, facing: 1, pose: 'stand' },
        { charId: 'melissa', x: 64, y: 80, facing: -1, pose: 'stand' },
      ],
      casa2: [{ charId: 'rafaela', x: 48, y: 80, facing: 1, pose: 'stand' }],
      casa3: [],
      loja_brinquedos: [{ charId: 'felipe', x: 50, y: 82, facing: 1, pose: 'stand' }],
      restaurante: [{ charId: 'isabela', x: 50, y: 82, facing: 1, pose: 'stand' }],
    };
  }

  function createInitialState() {
    return {
      view: 'map',
      currentPlaceId: null,
      selectedCharId: 'alice',
      wardrobeTab: 'tops',
      timeOfDay: 'dia',
      weather: 'sol', // 'sol' | 'chuva' | 'neve' | 'arcoiris'
      soundOn: true,
      musicOn: false,
      characters: clone(window.Jogo.Data.DEFAULT_CHARACTERS),
      placements: defaultPlacements(),
      savedLooks: [],
      houseColors: {},
      missionsDone: 0,
      activeMissionId: null,
      speeches: {}, // { charId: { text, until } }
      arcadeScores: {}, // { gameId: { best, stars } }
      arcadeFavorites: [],
      arcadeDifficulty: 'facil', // 'facil' | 'normal'
      coins: 100,
      unlockedSecrets: [],
      roomDecor: {}, // { placeId: [{ id, emoji, x, y }] }
      recipesCooked: [],
      sceneProps: {}, // { cinemaFilm: 0, schoolLesson: 0, sandCastle: 1, houseLamp: {} }
    };
  }

  function normalizeChar(ch) {
    if (!ch.outfit) ch.outfit = {};
    if (!ch.outfit.topPattern) ch.outfit.topPattern = 'liso';
    if (!ch.outfit.dressPattern) ch.outfit.dressPattern = 'liso';
    if (ch.pet === undefined) ch.pet = 'none';
    if (ch.bandaid === undefined) ch.bandaid = false;
    return ch;
  }

  function loadState() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem('cidade_das_roupas_save_v1');
      if (!raw) return createInitialState();
      const saved = JSON.parse(raw);
      const base = createInitialState();
      if (Array.isArray(saved.characters) && saved.characters.length >= 5) {
        base.characters = saved.characters.map(normalizeChar);
      }
      if (saved.placements && typeof saved.placements === 'object') {
        base.placements = Object.assign(defaultPlacements(), saved.placements);
      }
      if (Array.isArray(saved.savedLooks)) base.savedLooks = saved.savedLooks.slice(0, 12);
      if (saved.houseColors && typeof saved.houseColors === 'object') base.houseColors = saved.houseColors;
      if (typeof saved.soundOn === 'boolean') base.soundOn = saved.soundOn;
      if (typeof saved.musicOn === 'boolean') base.musicOn = saved.musicOn;
      if (saved.timeOfDay) base.timeOfDay = saved.timeOfDay;
      if (saved.weather) base.weather = saved.weather;
      if (saved.selectedCharId) base.selectedCharId = saved.selectedCharId;
      if (typeof saved.missionsDone === 'number') base.missionsDone = saved.missionsDone;
      if (saved.arcadeScores && typeof saved.arcadeScores === 'object') base.arcadeScores = saved.arcadeScores;
      if (Array.isArray(saved.arcadeFavorites)) base.arcadeFavorites = saved.arcadeFavorites;
      if (saved.arcadeDifficulty) base.arcadeDifficulty = saved.arcadeDifficulty;
      if (typeof saved.coins === 'number') base.coins = saved.coins;
      if (Array.isArray(saved.unlockedSecrets)) base.unlockedSecrets = saved.unlockedSecrets;
      if (saved.roomDecor && typeof saved.roomDecor === 'object') base.roomDecor = saved.roomDecor;
      if (Array.isArray(saved.recipesCooked)) base.recipesCooked = saved.recipesCooked;
      if (saved.sceneProps && typeof saved.sceneProps === 'object') base.sceneProps = saved.sceneProps;
      return base;
    } catch (e) {
      return createInitialState();
    }
  }

  const EXTRA_NAMES = ['Sofia', 'Lucas', 'Laura', 'Pedro', 'Helena', 'Theo', 'Manu'];

  const State = {
    data: loadState(),

    save() {
      try {
        const payload = {
          characters: this.data.characters,
          placements: this.data.placements,
          savedLooks: this.data.savedLooks,
          houseColors: this.data.houseColors,
          soundOn: this.data.soundOn,
          musicOn: this.data.musicOn,
          timeOfDay: this.data.timeOfDay,
          weather: this.data.weather,
          selectedCharId: this.data.selectedCharId,
          missionsDone: this.data.missionsDone,
          arcadeScores: this.data.arcadeScores,
          arcadeFavorites: this.data.arcadeFavorites,
          arcadeDifficulty: this.data.arcadeDifficulty,
          coins: this.data.coins,
          unlockedSecrets: this.data.unlockedSecrets,
          roomDecor: this.data.roomDecor,
          recipesCooked: this.data.recipesCooked,
          sceneProps: this.data.sceneProps,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {}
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

    addCharacter() {
      if (this.data.characters.length >= 12) return null;
      const D = window.Jogo.Data;
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const usedNames = this.data.characters.map((c) => c.name);
      const name =
        EXTRA_NAMES.find((n) => !usedNames.includes(n)) ||
        `Amigo ${this.data.characters.length + 1}`;
      const newChar = normalizeChar({
        id: 'amigo_' + Date.now(),
        name,
        custom: true,
        skin: pick(D.SKIN_TONES).id,
        hairStyle: pick(D.HAIR_STYLES).id,
        hairColor: pick(D.HAIR_COLORS).id,
        eyeColor: pick(D.EYE_COLORS).id,
        expression: 'feliz',
        pet: pick(D.PETS).id,
        bandaid: false,
        outfit: {
          top: pick(D.CLOTHES.tops).id,
          topColor: pick(D.CLOTHES_COLORS).id,
          topPattern: 'liso',
          bottom: pick(D.CLOTHES.bottoms).id,
          bottomColor: pick(D.CLOTHES_COLORS).id,
          dress: 'none',
          dressColor: pick(D.CLOTHES_COLORS).id,
          dressPattern: 'liso',
          shoes: pick(D.CLOTHES.shoes.filter((s) => s.id !== 'none')).id,
          shoesColor: pick(D.CLOTHES_COLORS).id,
          hat: 'none',
          hatColor: '#FFD166',
          accessory: 'none',
          accessoryColor: '#FF5E9C',
          handItem: 'none',
        },
      });
      this.data.characters.push(newChar);
      this.data.selectedCharId = newChar.id;
      this.save();
      return newChar;
    },

    removeCharacter(charId) {
      const ch = this.getCharById(charId);
      if (!ch || !ch.custom) return false;
      this.data.characters = this.data.characters.filter((c) => c.id !== charId);
      Object.keys(this.data.placements).forEach((pid) => {
        this.data.placements[pid] = (this.data.placements[pid] || []).filter(
          (p) => p.charId !== charId
        );
      });
      if (this.data.selectedCharId === charId) {
        this.data.selectedCharId = this.data.characters[0].id;
      }
      this.save();
      return true;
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
      Object.keys(this.data.placements).forEach((pid) => {
        if (pid !== placeId) {
          this.data.placements[pid] = (this.data.placements[pid] || []).filter(
            (p) => p.charId !== charId
          );
        }
      });
      const offset = ((list.length * 17) % 58) - 29;
      list.push({
        charId,
        x: Math.max(14, Math.min(86, 50 + offset)),
        y: 80,
        facing: 1,
        pose: 'stand',
      });
      this.save();
      return true;
    },

    bringAllToPlace(placeId) {
      Object.keys(this.data.placements).forEach((pid) => {
        this.data.placements[pid] = [];
      });
      const chars = this.data.characters;
      const step = chars.length > 1 ? 74 / (chars.length - 1) : 0;
      this.data.placements[placeId] = chars.map((ch, idx) => ({
        charId: ch.id,
        x: chars.length === 1 ? 50 : Math.round(13 + idx * step),
        y: idx % 2 === 0 ? 80 : 84,
        facing: idx < chars.length / 2 ? 1 : -1,
        pose: 'stand',
      }));
      this.save();
    },

    moveCharInPlace(charId, placeId, x, y, facing, pose) {
      const list = this.getPlacements(placeId);
      let entry = list.find((p) => p.charId === charId);
      if (!entry) {
        this.toggleCharInPlace(charId, placeId);
        entry = this.getPlacements(placeId).find((p) => p.charId === charId);
      }
      if (entry) {
        entry.x = Math.max(8, Math.min(92, x));
        entry.y = Math.max(40, Math.min(90, y));
        if (facing) entry.facing = facing;
        entry.pose = pose || 'stand';
        this.save();
      }
    },

    setHouseColor(placeId, wall, floor) {
      this.data.houseColors[placeId] = { wall, floor };
      this.save();
    },

    setSpeech(charId, text) {
      if (!text) {
        delete this.data.speeches[charId];
        return;
      }
      this.data.speeches[charId] = { text, until: Date.now() + 5000 };
    },

    getSpeech(charId) {
      const s = this.data.speeches[charId];
      if (!s) return null;
      if (Date.now() > s.until) {
        delete this.data.speeches[charId];
        return null;
      }
      return s.text;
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
      char.outfit = Object.assign({ topPattern: 'liso', dressPattern: 'liso' }, clone(look.outfit));
      this.save();
    },

    recordArcadeScore(gameId, score) {
      const stars = score >= 120 ? 3 : score >= 70 ? 2 : score > 0 ? 1 : 0;
      const cur = this.data.arcadeScores[gameId] || { best: 0, stars: 0 };
      this.data.arcadeScores[gameId] = {
        best: Math.max(cur.best, score),
        stars: Math.max(cur.stars, stars),
      };
      this.save();
      return stars;
    },

    toggleArcadeFavorite(gameId) {
      const list = this.data.arcadeFavorites || [];
      const idx = list.indexOf(gameId);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(gameId);
      this.data.arcadeFavorites = list;
      this.save();
    },

    addCoins(amount) {
      this.data.coins = Math.max(0, (this.data.coins || 0) + amount);
      this.save();
      return this.data.coins;
    },

    unlockSecret(secretId) {
      if (!this.data.unlockedSecrets) this.data.unlockedSecrets = [];
      if (!this.data.unlockedSecrets.includes(secretId)) {
        this.data.unlockedSecrets.push(secretId);
        this.save();
        return true;
      }
      return false;
    },

    getRoomDecor(placeId) {
      if (!this.data.roomDecor[placeId]) this.data.roomDecor[placeId] = [];
      return this.data.roomDecor[placeId];
    },

    addRoomDecor(placeId, emoji) {
      const list = this.getRoomDecor(placeId);
      if (list.length >= 16) list.shift();
      list.push({
        id: 'dec_' + Date.now() + '_' + Math.floor(Math.random() * 99),
        emoji,
        x: 24 + Math.round(Math.random() * 52),
        y: 52 + Math.round(Math.random() * 28),
      });
      this.save();
    },

    moveRoomDecor(placeId, decId, x, y) {
      const item = this.getRoomDecor(placeId).find((d) => d.id === decId);
      if (item) {
        item.x = Math.max(8, Math.min(92, x));
        item.y = Math.max(24, Math.min(88, y));
        this.save();
      }
    },

    clearRoomDecor(placeId) {
      this.data.roomDecor[placeId] = [];
      this.save();
    },

    unlockRecipe(recipeId) {
      if (!this.data.recipesCooked) this.data.recipesCooked = [];
      if (recipeId !== 'salada_maluca' && !this.data.recipesCooked.includes(recipeId)) {
        this.data.recipesCooked.push(recipeId);
        this.save();
        return true;
      }
      return false;
    },

    copyOutfitToFriend(fromChar, toCharId) {
      const target = this.getCharById(toCharId);
      if (!target || !fromChar) return false;
      target.outfit = clone(fromChar.outfit);
      this.save();
      return true;
    },
  };

  window.Jogo.State = State;
})();
