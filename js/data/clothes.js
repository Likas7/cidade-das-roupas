/* Cidade das Roupas — Catálogo do Depósito de Roupas e Loja de Sapatos
 * Quer criar uma roupa nova? Basta adicionar um item na lista correspondente abaixo!
 */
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

window.Jogo.Data.WARDROBE_CATEGORIES = [
  { id: 'tops', label: 'Blusas', emoji: '👕' },
  { id: 'bottoms', label: 'Calças & Saias', emoji: '👖' },
  { id: 'dresses', label: 'Vestidos', emoji: '👗' },
  { id: 'shoes', label: 'Sapatos', emoji: '👟' },
  { id: 'hats', label: 'Chapéus', emoji: '👑' },
  { id: 'accessories', label: 'Acessórios', emoji: '🎒' },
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
    { id: 'macacao', label: 'Macacão' },
    { id: 'jaleco_medico', label: 'Jaleco Médico' },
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
    { id: 'bone', label: 'Boné' },
    { id: 'tiara_gatinho', label: 'Gatinho' },
    { id: 'gorro', label: 'Gorrinho' },
    { id: 'chapeu_chef', label: 'Chef Chique' },
  ],
  accessories: [
    { id: 'none', label: 'Nenhum' },
    { id: 'oculos_redondo', label: 'Óculos Redondo' },
    { id: 'oculos_sol', label: 'Óculos de Sol' },
    { id: 'mochila', label: 'Mochila' },
    { id: 'bolsa', label: 'Bolsa' },
    { id: 'colar_perola', label: 'Colar Pérolas' },
    { id: 'estetoscopio', label: 'Estetoscópio' },
    { id: 'cachecol', label: 'Cachecol' },
  ],
};

/* Itens que o personagem pode segurar na mão dentro da cidade */
window.Jogo.Data.HAND_ITEMS = [
  { id: 'none', label: 'Nada', emoji: '✋' },
  { id: 'ursinho', label: 'Ursinho', emoji: '🧸' },
  { id: 'bola', label: 'Bola', emoji: '⚽' },
  { id: 'boneca', label: 'Boneca', emoji: '🪆' },
  { id: 'suco', label: 'Suco Chique', emoji: '🧃' },
  { id: 'bolo', label: 'Bolinho', emoji: '🧁' },
  { id: 'curativo', label: 'Curativo', emoji: '🩹' },
  { id: 'varinha', label: 'Varinha', emoji: '🪄' },
  { id: 'sacola', label: 'Sacola', emoji: '🛍️' },
];
