/* 簡約線條 SVG 圖示與拼貼手帳元素集合（統一筆寬、無 Emoji、無漸層） */
(function () {
  function svg(inner, size) {
    var s = size || 18;
    return (
      '<svg class="icon" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.75" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner +
      '</svg>'
    );
  }

  window.ICONS = {
    book: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/>', 22),
    plane: svg('<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.2 2.6 6.2 3.2-2.6 2.6-2.5-.5-1.1 1.1 3.5 2 2 3.5 1.1-1.1-.5-2.5 2.6-2.6 3.2 6.2 2.6-1.2c.5-.2.8-.6.7-1.1z"/>'),
    train: svg('<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14"/><path d="M9 15h.01M15 15h.01"/><path d="m8 21 2-3M16 21l-2-3"/>'),
    bus: svg('<rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 11h16"/><path d="M8 15h.01M16 15h.01"/><path d="M6 18v2M18 18v2"/>'),
    walk: svg('<circle cx="13" cy="4.5" r="1.5"/><path d="M10 21l2-6-2-2 1.5-4.5L15 11l2.5 1"/><path d="M15.5 21 14 15"/>'),
    cablecar: svg('<path d="M3 5l18-2"/><path d="M12 4v5"/><rect x="5" y="9" width="14" height="10" rx="2"/><path d="M5 14h14"/><path d="M10 9v5M14 9v5"/>'),
    hotel: svg('<path d="M3 21V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14"/><path d="M13 11h6a2 2 0 0 1 2 2v8"/><path d="M3 21h18"/><path d="M7 9h2M7 13h2M17 15h1"/>'),
    food: svg('<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 3v18"/><path d="M17 3c0 3-1 5-1 8v10"/>'),
    shrine: svg('<path d="M3 6h18"/><path d="M5 10h14"/><path d="M7 6v15M17 6v15"/><path d="M4 3c4 2 12 2 16 0"/>'),
    bag: svg('<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),
    pin: svg('<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>'),
    bath: svg('<path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>'),
    sparkle: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>'),
    passport: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17h7"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    calendar: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    wallet: svg('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M16 14h2"/>'),
    checklist: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 2.5 2.5L16 9"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
    phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    bolt: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>'),
    coin: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 8.5 12 12l2.5-3.5M12 12v5M9 12.5h6M9 15h6"/>'),
    check: svg('<path d="m5 12 5 5L20 7"/>', 16),
    edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', 16),
    trash: svg('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/>', 16),
    plus: svg('<path d="M12 5v14M5 12h14"/>', 16),
    download: svg('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>', 16),
    upload: svg('<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 20h16"/>', 16),
    reset: svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', 16),
    external: svg('<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 14),
    alert: svg('<path d="M12 3 2 20h20L12 3z"/><path d="M12 9v5M12 17h.01"/>', 16),
    ship: svg('<path d="M4 17l2 3h12l2-3"/><path d="M12 4v10"/><path d="M6 14l6-3 6 3-1 3H7l-1-3z"/>'),
    camera: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-2h5L16 7"/><circle cx="12" cy="13.5" r="3"/>'),
    coffee: svg('<path d="M4 8h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/><path d="M16 10h2a2 2 0 0 1 0 4h-2"/><path d="M7 4v2M11 4v2"/>'),
    bed: svg('<path d="M3 18V8"/><path d="M3 13h18v5"/><path d="M21 13v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10.5" r="1.5"/>'),
    ticket: svg('<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M14 6v12"/>'),

    /* 拼貼手帳專用 SVG 裝飾元素 */
    washiBlue:
      '<svg class="washi-svg" width="110" height="22" viewBox="0 0 110 22" fill="none" aria-hidden="true">' +
      '<defs><clipPath id="washiClipB"><path d="M3 1 L107 1 L105 5 L108 9 L105 13 L108 17 L106 21 L4 21 L2 17 L5 13 L2 9 L5 5 Z"/></clipPath></defs>' +
      '<g clip-path="url(#washiClipB)">' +
      '<rect width="110" height="22" fill="#BDD6E6" fill-opacity="0.72"/>' +
      '<path d="M-8 22 L14 0 M6 22 L28 0 M20 22 L42 0 M34 22 L56 0 M48 22 L70 0 M62 22 L84 0 M76 22 L98 0 M90 22 L112 0" stroke="#7AA4BF" stroke-width="5" stroke-opacity="0.34"/>' +
      '<path d="M-4 6 H114 M-4 15 H114" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.45"/>' +
      '</g></svg>',

    washiOrange:
      '<svg class="washi-svg" width="110" height="22" viewBox="0 0 110 22" fill="none" aria-hidden="true">' +
      '<defs><clipPath id="washiClipO"><path d="M3 1 L107 1 L105 5 L108 9 L105 13 L108 17 L106 21 L4 21 L2 17 L5 13 L2 9 L5 5 Z"/></clipPath></defs>' +
      '<g clip-path="url(#washiClipO)">' +
      '<rect width="110" height="22" fill="#F0C2AE" fill-opacity="0.76"/>' +
      '<circle cx="14" cy="7" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<circle cx="32" cy="15" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<circle cx="50" cy="7" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<circle cx="68" cy="15" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<circle cx="86" cy="7" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<circle cx="100" cy="15" r="2.2" fill="#C86442" fill-opacity="0.35"/>' +
      '<path d="M0 11 H110" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.5"/>' +
      '</g></svg>',

    washiKraft:
      '<svg class="washi-svg" width="100" height="20" viewBox="0 0 100 20" fill="none" aria-hidden="true">' +
      '<defs><clipPath id="washiClipK"><path d="M3 1 L97 1 L95 5 L98 9 L95 14 L97 19 L4 19 L2 14 L5 9 L2 5 Z"/></clipPath></defs>' +
      '<g clip-path="url(#washiClipK)">' +
      '<rect width="100" height="20" fill="#DFCEB0" fill-opacity="0.82"/>' +
      '<path d="M-6 20 L14 0 M10 20 L30 0 M26 20 L46 0 M42 20 L62 0 M58 20 L78 0 M74 20 L94 0 M90 20 L110 0" stroke="#B69F7B" stroke-width="2" stroke-opacity="0.4"/>' +
      '</g></svg>',

    ticketNotchLeft:
      '<svg class="bp-notch-svg" width="14" height="24" viewBox="0 0 14 24" fill="none" aria-hidden="true">' +
      '<path d="M0.75 0 L14 0 L14 12 L8.25 12 A7.5 7.5 0 0 0 0.75 4.5 Z" fill="#FFFDF9"/>' +
      '<path d="M8.25 12 L14 12 L14 24 L0.75 24 L0.75 19.5 A7.5 7.5 0 0 0 8.25 12 Z" fill="#EFE6D5"/>' +
      '<path d="M0.75 0 L0.75 4.5 A7.5 7.5 0 0 1 0.75 19.5 L0.75 24" stroke="#8E806A" stroke-width="1.5" fill="none"/>' +
      '<line x1="8.25" y1="12" x2="14" y2="12" stroke="#8E806A" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '</svg>',

    ticketNotchRight:
      '<svg class="bp-notch-svg" width="14" height="24" viewBox="0 0 14 24" fill="none" aria-hidden="true">' +
      '<path d="M0 0 L13.25 0 L13.25 4.5 A7.5 7.5 0 0 0 5.75 12 L0 12 Z" fill="#FFFDF9"/>' +
      '<path d="M0 12 L5.75 12 A7.5 7.5 0 0 0 13.25 19.5 L13.25 24 L0 24 Z" fill="#EFE6D5"/>' +
      '<path d="M13.25 0 L13.25 4.5 A7.5 7.5 0 0 0 13.25 19.5 L13.25 24" stroke="#8E806A" stroke-width="1.5" fill="none"/>' +
      '<line x1="0" y1="12" x2="5.75" y2="12" stroke="#8E806A" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '</svg>',

    flightPath:
      '<svg class="bp-path-svg" width="76" height="26" viewBox="0 0 76 26" fill="none" aria-hidden="true">' +
      '<circle cx="4" cy="19" r="2.6" fill="currentColor"/>' +
      '<path d="M8 18 Q38 1 68 18" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<path d="M35 8.5 L42 6.5 L44 8.5 L41 10 L43 13.5 L41 14 L38 11 L35.5 11.8 L34.5 13.2 L33.5 12.7 L34.5 10.5 L33.5 9 Z" fill="currentColor"/>' +
      '<circle cx="72" cy="19" r="2.6" stroke="currentColor" stroke-width="1.5" fill="#FFFDF9"/>' +
      '</svg>',

    ticketBarcode:
      '<svg class="bp-barcode-svg" width="112" height="26" viewBox="0 0 112 26" fill="currentColor" aria-hidden="true">' +
      '<rect x="0" y="2" width="2" height="22"/><rect x="4" y="2" width="1" height="22"/><rect x="7" y="2" width="3" height="22"/>' +
      '<rect x="13" y="2" width="1.5" height="22"/><rect x="17" y="2" width="4" height="22"/><rect x="24" y="2" width="1" height="22"/>' +
      '<rect x="27" y="2" width="2.5" height="22"/><rect x="32" y="2" width="1" height="22"/><rect x="35" y="2" width="3.5" height="22"/>' +
      '<rect x="41" y="2" width="1.5" height="22"/><rect x="45" y="2" width="2" height="22"/><rect x="50" y="2" width="4" height="22"/>' +
      '<rect x="57" y="2" width="1" height="22"/><rect x="60" y="2" width="2" height="22"/><rect x="65" y="2" width="3" height="22"/>' +
      '<rect x="71" y="2" width="1.5" height="22"/><rect x="75" y="2" width="4" height="22"/><rect x="82" y="2" width="1" height="22"/>' +
      '<rect x="85" y="2" width="2.5" height="22"/><rect x="90" y="2" width="1.5" height="22"/><rect x="94" y="2" width="3" height="22"/>' +
      '<rect x="100" y="2" width="1" height="22"/><rect x="103" y="2" width="2" height="22"/><rect x="108" y="2" width="3.5" height="22"/>' +
      '</svg>',

    stampSumi:
      '<svg class="stamp-sumi-svg" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="14" stroke="#C44B3F" stroke-width="1.8"/>' +
      '<circle cx="16" cy="16" r="11.2" stroke="#C44B3F" stroke-width="0.9"/>' +
      '<text x="16" y="21" text-anchor="middle" fill="#C44B3F" font-size="14" font-weight="700" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">済</text>' +
      '</svg>',

    spiralHoles:
      '<svg class="spiral-svg" width="100%" height="18" viewBox="0 0 280 18" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">' +
      '<g stroke="#8E806A" stroke-width="1.6" stroke-linecap="round">' +
      '<circle cx="20" cy="12" r="3.6" fill="#F6F1E7"/><path d="M20 2 V10"/>' +
      '<circle cx="52" cy="12" r="3.6" fill="#F6F1E7"/><path d="M52 2 V10"/>' +
      '<circle cx="84" cy="12" r="3.6" fill="#F6F1E7"/><path d="M84 2 V10"/>' +
      '<circle cx="116" cy="12" r="3.6" fill="#F6F1E7"/><path d="M116 2 V10"/>' +
      '<circle cx="148" cy="12" r="3.6" fill="#F6F1E7"/><path d="M148 2 V10"/>' +
      '<circle cx="180" cy="12" r="3.6" fill="#F6F1E7"/><path d="M180 2 V10"/>' +
      '<circle cx="212" cy="12" r="3.6" fill="#F6F1E7"/><path d="M212 2 V10"/>' +
      '<circle cx="244" cy="12" r="3.6" fill="#F6F1E7"/><path d="M244 2 V10"/>' +
      '</g></svg>',

    postmark:
      '<svg class="postmark-svg" width="146" height="82" viewBox="0 0 146 82" fill="none" aria-hidden="true">' +
      '<circle cx="42" cy="41" r="36" stroke="#356888" stroke-width="1.5" stroke-opacity="0.72"/>' +
      '<circle cx="42" cy="41" r="31" stroke="#356888" stroke-width="0.9" stroke-opacity="0.58"/>' +
      '<line x1="12" y1="31" x2="72" y2="31" stroke="#356888" stroke-width="0.9" stroke-opacity="0.58"/>' +
      '<line x1="12" y1="51" x2="72" y2="51" stroke="#356888" stroke-width="0.9" stroke-opacity="0.58"/>' +
      '<text x="42" y="26" text-anchor="middle" fill="#356888" fill-opacity="0.82" font-size="6.8" font-weight="700" letter-spacing="0.8" font-family="DM Mono, monospace">HOKKAIDO</text>' +
      '<text x="42" y="44" text-anchor="middle" fill="#356888" fill-opacity="0.9" font-size="7.2" font-weight="500" font-family="DM Mono, monospace">2026 - 2027</text>' +
      '<text x="42" y="61" text-anchor="middle" fill="#C86442" fill-opacity="0.88" font-size="6.8" font-weight="700" letter-spacing="0.8" font-family="DM Mono, monospace">FUKUOKA</text>' +
      '<g stroke="#356888" stroke-width="1.2" stroke-opacity="0.45" fill="none">' +
      '<path d="M84 25 Q93 20 102 25 T120 25 T138 25"/>' +
      '<path d="M84 35 Q93 30 102 35 T120 35 T138 35"/>' +
      '<path d="M84 45 Q93 40 102 45 T120 45 T138 45"/>' +
      '<path d="M84 55 Q93 50 102 55 T120 55 T138 55"/>' +
      '</g></svg>'
  };
})();
