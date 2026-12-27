/* Cidade das Roupas — Sistema de Ícones Vetoriais de Jogo (Estilo Phosphor Duotone, 100% SVG, zero emoji de sistema)
 * Garante o mesmo traço humano (#2B2438) em Windows, Android e iPhone, mesmo 100% offline!
 */
window.Jogo = window.Jogo || {};

(function () {
  const PATHS = {
    map: `<path d="M3 6.5L9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5z" fill="#A8E6CF"/><path d="M9 4v13.5M15 6.5V20M3 6.5L9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5z"/>`,
    hanger: `<path d="M12 7a2.5 2.5 0 1 0-2.2-3.7" /><path d="M12 7l8.5 6.2a1.8 1.8 0 0 1-1.1 3.3H4.6a1.8 1.8 0 0 1-1.1-3.3L12 7z" fill="#FFB7C5"/>`,
    palette: `<path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 2-2c0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5a2 2 0 0 1 2-2H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8z" fill="#FFE08A"/><circle cx="8" cy="10" r="1.3" fill="#F25C78"/><circle cx="12" cy="7.5" r="1.3" fill="#4DA6FF"/><circle cx="16" cy="10" r="1.3" fill="#3DB884"/>`,
    gamepad: `<rect x="2.5" y="6.5" width="19" height="11" rx="5.5" fill="#FFE08A"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="10.8" r="1.1" fill="#F25C78"/><circle cx="17.5" cy="12.8" r="1.1" fill="#4DA6FF"/>`,
    gift: `<rect x="3.5" y="10" width="17" height="10.5" rx="2" fill="#FFB7C5"/><rect x="2.5" y="6.5" width="19" height="3.8" rx="1.5" fill="#F25C78"/><path d="M12 6.5v14M12 6.5c-2.5 0-4-1.3-4-2.6S9.5 2 11 3.5L12 6.5zm0 0c2.5 0 4-1.3 4-2.6S14.5 2 13 3.5L12 6.5z"/>`,
    coloring: `<rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="#DFF4FF"/><circle cx="8.5" cy="9.5" r="1.8" fill="#F7B731"/><path d="M4 17l4.8-4.5 3.7 3.2 3.2-2.7L20 17" fill="#A8E6CF"/><path d="M16.5 2.5l5 5-7.5 7.5-3 .6.6-3 7.4-7.6z" fill="#FF8CA3"/>`,
    kitchen: `<path d="M4.5 11h15v6.5a3.5 3.5 0 0 1-3.5 3.5H8a3.5 3.5 0 0 1-3.5-3.5V11z" fill="#FFE08A"/><path d="M3 11h18M9 7.5c0-1 .8-1.5.8-2.5M12 7.5c0-1 .8-1.5.8-2.5M15 7.5c0-1 .8-1.5.8-2.5"/>`,
    runway: `<polygon points="12,2.5 14.8,8.3 21.2,9.2 16.6,13.7 17.7,20 12,17 6.3,20 7.4,13.7 2.8,9.2 9.2,8.3" fill="#FFE08A"/>`,
    trophy: `<path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="#F7B731"/><path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17M12 14v4M8.5 20h7"/>`,
    sun: `<circle cx="12" cy="12" r="4.5" fill="#F7B731"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>`,
    sunset: `<path d="M4 17h16M6.5 17a5.5 5.5 0 0 1 11 0" fill="#FF9F68"/><path d="M12 6v3M6.3 9.3l1.8 1.8M17.7 9.3l-1.8 1.8M3 20h18"/>`,
    moon: `<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z" fill="#C7B8FF"/>`,
    cloud: `<path d="M7.5 18.5h9.2a4.3 4.3 0 0 0 .6-8.5A5.8 5.8 0 0 0 6 11.2a3.7 3.7 0 0 0 1.5 7.3z" fill="#DFF4FF"/>`,
    musicOn: `<path d="M9 17.5V6.5l10-2v11"/><circle cx="6.8" cy="17.5" r="2.5" fill="#FF8CA3"/><circle cx="16.8" cy="15.5" r="2.5" fill="#4DA6FF"/>`,
    musicOff: `<path d="M9 17.5V6.5l10-2v11"/><circle cx="6.8" cy="17.5" r="2.5" fill="#D5CFE0"/><circle cx="16.8" cy="15.5" r="2.5" fill="#D5CFE0"/><line x1="4" y1="4" x2="20" y2="20" stroke="#E63946"/>`,
    soundOn: `<polygon points="4.5,9.5 9,9.5 13.5,5.5 13.5,18.5 9,14.5 4.5,14.5" fill="#A8E6CF"/><path d="M16.5 8.8a4.5 4.5 0 0 1 0 6.4M19 6.5a8 8 0 0 1 0 11"/>`,
    soundOff: `<polygon points="4.5,9.5 9,9.5 13.5,5.5 13.5,18.5 9,14.5 4.5,14.5" fill="#E0DAE8"/><path d="M16.5 9.5l4 5M20.5 9.5l-4 5"/>`,
    fullscreen: `<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,
    menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
    close: `<path d="M6 6l12 12M18 6L6 18"/>`,
    users: `<circle cx="9" cy="8.5" r="3.2" fill="#FFB7C5"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0" fill="#FFB7C5"/><circle cx="16.5" cy="9.5" r="2.5" fill="#A8E6CF"/><path d="M14.5 19a4.5 4.5 0 0 1 6.5-3.8"/>`,
    coin: `<circle cx="12" cy="12" r="8.5" fill="#F7B731"/><circle cx="12" cy="12" r="5.5" fill="#FFE08A"/>`,
    camera: `<rect x="3" y="6.5" width="18" height="13" rx="3" fill="#DFF4FF"/><path d="M8.5 6.5L10 4h4l1.5 2.5"/><circle cx="12" cy="13" r="3.5" fill="#FFFFFF"/>`,
  };

  function svg(name, size) {
    const s = size || 22;
    const body = PATHS[name] || PATHS.runway;
    return `<svg class="ui-svg-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#2B2438" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  window.Jogo.Icons = { svg };
})();
