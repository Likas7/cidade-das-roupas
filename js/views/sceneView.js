/* Cidade das Roupas — 16 Cenários Vivos e Interativos!
 * Comida comestível, móveis que funcionam, pintar casas, brinquedos interativos,
 * consulta médica de verdade, balões de fala, reações, foto, levar todos e andar virando!
 */
window.Jogo = window.Jogo || {};
window.Jogo.Views = window.Jogo.Views || {};

(function () {
  const HOUSE_PALETTES = [
    { wall: '#FFE0EE', floor: '#F4C7D8', label: 'Rosa' },
    { wall: '#DDF1FF', floor: '#B6DCFF', label: 'Azul' },
    { wall: '#FFF6CC', floor: '#FDE08D', label: 'Amarelo' },
    { wall: '#E9D8FD', floor: '#D6BCFA', label: 'Lilás' },
    { wall: '#D8F8E8', floor: '#A7F3D0', label: 'Menta' },
    { wall: '#FFE5D0', floor: '#FBC7A4', label: 'Pêssego' },
  ];

  const PIANO_NOTES = [
    { label: 'Dó', freq: 523.25, color: '#FF5E9C' },
    { label: 'Ré', freq: 587.33, color: '#FF9F1C' },
    { label: 'Mi', freq: 659.25, color: '#FFD166' },
    { label: 'Fá', freq: 698.46, color: '#2ECC71' },
    { label: 'Sol', freq: 783.99, color: '#3B8EDB' },
  ];

  function skyGradient(timeOfDay) {
    if (timeOfDay === 'noite') return ['#1C2559', '#394687'];
    if (timeOfDay === 'tarde') return ['#FF9A62', '#FFD6A5'];
    return ['#7AD7FF', '#DDF7FF'];
  }

  function renderBackground(place, timeOfDay) {
    const [sky1, sky2] = skyGradient(timeOfDay);
    const customColors = window.Jogo.State.data.houseColors[place.id];
    const wall = (customColors && customColors.wall) || place.defaultWall || '#FFE0EE';
    const floor = (customColors && customColors.floor) || place.defaultFloor || '#F4C7D8';

    const baseWindow = `
      <defs>
        <linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${sky1}"/>
          <stop offset="100%" stop-color="${sky2}"/>
        </linearGradient>
      </defs>`;
    const baseboard = `<rect y="454" width="1200" height="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="3.5"/>`;

    switch (place.theme) {
      case 'casa1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="440" y="90" width="320" height="200" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <rect x="448" y="98" width="304" height="184" rx="14" fill="none" stroke="#FFF8EE" stroke-width="8"/>
          <line x1="600" y1="94" x2="600" y2="286" stroke="#2B2438" stroke-width="5"/>
          <rect x="130" y="340" width="290" height="135" rx="30" fill="#F25C78" stroke="#2B2438" stroke-width="6"/>
          <rect x="120" y="395" width="310" height="82" rx="22" fill="#FF8CA3" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="600" cy="580" rx="320" ry="68" fill="#FFF8EE" stroke="#2B2438" stroke-width="4" opacity="0.9"/>
          <rect x="900" y="130" width="120" height="110" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <circle cx="960" cy="185" r="24" fill="#F7B731" stroke="#2B2438" stroke-width="4"/>
          <rect x="926" y="388" width="68" height="72" rx="12" fill="#E76F51" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="960" cy="360" rx="46" ry="38" fill="#3DB884" stroke="#2B2438" stroke-width="5"/>`;

      case 'casa2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="450" y="90" width="300" height="190" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <line x1="600" y1="90" x2="600" y2="280" stroke="#2B2438" stroke-width="5"/>
          <rect x="110" y="330" width="310" height="145" rx="20" fill="#4DA6FF" stroke="#2B2438" stroke-width="6"/>
          <rect x="125" y="316" width="92" height="44" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="610" cy="575" rx="290" ry="62" fill="#F7B731" stroke="#2B2438" stroke-width="4" opacity="0.88"/>
          <rect x="860" y="185" width="190" height="270" rx="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <line x1="860" y1="275" x2="1050" y2="275" stroke="#2B2438" stroke-width="5"/>
          <line x1="860" y1="365" x2="1050" y2="365" stroke="#2B2438" stroke-width="5"/>
          <rect x="885" y="220" width="24" height="52" rx="4" fill="#F25C78" stroke="#2B2438" stroke-width="3.5"/>
          <rect x="915" y="232" width="24" height="40" rx="4" fill="#3DB884" stroke="#2B2438" stroke-width="3.5"/>
          <rect x="945" y="216" width="24" height="56" rx="4" fill="#7D5FFF" stroke="#2B2438" stroke-width="3.5"/>`;

      case 'casa3':
        return `${baseWindow}
          <rect width="1200" height="700" fill="${wall}"/>
          <rect y="460" width="1200" height="240" fill="${floor}"/>
          ${baseboard}
          <rect x="430" y="85" width="340" height="195" rx="20" fill="url(#winSky)" stroke="#2B2438" stroke-width="6"/>
          <rect x="120" y="290" width="230" height="170" rx="16" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="150" y="340" width="170" height="90" rx="10" fill="#FFE08A" stroke="#2B2438" stroke-width="4"/>
          <rect x="820" y="325" width="250" height="140" rx="18" fill="#F7B731" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="600" cy="580" rx="300" ry="62" fill="#FFF8EE" stroke="#2B2438" stroke-width="4" opacity="0.85"/>`;

      case 'brinquedos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF3DF"/>
          <rect y="465" width="1200" height="235" fill="#F5CFA0"/>
          ${baseboard}
          <rect x="90" y="118" width="1020" height="22" rx="10" fill="#FF9F1C" stroke="#2B2438" stroke-width="5"/>
          <rect x="90" y="246" width="1020" height="22" rx="10" fill="#3DB884" stroke="#2B2438" stroke-width="5"/>
          <rect x="90" y="374" width="1020" height="22" rx="10" fill="#F25C78" stroke="#2B2438" stroke-width="5"/>
          <!-- Brinquedos desenhados em SVG -->
          <circle cx="210" cy="86" r="28" fill="#D99B66" stroke="#2B2438" stroke-width="4.5"/><circle cx="190" cy="64" r="10" fill="#D99B66" stroke="#2B2438" stroke-width="4"/><circle cx="230" cy="64" r="10" fill="#D99B66" stroke="#2B2438" stroke-width="4"/>
          <rect x="420" y="62" width="54" height="54" rx="10" fill="#4DA6FF" stroke="#2B2438" stroke-width="4.5"/><text x="447" y="100" text-anchor="middle" font-size="32" font-weight="900" fill="#FFF">A</text>
          <rect x="484" y="72" width="44" height="44" rx="8" fill="#F7B731" stroke="#2B2438" stroke-width="4.5"/><text x="506" y="104" text-anchor="middle" font-size="26" font-weight="900" fill="#2B2438">B</text>
          <rect x="780" y="58" width="66" height="58" rx="10" fill="#F25C78" stroke="#2B2438" stroke-width="4.5"/><line x1="813" y1="58" x2="813" y2="116" stroke="#F7B731" stroke-width="8"/>
          <circle cx="260" cy="212" r="32" fill="#F25C78" stroke="#2B2438" stroke-width="4.5"/><path d="M232,212 Q260,192 288,212" fill="none" stroke="#FFF8EE" stroke-width="5"/>
          <rect x="550" y="188" width="96" height="56" rx="14" fill="#7D5FFF" stroke="#2B2438" stroke-width="4.5"/><circle cx="574" cy="244" r="12" fill="#2B2438"/><circle cx="624" cy="244" r="12" fill="#2B2438"/>
          <polygon points="890,244 925,176 960,244" fill="#F7B731" stroke="#2B2438" stroke-width="4.5"/>`;

      case 'restaurante':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF3E4"/>
          <rect y="465" width="1200" height="235" fill="#B82936"/>
          ${baseboard}
          <path d="M0,0 L165,0 L95,465 L0,465 Z" fill="#8C1D28" stroke="#2B2438" stroke-width="5"/>
          <path d="M1200,0 L1035,0 L1105,465 L1200,465 Z" fill="#8C1D28" stroke="#2B2438" stroke-width="5"/>
          <line x1="600" y1="0" x2="600" y2="75" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="600" cy="95" rx="100" ry="26" fill="#F7B731" stroke="#2B2438" stroke-width="5"/>
          <circle cx="535" cy="95" r="10" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <circle cx="600" cy="95" r="12" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <circle cx="665" cy="95" r="10" fill="#FFF8EE" stroke="#2B2438" stroke-width="3"/>
          <rect x="200" y="350" width="210" height="125" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <rect x="790" y="350" width="210" height="125" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <rect x="490" y="320" width="220" height="150" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5"/>
          <ellipse cx="600" cy="312" rx="44" ry="12" fill="#F7B731" stroke="#2B2438" stroke-width="4"/>`;

      case 'medico1':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E6FAF7"/>
          <rect y="465" width="1200" height="235" fill="#B8EDE5"/>
          ${baseboard}
          <circle cx="600" cy="140" r="64" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="586" y="102" width="28" height="76" rx="6" fill="#E63946"/>
          <rect x="562" y="126" width="76" height="28" rx="6" fill="#E63946"/>
          <rect x="140" y="355" width="320" height="110" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="155" y="330" width="78" height="36" rx="12" fill="#A8DADC" stroke="#2B2438" stroke-width="4"/>
          <rect x="820" y="210" width="220" height="255" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <path d="M850,290 L895,290 L912,250 L934,325 L954,290 L1010,290" fill="none" stroke="#E63946" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

      case 'medico2':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#E8F6FF"/>
          <rect y="465" width="1200" height="235" fill="#C2E4FF"/>
          ${baseboard}
          <rect x="440" y="75" width="320" height="110" rx="24" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <text x="600" y="148" text-anchor="middle" font-size="48" font-weight="800" fill="#2B2438">★ CLÍNICA ★</text>
          <rect x="740" y="355" width="320" height="110" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <rect x="970" y="330" width="75" height="36" rx="12" fill="#90E0EF" stroke="#2B2438" stroke-width="4"/>
          <rect x="140" y="220" width="220" height="245" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <circle cx="250" cy="340" r="44" fill="#4DA6FF" stroke="#2B2438" stroke-width="5"/>`;

      case 'sapatos':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFEAF2"/>
          <rect y="465" width="1200" height="235" fill="#F8C6DA"/>
          ${baseboard}
          <rect x="110" y="140" width="980" height="22" rx="10" fill="#F25C78" stroke="#2B2438" stroke-width="5"/>
          <rect x="110" y="285" width="980" height="22" rx="10" fill="#7D5FFF" stroke="#2B2438" stroke-width="5"/>
          <!-- Sapatos ilustrados na vitrine -->
          <path d="M180,138 L188,104 L218,104 L232,124 L256,124 L256,138 Z" fill="#4DA6FF" stroke="#2B2438" stroke-width="4.5"/>
          <path d="M440,138 L448,96 L478,96 L484,124 L512,124 L512,138 Z" fill="#F7B731" stroke="#2B2438" stroke-width="4.5"/>
          <path d="M700,138 L710,108 L738,108 L754,126 L776,126 L776,138 Z" fill="#3DB884" stroke="#2B2438" stroke-width="4.5"/>
          <path d="M930,138 L938,94 L972,94 L976,124 L1002,124 L1002,138 Z" fill="#F25C78" stroke="#2B2438" stroke-width="4.5"/>
          <ellipse cx="320" cy="276" rx="38" ry="14" fill="#FF8CA3" stroke="#2B2438" stroke-width="4.5"/>
          <ellipse cx="600" cy="276" rx="38" ry="14" fill="#7D5FFF" stroke="#2B2438" stroke-width="4.5"/>
          <ellipse cx="880" cy="276" rx="38" ry="14" fill="#F7B731" stroke="#2B2438" stroke-width="4.5"/>
          <rect x="455" y="385" width="290" height="80" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <text x="600" y="436" text-anchor="middle" font-size="28" font-weight="800" fill="#2B2438">TAPETE DE PROVA</text>`;

      case 'parque':
        return `${baseWindow}
          <rect width="1200" height="440" fill="url(#winSky)"/>
          <rect y="420" width="1200" height="280" fill="#76D383" stroke="#2B2438" stroke-width="5"/>
          <circle cx="960" cy="115" r="52" fill="#F7B731" stroke="#2B2438" stroke-width="5"/>
          <!-- Árvore ilustrada -->
          <rect x="835" y="260" width="54" height="175" rx="14" fill="#9C6644" stroke="#2B2438" stroke-width="5.5"/>
          <circle cx="862" cy="215" r="88" fill="#3DB884" stroke="#2B2438" stroke-width="5.5"/>
          <circle cx="795" cy="240" r="56" fill="#52B788" stroke="#2B2438" stroke-width="5"/>
          <circle cx="928" cy="242" r="54" fill="#52B788" stroke="#2B2438" stroke-width="5"/>
          <!-- Balanço -->
          <path d="M180,450 L250,180 L430,180 L500,450" fill="none" stroke="#E76F51" stroke-width="14" stroke-linecap="round"/>
          <path d="M180,450 L250,180 L430,180 L500,450" fill="none" stroke="#2B2438" stroke-width="4" stroke-linecap="round"/>
          <line x1="295" y1="180" x2="295" y2="395" stroke="#2B2438" stroke-width="5"/>
          <line x1="375" y1="180" x2="375" y2="395" stroke="#2B2438" stroke-width="5"/>
          <rect x="280" y="392" width="110" height="18" rx="9" fill="#F7B731" stroke="#2B2438" stroke-width="4.5"/>
          <!-- Flores em SVG -->
          <circle cx="620" cy="520" r="14" fill="#F25C78" stroke="#2B2438" stroke-width="3.5"/><circle cx="620" cy="520" r="5" fill="#F7B731"/>
          <circle cx="685" cy="545" r="14" fill="#FFF8EE" stroke="#2B2438" stroke-width="3.5"/><circle cx="685" cy="545" r="5" fill="#F7B731"/>
          <circle cx="755" cy="518" r="14" fill="#7D5FFF" stroke="#2B2438" stroke-width="3.5"/><circle cx="755" cy="518" r="5" fill="#F7B731"/>`;

      case 'sorveteria':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF2F8"/>
          <rect y="465" width="1200" height="235" fill="#F9CCE2"/>
          ${baseboard}
          <path d="M0,0 L1200,0 L1200,88 Q1140,118 1080,88 Q1020,118 960,88 Q900,118 840,88 Q780,118 720,88 Q660,118 600,88 Q540,118 480,88 Q420,118 360,88 Q300,118 240,88 Q180,118 120,88 Q60,118 0,88 Z" fill="#F25C78" stroke="#2B2438" stroke-width="5"/>
          <rect x="130" y="310" width="460" height="155" rx="22" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <polygon points="225,310 255,310 240,362" fill="#F4A261" stroke="#2B2438" stroke-width="4"/><circle cx="240" cy="294" r="22" fill="#FF8CA3" stroke="#2B2438" stroke-width="4"/>
          <polygon points="345,310 375,310 360,362" fill="#F4A261" stroke="#2B2438" stroke-width="4"/><circle cx="360" cy="294" r="22" fill="#9BF6FF" stroke="#2B2438" stroke-width="4"/>
          <polygon points="465,310 495,310 480,362" fill="#F4A261" stroke="#2B2438" stroke-width="4"/><circle cx="480" cy="294" r="22" fill="#F7B731" stroke="#2B2438" stroke-width="4"/>
          <rect x="760" y="355" width="240" height="110" rx="22" fill="#A8E6FF" stroke="#2B2438" stroke-width="6"/>`;

      case 'praia': {
        const castleLvl = ((window.Jogo.State.data.sceneProps || {}).sandCastle || 1);
        const castleTowers = castleLvl >= 2
          ? `<rect x="235" y="472" width="46" height="58" rx="6" fill="#F4C97A" stroke="#2B2438" stroke-width="4"/><polygon points="230,472 258,442 286,472" fill="#F25C78" stroke="#2B2438" stroke-width="4"/>`
          : '';
        const castleTop = castleLvl >= 3
          ? `<rect x="175" y="492" width="38" height="44" rx="5" fill="#F4C97A" stroke="#2B2438" stroke-width="4"/><rect x="303" y="492" width="38" height="44" rx="5" fill="#F4C97A" stroke="#2B2438" stroke-width="4"/>`
          : '';
        return `${baseWindow}
          <rect width="1200" height="330" fill="url(#winSky)"/>
          <rect y="310" width="1200" height="145" fill="#38B6FF" stroke="#2B2438" stroke-width="5"/>
          <path d="M0,435 Q60,415 120,435 T240,435 T360,435 T480,435 T600,435 T720,435 T840,435 T960,435 T1080,435 T1200,435 L1200,700 L0,700 Z" fill="#FFE29A" stroke="#2B2438" stroke-width="5"/>
          <circle cx="200" cy="115" r="52" fill="#F7B731" stroke="#2B2438" stroke-width="5"/>
          <!-- Guarda-sol ilustrado -->
          <line x1="910" y1="260" x2="885" y2="510" stroke="#2B2438" stroke-width="9" stroke-linecap="round"/>
          <path d="M740,295 C750,185 1070,185 1080,295 Z" fill="#F25C78" stroke="#2B2438" stroke-width="5.5"/>
          <path d="M825,295 C835,205 985,205 995,295 Z" fill="#FFF8EE" stroke="#2B2438" stroke-width="4.5"/>
          <!-- Castelo de areia evolutivo -->
          <rect x="205" y="516" width="106" height="54" rx="8" fill="#F4C97A" stroke="#2B2438" stroke-width="4.5"/>
          ${castleTowers}${castleTop}`;
      }

      case 'escola': {
        const lessons = [
          ['A B C  •  1 2 3', '★ Escola Feliz ★'],
          ['2 + 3 = 5  •  4 + 4 = 8', '★ Matemática Divertida ★'],
          ['SOL • TERRA • LUA', '★ Viagem no Espaço ★'],
          ['HORA DE DESENHAR!', '★ Arte & Cores ★'],
        ];
        const lIdx = ((window.Jogo.State.data.sceneProps || {}).schoolLesson || 0) % lessons.length;
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF8E1"/>
          <rect y="465" width="1200" height="235" fill="#F7DDA0"/>
          ${baseboard}
          <rect x="260" y="95" width="680" height="235" rx="18" fill="#2D6A4F" stroke="#2B2438" stroke-width="8"/>
          <rect x="272" y="107" width="656" height="211" rx="12" fill="none" stroke="#D99B66" stroke-width="8"/>
          <text x="600" y="192" text-anchor="middle" font-size="46" fill="#FFF8EE" font-weight="800">${lessons[lIdx][0]}</text>
          <text x="600" y="264" text-anchor="middle" font-size="38" fill="#F7B731" font-weight="700">${lessons[lIdx][1]}</text>
          <rect x="280" y="375" width="220" height="90" rx="14" fill="#E0A96D" stroke="#2B2438" stroke-width="5.5"/>
          <rect x="700" y="375" width="220" height="90" rx="14" fill="#E0A96D" stroke="#2B2438" stroke-width="5.5"/>`;
      }

      case 'petshop':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#FFF3E0"/>
          <rect y="465" width="1200" height="235" fill="#F9D8A7"/>
          ${baseboard}
          <rect x="140" y="135" width="920" height="190" rx="26" fill="#FFF8EE" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="290" cy="275" rx="68" ry="26" fill="#F25C78" stroke="#2B2438" stroke-width="4.5"/>
          <ellipse cx="600" cy="275" rx="68" ry="26" fill="#4DA6FF" stroke="#2B2438" stroke-width="4.5"/>
          <ellipse cx="910" cy="275" rx="68" ry="26" fill="#3DB884" stroke="#2B2438" stroke-width="4.5"/>
          <text x="600" y="104" text-anchor="middle" font-size="42" font-weight="800" fill="#2B2438">PET SHOP DOS AMIGOS</text>`;

      case 'cinema': {
        const films = [
          { bg: '#FFFDF7', title: 'O CASTELO DO UNICÓRNIO', sub: 'Sessão Mágica' },
          { bg: '#DDF6FF', title: 'AVENTURA NO FUNDO DO MAR', sub: 'Sereias & Golfinhos' },
          { bg: '#1B224B', title: 'VIAGEM ÀS ESTRELAS', sub: 'Astronautas Corajosos', dark: true },
          { bg: '#FFF0F6', title: 'O GRANDE SHOW DOS PETS', sub: 'Comédia Fofa' },
        ];
        const fIdx = ((window.Jogo.State.data.sceneProps || {}).cinemaFilm || 0) % films.length;
        const film = films[fIdx];
        return `${baseWindow}
          <rect width="1200" height="700" fill="#2B244D"/>
          <rect y="465" width="1200" height="235" fill="#3F336E"/>
          <rect x="180" y="70" width="840" height="285" rx="18" fill="${film.bg}" stroke="#F7B731" stroke-width="10"/>
          <text x="600" y="205" text-anchor="middle" font-size="44" font-weight="800" fill="${film.dark ? '#F7B731' : '#2B2438'}">${film.title}</text>
          <text x="600" y="275" text-anchor="middle" font-size="30" font-weight="700" fill="${film.dark ? '#FFF8EE' : '#7D5FFF'}">${film.sub}</text>
          <rect x="250" y="392" width="145" height="90" rx="22" fill="#E63946" stroke="#2B2438" stroke-width="5"/>
          <rect x="528" y="392" width="145" height="90" rx="22" fill="#E63946" stroke="#2B2438" stroke-width="5"/>
          <rect x="805" y="392" width="145" height="90" rx="22" fill="#E63946" stroke="#2B2438" stroke-width="5"/>`;
      }

      case 'salao':
        return `${baseWindow}
          <rect width="1200" height="700" fill="#F8EDFF"/>
          <rect y="465" width="1200" height="235" fill="#E4C4FA"/>
          ${baseboard}
          <ellipse cx="600" cy="220" rx="145" ry="126" fill="#DFF6FF" stroke="#2B2438" stroke-width="6"/>
          <ellipse cx="600" cy="220" rx="133" ry="114" fill="none" stroke="#F7B731" stroke-width="7"/>
          <rect x="210" y="325" width="160" height="140" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5.5"/>
          <rect x="830" y="325" width="160" height="140" rx="18" fill="#FFF8EE" stroke="#2B2438" stroke-width="5.5"/>
          <rect x="510" y="365" width="180" height="102" rx="24" fill="#F25C78" stroke="#2B2438" stroke-width="5.5"/>`;

      default:
        return `<rect width="1200" height="700" fill="#E8F5FF"/>`;
    }
  }

  window.Jogo.Views.SceneView = {
    render(container, app, place) {
      const state = window.Jogo.State.data;
      const placements = window.Jogo.State.getPlacements(place.id);
      const selectedChar = window.Jogo.State.getSelectedChar();

      const charsHtml = placements
        .map((p) => {
          const ch = window.Jogo.State.getCharById(p.charId);
          if (!ch) return '';
          const isSel = ch.id === selectedChar.id;
          const speech = window.Jogo.State.getSpeech(ch.id);
          const poseClass = p.pose ? `pose-${p.pose}` : '';
          const facing = p.facing === -1 ? -1 : 1;
          return `
            <div
              class="scene-char ${isSel ? 'selected-char' : ''} ${poseClass}"
              data-char-id="${ch.id}"
              style="left:${p.x}%; top:${p.y}%;"
              title="Arraste ${ch.name} para qualquer lugar!"
            >
              ${speech ? `<div class="speech-bubble pop-in">${speech}</div>` : ''}
              ${p.pose === 'sleep' ? `<div class="sleep-zzz">Zzz 💤</div>` : ''}
              <div class="char-body-wrap" style="transform:scaleX(${facing});">
                ${window.Jogo.Renderer.renderCharacterSVG(ch)}
              </div>
              <div class="char-name-tag">${ch.name}</div>
            </div>`;
        })
        .join('');

      const handItems = (place.quickItems || [])
        .map((id) => window.Jogo.Data.HAND_ITEMS.find((i) => i.id === id))
        .filter(Boolean);

      const quickItemsHtml = handItems
        .map(
          (item) => `
          <button
            class="item-chip ${selectedChar.outfit.handItem === item.id ? 'active' : ''}"
            data-hand-item="${item.id}"
          >
            ${item.emoji} ${item.label}
          </button>`
        )
        .join('');

      const holdingItem = window.Jogo.Data.HAND_ITEMS.find(
        (i) => i.id === selectedChar.outfit.handItem
      );
      const eatBtn =
        holdingItem && holdingItem.edible
          ? `<button class="item-chip eat-chip" id="btn-eat-food">😋 Comer ${holdingItem.emoji}!</button>`
          : '';

      // Controles especiais de cada lugar!
      let specialControls = '';
      if (place.furniture) {
        specialControls += `<button class="item-chip" id="btn-furniture">${place.furniture.label}</button>`;
      }
      if (place.paintable) {
        specialControls += `<button class="item-chip" id="btn-paint-house">🎨 Pintar Casa</button>`;
        specialControls += `<button class="item-chip" id="btn-decor-house">🛋️ Decorar</button>`;
      }
      if (place.paintable || place.id === 'escola') {
        specialControls += `<button class="item-chip" id="btn-open-draw">🖍️ Desenhar</button>`;
      }
      if (place.paintable || place.id === 'restaurante' || place.id === 'sorveteria') {
        specialControls += `<button class="item-chip" id="btn-open-kitchen">🍳 Cozinhar</button>`;
      }
      if (place.id === 'cinema') {
        specialControls += `<button class="item-chip" id="btn-cinema-film">🎬 Trocar Filme</button>`;
      }
      if (place.id === 'escola') {
        specialControls += `<button class="item-chip" id="btn-school-lesson">📝 Mudar Aula</button>`;
      }
      if (place.id === 'praia') {
        specialControls += `<button class="item-chip" id="btn-sand-castle">🏰 Castelo de Areia</button>`;
      }
      if (selectedChar.pet && selectedChar.pet !== 'none') {
        specialControls += `<button class="item-chip" id="btn-pet-care">🐾 Cuidar do Pet</button>`;
      }
      if (place.clinic) {
        specialControls += `
          <button class="item-chip" id="btn-doc-heart">🩺 Coração</button>
          <button class="item-chip" id="btn-doc-temp">🌡️ Febre</button>
          <button class="item-chip" id="btn-doc-bandaid">🩹 Curativo</button>`;
      }
      if (place.toyShop) {
        specialControls += `
          <button class="item-chip" id="btn-toy-ball">⚽ Quicar</button>
          <button class="item-chip" id="btn-toy-gift">🎁 Presente</button>
          <button class="item-chip" id="btn-toy-piano">🎹 Pianinho</button>`;
      }
      if (place.petShop) {
        specialControls += window.Jogo.Data.PETS.map(
          (pet) => `<button class="item-chip ${selectedChar.pet === pet.id ? 'active' : ''}" data-pick-pet="${pet.id}">${pet.emoji} ${pet.label}</button>`
        ).join('');
      }

      const primaryBtn = place.wardrobeShortcut
        ? `<button class="btn btn-primary" id="btn-shoe-shop">👟 Sapatos</button>`
        : place.salon
        ? `<button class="btn btn-primary" id="btn-salon-hair">💇 Mudar Cabelo</button>`
        : `<button class="btn btn-primary" id="btn-quick-wardrobe">👗 Vestir</button>`;

      container.innerHTML = `
        <div class="scene-stage">
          <svg class="scene-bg-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
            ${renderBackground(place, state.timeOfDay)}
          </svg>

          <div class="scene-toolbar">
            <div class="scene-badge">
              <span>${place.emoji}</span>
              <span>${place.name}</span>
            </div>
            <div class="scene-toolbar-actions">
              <button class="btn btn-teal" id="btn-bring-all" title="Trazer todos os amigos aqui">👨‍👩‍👧‍👦 Todos</button>
              <button class="btn btn-yellow" id="btn-photo" title="Tirar foto">📸 Foto</button>
              ${primaryBtn}
            </div>
          </div>

          <div class="scene-characters-layer" id="scene-chars-layer">
            ${window.Jogo.State.getRoomDecor(place.id)
              .map(
                (dec) =>
                  `<div class="room-decor-item" data-decor-id="${dec.id}" style="left:${dec.x}%;top:${dec.y}%;" title="Arraste para decorar!">${dec.emoji}</div>`
              )
              .join('')}
            ${charsHtml}
          </div>

          ${
            placements.length === 0
              ? `<div class="empty-scene-hint">Toque em <strong>👨‍👩‍👧‍👦 Todos</strong> ou abra <strong>👥 Amigos</strong> embaixo para trazer para <strong>${place.name}</strong>!</div>`
              : ''
          }

          <div class="scene-subpanel" id="scene-subpanel" style="display:none;"></div>

          <div class="scene-items-bar ${app.ui && !app.ui.itemsOpen ? 'collapsed' : ''}">
            <button class="item-chip items-toggle-chip" id="btn-items-toggle">
              ${app.ui && !app.ui.itemsOpen ? '🎁 Brincar ▴' : '🎁 Brincar ▾'}
            </button>
            <div class="scene-items-list">
              ${eatBtn}
              ${specialControls}
              <button class="item-chip" id="btn-react-tickle">🤭 Cócegas</button>
              <button class="item-chip" id="btn-react-jump">🦘 Pular</button>
              <button class="item-chip" id="btn-react-kiss">😘 Beijinho</button>
              <button class="item-chip" id="btn-speech-open">💬 Falar</button>
              ${quickItemsHtml}
              <button class="item-chip ${selectedChar.outfit.handItem === 'none' ? 'active' : ''}" data-hand-item="none">✋</button>
            </div>
          </div>
        </div>
      `;

      const subpanel = container.querySelector('#scene-subpanel');
      function openSubpanel(html) {
        subpanel.innerHTML = html;
        subpanel.style.display = 'flex';
      }

      // Botões principais
      container.querySelector('#btn-bring-all').addEventListener('click', () => {
        window.Jogo.State.bringAllToPlace(place.id);
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.confetti();
        app.toast(`Todos os amigos chegaram em ${place.name}! 🎉`);
        app.render();
      });

      container.querySelector('#btn-photo').addEventListener('click', () => {
        const charsHere = placements
          .map((p) => window.Jogo.State.getCharById(p.charId))
          .filter(Boolean);
        window.Jogo.Photo.open(
          `${place.emoji} ${place.name}`,
          charsHere.length ? charsHere : [selectedChar]
        );
      });

      const wardrobeBtn = container.querySelector('#btn-quick-wardrobe');
      if (wardrobeBtn) wardrobeBtn.addEventListener('click', () => app.openWardrobe('tops'));
      const shoeBtn = container.querySelector('#btn-shoe-shop');
      if (shoeBtn) shoeBtn.addEventListener('click', () => app.openWardrobe('shoes'));
      const salonBtn = container.querySelector('#btn-salon-hair');
      if (salonBtn) salonBtn.addEventListener('click', () => app.openCreator());

      // Toggle bandeja
      container.querySelector('#btn-items-toggle').addEventListener('click', () => {
        if (!app.ui) return;
        app.ui.itemsOpen = !app.ui.itemsOpen;
        window.Jogo.Audio.pop();
        app.render();
      });

      // Comer comida (#8)
      const eatEl = container.querySelector('#btn-eat-food');
      if (eatEl) {
        eatEl.addEventListener('click', () => {
          window.Jogo.Audio.eat();
          window.Jogo.Effects.hearts();
          selectedChar.expression = 'rindo';
          selectedChar.outfit.handItem = 'none';
          window.Jogo.State.setSpeech(selectedChar.id, 'Nham nham! Que delícia! 😋');
          window.Jogo.State.save();
          app.toast(`${selectedChar.name} adorou! 😋`);
          app.render();
        });
      }

      // Móvel interativo (#9)
      const furnBtn = container.querySelector('#btn-furniture');
      if (furnBtn && place.furniture) {
        furnBtn.addEventListener('click', () => {
          const f = place.furniture;
          window.Jogo.State.moveCharInPlace(selectedChar.id, place.id, f.x, f.y, 1, f.pose);
          if (f.pose === 'sleep') {
            selectedChar.expression = 'sono';
            window.Jogo.State.setSpeech(selectedChar.id, 'Hora de descansar... 😴');
          } else if (f.pose === 'swing') {
            selectedChar.expression = 'rindo';
            window.Jogo.Audio.boing();
            window.Jogo.State.setSpeech(selectedChar.id, 'Uhuuu! Que alto! 🎠');
          } else {
            window.Jogo.Audio.pop();
          }
          window.Jogo.State.save();
          app.render();
        });
      }

      // Pintar casa (#10)
      const paintBtn = container.querySelector('#btn-paint-house');
      if (paintBtn) {
        paintBtn.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:800;">🎨 Cor da Casa:</span>
            ${HOUSE_PALETTES.map(
              (pal, idx) => `<button class="color-swatch" data-house-pal="${idx}" title="${pal.label}" style="background:${pal.wall};border-color:${pal.floor};width:34px;height:34px;"></button>`
            ).join('')}
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelectorAll('[data-house-pal]').forEach((b) => {
            b.addEventListener('click', () => {
              const pal = HOUSE_PALETTES[Number(b.dataset.housePal)];
              window.Jogo.State.setHouseColor(place.id, pal.wall, pal.floor);
              window.Jogo.Audio.sparkle();
              app.toast(`Casa pintada de ${pal.label}! 🎨`);
              app.render();
            });
          });
        });
      }

      // Decorar casa com adesivos/móveis arrastáveis!
      const decorBtn = container.querySelector('#btn-decor-house');
      if (decorBtn) {
        const DECOR_ITEMS = ['🪴', '🎈', '🧸', '🎂', '🖼️', '⭐', '🎁', '🎸', '🌸', '🛋️'];
        decorBtn.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:700;">🛋️ Colocar na casa:</span>
            ${DECOR_ITEMS.map((em) => `<button class="item-chip" data-add-decor="${em}">${em}</button>`).join('')}
            <button class="item-chip" id="btn-clear-decor">🧹 Limpar</button>
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelector('#btn-clear-decor').addEventListener('click', () => {
            window.Jogo.State.clearRoomDecor(place.id);
            window.Jogo.Audio.toggle();
            app.render();
          });
          subpanel.querySelectorAll('[data-add-decor]').forEach((b) => {
            b.addEventListener('click', () => {
              window.Jogo.State.addRoomDecor(place.id, b.dataset.addDecor);
              window.Jogo.Audio.pop();
              app.render();
            });
          });
        });
      }

      const drawBtn = container.querySelector('#btn-open-draw');
      if (drawBtn) {
        drawBtn.addEventListener('click', () => window.Jogo.DrawPad.open());
      }

      const kitchenBtn = container.querySelector('#btn-open-kitchen');
      if (kitchenBtn && window.Jogo.Kitchen) {
        kitchenBtn.addEventListener('click', () => window.Jogo.Kitchen.open());
      }

      const cinemaBtn = container.querySelector('#btn-cinema-film');
      if (cinemaBtn) {
        cinemaBtn.addEventListener('click', () => {
          const sp = state.sceneProps || {};
          sp.cinemaFilm = ((sp.cinemaFilm || 0) + 1) % 4;
          state.sceneProps = sp;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          app.toast('Novo filme passando no telão! 🎬🍿');
          app.render();
        });
      }

      const lessonBtn = container.querySelector('#btn-school-lesson');
      if (lessonBtn) {
        lessonBtn.addEventListener('click', () => {
          const sp = state.sceneProps || {};
          sp.schoolLesson = ((sp.schoolLesson || 0) + 1) % 4;
          state.sceneProps = sp;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.toast('Nova aula na lousa! 📚');
          app.render();
        });
      }

      const castleBtn = container.querySelector('#btn-sand-castle');
      if (castleBtn) {
        castleBtn.addEventListener('click', () => {
          const sp = state.sceneProps || {};
          sp.sandCastle = ((sp.sandCastle || 1) % 3) + 1;
          state.sceneProps = sp;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.sparkles(window.innerWidth * 0.28, window.innerHeight * 0.72);
          app.toast(`Castelo de areia nível ${sp.sandCastle}! 🏰🏖️`);
          app.render();
        });
      }

      const petCareBtn = container.querySelector('#btn-pet-care');
      if (petCareBtn) {
        petCareBtn.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:700;">🐾 Cuidar do Pet:</span>
            <button class="item-chip" id="pet-treat">🦴 Petisco</button>
            <button class="item-chip" id="pet-bath">🫧 Banho</button>
            <button class="item-chip" id="pet-play">🎾 Brincar (+5🪙)</button>
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelector('#pet-treat').addEventListener('click', () => {
            window.Jogo.Audio.eat();
            window.Jogo.Effects.hearts();
            window.Jogo.State.setSpeech(selectedChar.id, 'Meu pet amou o petisco! 🦴💖');
            app.render();
          });
          subpanel.querySelector('#pet-bath').addEventListener('click', () => {
            window.Jogo.Audio.sparkle();
            window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.6);
            window.Jogo.State.setSpeech(selectedChar.id, 'Pet cheirosinho de banho! 🫧✨');
            app.render();
          });
          subpanel.querySelector('#pet-play').addEventListener('click', () => {
            window.Jogo.Audio.boing();
            window.Jogo.State.addCoins(5);
            app.updateTopButtons();
            window.Jogo.State.setSpeech(selectedChar.id, 'Pega a bolinha! +5 🪙');
            app.render();
          });
        });
      }

      // Arrastar itens de decoração da casa
      container.querySelectorAll('.room-decor-item').forEach((el) => {
        const decId = el.dataset.decorId;
        let dragging = false;
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragging = true;
          el.setPointerCapture(e.pointerId);
        });
        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const layerEl = container.querySelector('#scene-chars-layer');
          const rect = layerEl.getBoundingClientRect();
          const x = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
          const y = Math.max(24, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
          el.style.left = x + '%';
          el.style.top = y + '%';
        });
        el.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          const layerEl = container.querySelector('#scene-chars-layer');
          const rect = layerEl.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          window.Jogo.State.moveRoomDecor(place.id, decId, x, y);
          window.Jogo.Audio.pop();
        });
      });

      // Consulta médica (#12)
      const docHeart = container.querySelector('#btn-doc-heart');
      if (docHeart) {
        docHeart.addEventListener('click', () => {
          window.Jogo.Audio.heartbeat();
          window.Jogo.Effects.hearts();
          window.Jogo.State.setSpeech(selectedChar.id, 'Tum-tum! Coração forte! 💖');
          app.render();
        });
      }
      const docTemp = container.querySelector('#btn-doc-temp');
      if (docTemp) {
        docTemp.addEventListener('click', () => {
          window.Jogo.Audio.beep();
          window.Jogo.State.setSpeech(selectedChar.id, '36,5°C — Sem febre! ⭐');
          app.toast(`${selectedChar.name} está 100% saudável! 🌡️`);
          app.render();
        });
      }
      const docBandaid = container.querySelector('#btn-doc-bandaid');
      if (docBandaid) {
        docBandaid.addEventListener('click', () => {
          selectedChar.bandaid = !selectedChar.bandaid;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          window.Jogo.State.setSpeech(
            selectedChar.id,
            selectedChar.bandaid ? 'Curativo colocado! Ganhei ⭐!' : 'Sarou tudinho! 😄'
          );
          app.render();
        });
      }

      // Loja de brinquedos (#11)
      const toyBall = container.querySelector('#btn-toy-ball');
      if (toyBall) {
        toyBall.addEventListener('click', () => {
          window.Jogo.Audio.boing();
          window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.5);
          window.Jogo.State.setSpeech(selectedChar.id, 'Boing! Peguei a bola! ⚽');
          app.render();
        });
      }
      const toyGift = container.querySelector('#btn-toy-gift');
      if (toyGift) {
        toyGift.addEventListener('click', () => {
          const toys = ['ursinho', 'bola', 'boneca', 'varinha'];
          const prize = toys[Math.floor(Math.random() * toys.length)];
          selectedChar.outfit.handItem = prize;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.confetti();
          window.Jogo.State.setSpeech(selectedChar.id, 'Ebaaa! Ganhei um presente! 🎁');
          app.render();
        });
      }
      const toyPiano = container.querySelector('#btn-toy-piano');
      if (toyPiano) {
        toyPiano.addEventListener('click', () => {
          openSubpanel(`
            <span style="font-weight:800;">🎹 Pianinho:</span>
            ${PIANO_NOTES.map(
              (n) => `<button class="btn" style="background:${n.color};color:#fff;padding:6px 12px;" data-note="${n.freq}">${n.label}</button>`
            ).join('')}
            <button class="item-chip" id="close-subpanel">✕</button>
          `);
          subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
            subpanel.style.display = 'none';
          });
          subpanel.querySelectorAll('[data-note]').forEach((b) => {
            b.addEventListener('click', () => {
              window.Jogo.Audio.note(Number(b.dataset.note));
              window.Jogo.Effects.sparkles(window.innerWidth / 2, window.innerHeight * 0.65);
            });
          });
        });
      }

      // Pet Shop (#6)
      container.querySelectorAll('[data-pick-pet]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChar.pet = btn.dataset.pickPet;
          window.Jogo.State.save();
          window.Jogo.Audio.sparkle();
          window.Jogo.Effects.hearts();
          app.toast(`${selectedChar.name} escolheu ${btn.textContent.trim()}!`);
          app.render();
        });
      });

      // Reações (#17)
      container.querySelector('#btn-react-tickle').addEventListener('click', () => {
        selectedChar.expression = 'rindo';
        window.Jogo.State.setSpeech(selectedChar.id, 'Hihihi! Que cócegas! 🤭');
        window.Jogo.Audio.giggle();
        window.Jogo.Effects.hearts();
        window.Jogo.State.save();
        app.render();
      });

      container.querySelector('#btn-react-jump').addEventListener('click', () => {
        window.Jogo.Audio.boing();
        window.Jogo.State.setSpeech(selectedChar.id, 'Uhuuu! 🦘');
        app.render();
        const el = document.querySelector(`.scene-char[data-char-id="${selectedChar.id}"]`);
        if (el) el.classList.add('anim-jump');
      });

      container.querySelector('#btn-react-kiss').addEventListener('click', () => {
        selectedChar.expression = 'fofo';
        window.Jogo.Audio.sparkle();
        window.Jogo.Effects.hearts();
        window.Jogo.State.setSpeech(selectedChar.id, 'Muuá! Beijinho! 😘');
        window.Jogo.State.save();
        app.render();
      });

      // Balão de fala (#15)
      container.querySelector('#btn-speech-open').addEventListener('click', () => {
        openSubpanel(`
          ${window.Jogo.Data.SPEECH_PHRASES.map(
            (ph) => `<button class="item-chip" data-say="${ph}">${ph}</button>`
          ).join('')}
          <input type="text" id="custom-say-input" class="speech-input" maxlength="34" placeholder="Escreva uma fala..." />
          <button class="btn btn-primary" id="custom-say-btn" style="padding:6px 12px;">Falar</button>
          <button class="item-chip" id="close-subpanel">✕</button>
        `);
        subpanel.querySelector('#close-subpanel').addEventListener('click', () => {
          subpanel.style.display = 'none';
        });
        subpanel.querySelectorAll('[data-say]').forEach((b) => {
          b.addEventListener('click', () => {
            window.Jogo.State.setSpeech(selectedChar.id, b.dataset.say);
            window.Jogo.Audio.pop();
            app.render();
          });
        });
        subpanel.querySelector('#custom-say-btn').addEventListener('click', () => {
          const val = subpanel.querySelector('#custom-say-input').value.trim();
          if (val) {
            window.Jogo.State.setSpeech(selectedChar.id, val);
            window.Jogo.Audio.pop();
            app.render();
          }
        });
      });

      // Itens de mão
      container.querySelectorAll('[data-hand-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChar.outfit.handItem = btn.dataset.handItem;
          window.Jogo.State.save();
          window.Jogo.Audio.pop();
          app.render();
        });
      });

      // Arrastar personagens virando para os lados + passinhos (#20)
      const layer = container.querySelector('#scene-chars-layer');
      layer.querySelectorAll('.scene-char').forEach((el) => {
        const charId = el.dataset.charId;
        let dragging = false;
        let moved = false;
        let lastX = 0;
        let facing = 1;

        el.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragging = true;
          moved = false;
          lastX = e.clientX;
          el.classList.add('dragging');
          el.setPointerCapture(e.pointerId);
          window.Jogo.State.data.selectedCharId = charId;
        });

        el.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          moved = true;
          el.classList.add('walking');
          if (Math.abs(e.clientX - lastX) > 3) {
            facing = e.clientX >= lastX ? 1 : -1;
            const bodyWrap = el.querySelector('.char-body-wrap');
            if (bodyWrap) bodyWrap.style.transform = `scaleX(${facing})`;
            lastX = e.clientX;
          }
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          el.style.left = Math.max(8, Math.min(92, x)) + '%';
          el.style.top = Math.max(40, Math.min(90, y)) + '%';
        });

        el.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          el.classList.remove('dragging', 'walking');
          try {
            el.releasePointerCapture(e.pointerId);
          } catch (err) {}
          const rect = layer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          if (moved) {
            window.Jogo.State.moveCharInPlace(charId, place.id, x, y, facing, 'stand');
            window.Jogo.Audio.pop();
          } else {
            window.Jogo.Audio.pop();
            app.render();
          }
        });
      });
    },
  };
})();
