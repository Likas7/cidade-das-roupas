/* Cidade das Roupas — Catálogo Completo: Estampas, Profissões, Fantasias, Asas e Comidas! */
window.Jogo = window.Jogo || {};
window.Jogo.Data = window.Jogo.Data || {};

window.Jogo.Data.CLOTHES_COLORS = [
  { id: '#FF5E9C', label: 'Rosa' },
  { id: '#FF6B6B', label: 'Coral' },
  { id: '#FF9F1C', label: 'Laranja' },
  { id: '#FFD166', label: 'Amarelo' },
  { id: '#2ECC71', label: 'Verde' },
  { id: '#2EC4B6', label: 'Turquesa' },
  { id: '#3B8EDB', label: 'Azul' },
  { id: '#6C5CE7', label: 'Roxo' },
  { id: '#B388EB', label: 'Lilás' },
  { id: '#FFFFFF', label: 'Branco' },
  { id: '#3A3A4A', label: 'Preto' },
  { id: '#C68B59', label: 'Marrom' },
];

window.Jogo.Data.CLOTHES_PATTERNS = [
  { id: 'liso', label: 'Liso', emoji: '⬜' },
  { id: 'listras', label: 'Listras', emoji: '🦓' },
  { id: 'bolinhas', label: 'Bolinhas', emoji: '⚪' },
  { id: 'coracoes', label: 'Corações', emoji: '💖' },
  { id: 'estrelas', label: 'Estrelas', emoji: '⭐' },
  { id: 'arcoiris', label: 'Arco-íris', emoji: '🌈' },
  { id: 'tiedye', label: 'Tie-Dye', emoji: '🎨' },
];

window.Jogo.Data.WARDROBE_CATEGORIES = [
  { id: 'tops', label: 'Blusas', emoji: '👕' },
  { id: 'bottoms', label: 'Calças & Saias', emoji: '👖' },
  { id: 'dresses', label: 'Vestidos & Fantasias', emoji: '👗' },
  { id: 'shoes', label: 'Sapatos', emoji: '👟' },
  { id: 'hats', label: 'Chapéus & Tiaras', emoji: '👑' },
  { id: 'accessories', label: 'Asas & Acessórios', emoji: '🦋' },
];

window.Jogo.Data.CLOTHES = {
  tops: [
    { id: 'camiseta', label: 'Camiseta' },
    { id: 'camiseta_coracao', label: 'Com Coração' },
    { id: 'blusa_listras', label: 'Listrada' },
    { id: 'moletom', label: 'Moletom' },
    { id: 'jaqueta', label: 'Jaqueta' },
    { id: 'regata_estrela', label: 'Estrelinha' },
    { id: 'blusa_babado', label: 'Com Babado' },
  ],
  bottoms: [
    { id: 'jeans', label: 'Calça Jeans' },
    { id: 'calca_colorida', label: 'Calça Legal' },
    { id: 'shorts', label: 'Shorts' },
    { id: 'saia_rodada', label: 'Saia Rodada' },
    { id: 'saia_pregas', label: 'Saia Pregas' },
  ],
  dresses: [
    { id: 'none', label: 'Sem vestido' },
    { id: 'vestido_festa', label: 'Vestido Festa' },
    { id: 'vestido_poa', label: 'Vestido Bolinha' },
    { id: 'vestido_princesa', label: 'Princesa' },
    { id: 'bailarina', label: 'Bailarina' },
    { id: 'pijama', label: 'Pijama Fofo' },
    { id: 'macacao', label: 'Macacão' },
    { id: 'jaleco_medico', label: 'Jaleco Médico' },
    { id: 'chef_roupa', label: 'Chef Chique' },
    { id: 'astronauta', label: 'Astronauta' },
    { id: 'policial', label: 'Policial' },
    { id: 'vestido_sereia', label: 'Sereia Mágica' },
  ],
  shoes: [
    { id: 'none', label: 'Descalço' },
    { id: 'tenis', label: 'Tênis' },
    { id: 'tenis_esporte', label: 'Tênis Turbo' },
    { id: 'sapatilha', label: 'Sapatilha' },
    { id: 'bota', label: 'Botinha' },
    { id: 'sandalia', label: 'Sandália' },
    { id: 'salto_fofo', label: 'Sapatinho Chique' },
  ],
  hats: [
    { id: 'none', label: 'Sem chapéu' },
    { id: 'laco', label: 'Laço' },
    { id: 'coroa', label: 'Coroa' },
    { id: 'tiara_unicornio', label: 'Unicórnio' },
    { id: 'orelha_coelho', label: 'Coelhinho' },
    { id: 'tiara_gatinho', label: 'Gatinho' },
    { id: 'bone', label: 'Boné' },
    { id: 'gorro', label: 'Gorrinho' },
    { id: 'chapeu_chef', label: 'Chef Chique' },
    { id: 'capacete_astro', label: 'Astronauta' },
    { id: 'quepe_policia', label: 'Policial' },
    { id: 'coroa_diamante', label: 'Coroa Diamante' },
  ],
  accessories: [
    { id: 'none', label: 'Nenhum' },
    { id: 'asas_fada', label: 'Asas de Fada' },
    { id: 'asas_borboleta', label: 'Asas Borboleta' },
    { id: 'asas_arcoiris', label: 'Asas Arco-íris' },
    { id: 'capa_heroina', label: 'Capa Heroína' },
    { id: 'oculos_estrela', label: 'Óculos Estrela' },
    { id: 'oculos_coracao', label: 'Óculos Coração' },
    { id: 'fone_ouvido', label: 'Fone Musical' },
    { id: 'oculos_redondo', label: 'Óculos Redondo' },
    { id: 'oculos_sol', label: 'Óculos de Sol' },
    { id: 'mochila', label: 'Mochila' },
    { id: 'bolsa', label: 'Bolsa' },
    { id: 'colar_perola', label: 'Colar Pérolas' },
    { id: 'estetoscopio', label: 'Estetoscópio' },
    { id: 'cachecol', label: 'Cachecol' },
  ],
};

