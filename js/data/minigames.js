/* Cidade das Roupas — Catálogo de 52 Minijogos Rápidos (1, 2 ou 4 Jogadores!) */
window.Jogo = window.Jogo || {};
window.Jogo.Data = window.Jogo.Data || {};

window.Jogo.Data.MINIGAME_CATS = [
  { id: 'all', label: 'Todos (60)', emoji: '🎮' },
  { id: 'corrida', label: 'Corrida & Reflexo', emoji: '🏁' },
  { id: 'rapido', label: 'Toque Rápido', emoji: '⚡' },
  { id: 'memoria', label: 'Memória', emoji: '🃏' },
  { id: 'lojas', label: 'Lojas & Comida', emoji: '🍦' },
  { id: 'escola', label: 'Escola & Quiz', emoji: '🧠' },
  { id: 'musica', label: 'Música & Cores', emoji: '🎹' },
];

window.Jogo.Data.MINIGAMES = [
  /* ===== 1. CORRIDA (5 jogos — 1P solo ou 2P/4P simultâneo na tela!) ===== */
  { id: 'race_tenis', title: 'Corrida Tênis Turbo', emoji: '👟', cat: 'corrida', engine: 'race', color: '#F25C78', track: '🏁', icon: '👟', goal: 16 },
  { id: 'race_pets', title: 'Corrida dos Pets', emoji: '🐶', cat: 'corrida', engine: 'race', color: '#F4A261', track: '🐾', icon: '🐶', goal: 16 },
  { id: 'race_balanco', title: 'Corrida no Parque', emoji: '🌳', cat: 'corrida', engine: 'race', color: '#3DB884', track: '🌸', icon: '🚲', goal: 16 },
  { id: 'race_praia', title: 'Corrida até a Praia', emoji: '🏖️', cat: 'corrida', engine: 'race', color: '#4CC9F0', track: '🌊', icon: '⛵', goal: 16 },
  { id: 'race_garcom', title: 'Entrega Chique', emoji: '🍽️', cat: 'corrida', engine: 'race', color: '#E63946', track: '⭐', icon: '🍰', goal: 16 },

  /* ===== 2. REFLEXO / SINAL VERDE (5 jogos — 1P ou 2P/4P simultâneo!) ===== */
  { id: 'react_semaforo', title: 'Semáforo da Cidade', emoji: '🚦', cat: 'corrida', engine: 'reaction', color: '#3DB884', waitText: 'Espere ficar VERDE...', goText: 'AGORA! 🟢' },
  { id: 'react_foto', title: 'Hora do Flash!', emoji: '📸', cat: 'corrida', engine: 'reaction', color: '#7D5FFF', waitText: 'Prepare o sorriso...', goText: 'SORRIA! 📸' },
  { id: 'react_forno', title: 'Bolo Pronto!', emoji: '🧁', cat: 'corrida', engine: 'reaction', color: '#F7B731', waitText: 'Assando o bolo...', goText: 'PRONTO! 🧁' },
  { id: 'react_onda', title: 'Pule a Onda!', emoji: '🌊', cat: 'corrida', engine: 'reaction', color: '#4DA6FF', waitText: 'Olha a onda vindo...', goText: 'PULA! 🌊' },
  { id: 'react_cinema', title: 'Abriu a Cortina!', emoji: '🎬', cat: 'corrida', engine: 'reaction', color: '#5E60CE', waitText: 'Luzes apagando...', goText: 'COMEÇOU! 🍿' },

  /* ===== 3. PEGAR CAINDO / CAÇA-OBJETOS (6 jogos) ===== */
  { id: 'catch_bolinho', title: 'Chuva de Bolinhos', emoji: '🧁', cat: 'lojas', engine: 'catch', color: '#FF99C8', items: ['🧁', '🍰', '🍪'], bad: '🥦' },
  { id: 'catch_estrelas', title: 'Pega Estrelas', emoji: '⭐', cat: 'rapido', engine: 'catch', color: '#7D5FFF', items: ['⭐', '🌟', '✨'], bad: '🌧️' },
  { id: 'catch_sorvete', title: 'Sorvete Caindo', emoji: '🍦', cat: 'lojas', engine: 'catch', color: '#F15BB5', items: ['🍦', '🍨', '🍧'], bad: '🌶️' },
  { id: 'catch_conchas', title: 'Conchas na Praia', emoji: '🐚', cat: 'rapido', engine: 'catch', color: '#4CC9F0', items: ['🐚', '⭐', '🦀'], bad: '🪨' },
  { id: 'catch_pipoca', title: 'Chuva de Pipoca', emoji: '🍿', cat: 'lojas', engine: 'catch', color: '#5E60CE', items: ['🍿', '🥤', '⭐'], bad: '🧦' },
  { id: 'catch_brinquedos', title: 'Brinquedos Voando', emoji: '🧸', cat: 'lojas', engine: 'catch', color: '#FF9F1C', items: ['🧸', '⚽', '🎈', '🎁'], bad: '⏰' },

  /* ===== 4. ACERTE O ALVO / TOCA RÁPIDO (6 jogos) ===== */
  { id: 'whack_caranguejo', title: 'Caranguejo na Areia', emoji: '🦀', cat: 'rapido', engine: 'whack', color: '#FF6B6B', target: '🦀', decoy: '🐚' },
  { id: 'whack_bolha', title: 'Estoura Bolhas', emoji: '🫧', cat: 'rapido', engine: 'whack', color: '#4CC9F0', target: '🫧', decoy: '🐝' },
  { id: 'whack_ursinho', title: 'Ursinho Escondido', emoji: '🧸', cat: 'rapido', engine: 'whack', color: '#F4A261', target: '🧸', decoy: '📦' },
  { id: 'whack_coracao', title: 'Coração Saudável', emoji: '💖', cat: 'rapido', engine: 'whack', color: '#2EC4B6', target: '💖', decoy: '🦠' },
  { id: 'whack_sapato', title: 'Sapato Fujão', emoji: '👟', cat: 'rapido', engine: 'whack', color: '#F25C78', target: '👟', decoy: '🧦' },
  { id: 'whack_borboleta', title: 'Borboleta no Parque', emoji: '🦋', cat: 'rapido', engine: 'whack', color: '#9B5DE5', target: '🦋', decoy: '🍃' },

  /* ===== 5. JOGO DA MEMÓRIA (6 jogos) ===== */
  { id: 'mem_roupas', title: 'Memória das Roupas', emoji: '👗', cat: 'memoria', engine: 'memory', color: '#B388EB', pairs: ['👗', '👕', '👖', '🧥', '👑', '🎀'] },
  { id: 'mem_sapatos', title: 'Memória dos Sapatos', emoji: '👠', cat: 'memoria', engine: 'memory', color: '#FF70A6', pairs: ['👟', '👠', '🥾', '🩰', '👡', '👢'] },
  { id: 'mem_pets', title: 'Memória dos Pets', emoji: '🐾', cat: 'memoria', engine: 'memory', color: '#F4A261', pairs: ['🐶', '🐱', '🐰', '🐦', '🦄', '🐢'] },
  { id: 'mem_brinquedos', title: 'Memória Brinquedos', emoji: '🎈', cat: 'memoria', engine: 'memory', color: '#FF9F1C', pairs: ['🧸', '⚽', '🚂', '🪁', '🎁', '🤖'] },
  { id: 'mem_restaurante', title: 'Memória do Chef', emoji: '🍝', cat: 'memoria', engine: 'memory', color: '#E63946', pairs: ['🍝', '🍕', '🍰', '🧁', '🍦', '🧃'] },
  { id: 'mem_medico', title: 'Memória do Médico', emoji: '🩺', cat: 'memoria', engine: 'memory', color: '#2EC4B6', pairs: ['🩺', '🩹', '💊', '🌡️', '🏥', '💖'] },

  /* ===== 6. SIMON / SEQUÊNCIA MUSICAL (5 jogos) ===== */
  { id: 'simon_piano', title: 'Pianinho Mágico', emoji: '🎹', cat: 'musica', engine: 'simon', color: '#FF9F1C', pads: ['🎵', '🎶', '⭐', '💖'] },
  { id: 'simon_cinema', title: 'Luzes do Cinema', emoji: '✨', cat: 'musica', engine: 'simon', color: '#5E60CE', pads: ['🎬', '🍿', '🌟', '🎟️'] },
  { id: 'simon_arcoiris', title: 'Arco-íris Musical', emoji: '🌈', cat: 'musica', engine: 'simon', color: '#3DB884', pads: ['❤️', '💛', '💚', '💙'] },
  { id: 'simon_salao', title: 'Cores do Salão', emoji: '💄', cat: 'musica', engine: 'simon', color: '#C77DFF', pads: ['🎀', '💇', '💅', '🌸'] },
  { id: 'simon_casas', title: 'Campainha das Casas', emoji: '🔔', cat: 'musica', engine: 'simon', color: '#F25C78', pads: ['🏠', '🏡', '🏘️', '🏰'] },

  /* ===== 7. COMBINE O PEDIDO (5 jogos) ===== */
  { id: 'match_sorvete', title: 'Pedido da Sorveteria', emoji: '🍨', cat: 'lojas', engine: 'match', color: '#FF99C8', pool: ['🍦', '🍨', '🍧', '🧁', '🍓', '🍫'] },
  { id: 'match_restaurante', title: 'Prato do Restaurante', emoji: '🍰', cat: 'lojas', engine: 'match', color: '#E63946', pool: ['🍝', '🍕', '🍰', '🥗', '🧃', '🍲'] },
  { id: 'match_medico', title: 'Kit da Consulta', emoji: '🩹', cat: 'lojas', engine: 'match', color: '#2EC4B6', pool: ['🩺', '🩹', '🌡️', '💊', '💖', '⭐'] },
  { id: 'match_sapatos', title: 'Vitrine de Sapatos', emoji: '🥾', cat: 'lojas', engine: 'match', color: '#FF70A6', pool: ['👟', '👠', '🥾', '🩰', '👡', '👢'] },
  { id: 'match_roupas', title: 'Pedido do Depósito', emoji: '🛍️', cat: 'lojas', engine: 'match', color: '#7D5FFF', pool: ['👗', '👕', '👖', '👑', '🎒', '🕶️'] },

  /* ===== 8. ACHE O DIFERENTE (4 jogos) ===== */
  { id: 'odd_sapatos', title: 'Qual Sapato é Diferente?', emoji: '🩰', cat: 'escola', engine: 'odd', color: '#FF70A6', pairs: [['👟', '🥾'], ['👠', '🩰'], ['👡', '👢']] },
  { id: 'odd_pets', title: 'Qual Pet é Diferente?', emoji: '🐱', cat: 'escola', engine: 'odd', color: '#F4A261', pairs: [['🐶', '🐱'], ['🐰', '🐻'], ['🐦', '🐥'], ['🦄', '🐴']] },
  { id: 'odd_doces', title: 'Qual Doce é Diferente?', emoji: '🍩', cat: 'escola', engine: 'odd', color: '#F25C78', pairs: [['🧁', '🍰'], ['🍦', '🍧'], ['🍩', '🍪']] },
  { id: 'odd_chapeus', title: 'Qual Chapéu é Diferente?', emoji: '👑', cat: 'escola', engine: 'odd', color: '#F7B731', pairs: [['👑', '🎩'], ['🧢', '👒'], ['🎀', '🌸']] },

  /* ===== 9. ORDEM & CONTAGEM (4 jogos) ===== */
  { id: 'order_1a9', title: 'Estoure do 1 até 9!', emoji: '🔢', cat: 'escola', engine: 'order', color: '#F9C74F', mode: 'numbers' },
  { id: 'order_abc', title: 'Alfabeto A até I!', emoji: '🔤', cat: 'escola', engine: 'order', color: '#3DB884', mode: 'letters' },
  { id: 'count_estrelas', title: 'Conte as Estrelas!', emoji: '🌟', cat: 'escola', engine: 'count', color: '#7D5FFF', icon: '⭐' },
  { id: 'count_pets', title: 'Conte os Bichinhos!', emoji: '🐰', cat: 'escola', engine: 'count', color: '#F4A261', icon: '🐾' },

  /* ===== 10. QUIZ DIVERTIDO — 7 ANOS (6 jogos) ===== */
  { id: 'quiz_cores', title: 'Quiz das Cores', emoji: '🎨', cat: 'musica', engine: 'quiz', color: '#FF5E9C', topic: 'cores' },
  { id: 'quiz_soma', title: 'Continha Rápida (+)', emoji: '➕', cat: 'escola', engine: 'quiz', color: '#4DA6FF', topic: 'soma' },
  { id: 'quiz_sub', title: 'Continha de Menos (-)', emoji: '➖', cat: 'escola', engine: 'quiz', color: '#5E60CE', topic: 'sub' },
  { id: 'quiz_bichos', title: 'Bichos & Sons', emoji: '🦄', cat: 'escola', engine: 'quiz', color: '#3DB884', topic: 'bichos' },
  { id: 'quiz_cidade', title: 'Lugares da Cidade', emoji: '🗺️', cat: 'escola', engine: 'quiz', color: '#F7B731', topic: 'cidade' },
  { id: 'quiz_clima', title: 'Roupa do Clima', emoji: '☔', cat: 'lojas', engine: 'quiz', color: '#4CC9F0', topic: 'clima' },

  /* ===== 11. JOGO DA VELHA & CAÇA AO TESOURO (+4 clássicos = 56 jogos!) ===== */
  { id: 'ttt_flores', title: 'Velha das Flores', emoji: '🌸', cat: 'escola', engine: 'tictactoe', color: '#F25C78', p1Icon: '🌸', p2Icon: '⭐' },
  { id: 'ttt_pets', title: 'Velha dos Pets', emoji: '🐶', cat: 'escola', engine: 'tictactoe', color: '#F4A261', p1Icon: '🐶', p2Icon: '🐱' },
  { id: 'treas_praia', title: 'Tesouro na Praia', emoji: '💎', cat: 'rapido', engine: 'treasure', color: '#4CC9F0', cover: '🏖️', gem: '💎', empty: '🐚' },
  { id: 'treas_casa', title: 'Presente Escondido', emoji: '🎁', cat: 'lojas', engine: 'treasure', color: '#7D5FFF', cover: '📦', gem: '🎁', empty: '🎈' },

  /* ===== 12. BALÕES SUBINDO & LABIRINTO (+4 = 60 MINIJOGOS!) ===== */
  { id: 'bal_festa', title: 'Balões da Festa', emoji: '🎈', cat: 'rapido', engine: 'balloon', color: '#F25C78', items: ['🎈', '🎉', '🎀'], bonus: '🎁' },
  { id: 'bal_banho', title: 'Bolhas do Pet Shop', emoji: '🫧', cat: 'rapido', engine: 'balloon', color: '#4CC9F0', items: ['🫧', '💧', '⭐'], bonus: '👑' },
  { id: 'maze_casa', title: 'Caminho até a Casa', emoji: '🏠', cat: 'escola', engine: 'maze', color: '#3DB884', goal: '🏠', block: '🌧️' },
  { id: 'maze_castelo', title: 'Trilha do Castelo', emoji: '🏰', cat: 'escola', engine: 'maze', color: '#F7B731', goal: '🏰', block: '🪨' },
];