window.Jogo.Data.HAND_ITEMS = [
  { id: 'none', label: 'Nada', emoji: '✋' },
  { id: 'ursinho', label: 'Ursinho', emoji: '🧸' },
  { id: 'bola', label: 'Bola', emoji: '⚽' },
  { id: 'boneca', label: 'Boneca', emoji: '🪆' },
  { id: 'suco', label: 'Suco Chique', emoji: '🧃', edible: true },
  { id: 'bolo', label: 'Bolinho', emoji: '🧁', edible: true },
  { id: 'pizza', label: 'Pizza', emoji: '🍕', edible: true },
  { id: 'sorvete', label: 'Sorvete', emoji: '🍦', edible: true },
  { id: 'pipoca', label: 'Pipoca', emoji: '🍿', edible: true },
  { id: 'curativo', label: 'Curativo', emoji: '🩹' },
  { id: 'varinha', label: 'Varinha', emoji: '🪄' },
  { id: 'sacola', label: 'Sacola', emoji: '🛍️' },
  { id: 'balde', label: 'Baldinho', emoji: '🪣' },
  { id: 'livro', label: 'Livrinho', emoji: '📘' },
];

window.Jogo.Data.FASHION_MISSIONS = [
  {
    id: 'restaurante_chique',
    title: 'Jantar no Restaurante Chique!',
    text: 'Vista um Vestido Festa, Princesa ou Sapatinho Chique!',
    check: (o) => o.dress === 'vestido_festa' || o.dress === 'vestido_princesa' || o.shoes === 'salto_fofo' || o.hat === 'coroa',
  },
  {
    id: 'dia_medico',
    title: 'Dia de Médica(o)!',
    text: 'Coloque o Jaleco Médico ou o Estetoscópio!',
    check: (o) => o.dress === 'jaleco_medico' || o.accessory === 'estetoscopio',
  },
  {
    id: 'fada_magica',
    title: 'Fada ou Unicórnio Mágico!',
    text: 'Use Asas de Fada, Asas Borboleta ou Tiara de Unicórnio!',
    check: (o) => o.accessory === 'asas_fada' || o.accessory === 'asas_borboleta' || o.hat === 'tiara_unicornio',
  },
  {
    id: 'festa_pijama',
    title: 'Festa do Pijama!',
    text: 'Vista o Pijama Fofo para a festa na Casa Azul!',
    check: (o) => o.dress === 'pijama',
  },
  {
    id: 'chef_estrelado',
    title: 'Chef de Cozinha!',
    text: 'Coloque a roupa de Chef Chique ou o Chapéu de Chef!',
    check: (o) => o.dress === 'chef_roupa' || o.hat === 'chapeu_chef',
  },
  {
    id: 'super_heroina',
    title: 'Aventura de Heroína / Astronauta!',
    text: 'Coloque a Capa Heroína ou a roupa de Astronauta!',
    check: (o) => o.accessory === 'capa_heroina' || o.dress === 'astronauta' || o.hat === 'capacete_astro',
  },
  {
    id: 'estampa_alegre',
    title: 'Look Estampado!',
    text: 'Escolha uma estampa (Bolinhas, Corações, Estrelas ou Arco-íris)!',
    check: (o) => (o.topPattern && o.topPattern !== 'liso') || (o.dressPattern && o.dressPattern !== 'liso'),
  },
];

window.Jogo.Data.SPEECH_PHRASES = [
  'Oi, amigos! 👋',
  'Que fome! 😋',
  'Adorei sua roupa! 💖',
  'Vamos brincar! 🎉',
  'Que lugar chique! ✨',
  'Estou ótimo(a)! ⭐',
  'Que soninho... 😴',
];
