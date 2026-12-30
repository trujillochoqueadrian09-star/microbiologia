/* =========== Figuras dibujadas (reemplazan a las fotos) =========== */
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let _fid = 0;
const marco = (inner, alt, vb = '0 0 200 140') => `<svg class="fig" viewBox="${vb}" role="img" aria-label="${alt}"><rect width="${vb.split(' ')[2]}" height="${vb.split(' ')[3]}" rx="10" fill="#eef3f2"/>${inner}</svg>`;
const rotulo = t => t ? `<text x="100" y="133" text-anchor="middle" font-size="10" font-weight="600" fill="#15302f" font-family="Public Sans,sans-serif">${t}</text>` : '';

/* --- piezas de laboratorio --- */
const portaobj = (cover, extra = '', y = 84, rot = -6) => `<g transform="rotate(${rot} 100 ${y + 16})"><rect x="40" y="${y}" width="120" height="32" rx="2" fill="#e3f0f5" stroke="#9db5be" stroke-width="1.5"/>${cover ? `<rect x="52" y="${y + 5}" width="96" height="22" rx="8" fill="${cover}" opacity=".9"/>` : ''}${extra}</g>`;
const asa = (x, y) => `<line x1="${x}" y1="${y - 40}" x2="${x}" y2="${y}" stroke="#555" stroke-width="1.6"/><circle cx="${x}" cy="${y + 3}" r="4" fill="none" stroke="#555" stroke-width="1.4"/><rect x="${x - 3}" y="${y - 52}" width="6" height="14" rx="2" fill="#2d3b3a"/>`;
const gotero = (x, y, c, gota = true) => `<rect x="${x - 5}" y="${y - 44}" width="10" height="16" rx="5" fill="#2d3b3a"/><path d="M${x - 3.5} ${y - 28}h7v22l-3.5 10-3.5-10z" fill="#e8f1f4" stroke="#8fa5ad" stroke-width="1.2"/><path d="M${x - 2.4} ${y - 14}h4.8v8l-2.4 7-2.4-7z" fill="${c}"/>${gota ? `<path d="M${x} ${y + 12}c-3 4-4 7-4 9a4 4 0 0 0 8 0c0-2-1-5-4-9z" fill="${c}"/>` : ''}`;
const frasco = (x, y, c) => `<rect x="${x}" y="${y}" width="30" height="46" rx="6" fill="#7a4b24"/><rect x="${x + 9}" y="${y - 8}" width="12" height="10" rx="2" fill="#2d3b3a"/><rect x="${x + 4}" y="${y + 14}" width="22" height="20" rx="2" fill="#fff"/><circle cx="${x + 15}" cy="${y + 24}" r="6" fill="${c}"/>`;
const lavador = () => `<rect x="14" y="48" width="34" height="62" rx="10" fill="#f6f9fa" stroke="#8fa5ad" stroke-width="1.5"/><path d="M40 48 L58 34 L72 34" fill="none" stroke="#8fa5ad" stroke-width="5" stroke-linecap="round"/><path d="M72 36 Q96 40 108 70" fill="none" stroke="#5aa9e6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 3"/><rect x="18" y="82" width="26" height="24" rx="6" fill="#bfe0f7" opacity=".7"/>`;
const mechero = () => `<rect x="86" y="118" width="28" height="8" rx="3" fill="#6b7b80"/><rect x="96" y="92" width="8" height="28" fill="#8a9a9d"/><path d="M100 62C91 74 93 86 100 92 107 86 109 74 100 62Z" fill="#ffb02e"/><path d="M100 76C96 82 97 88 100 92 103 88 104 82 100 76Z" fill="#3b82f6"/>`;
const vapor = () => `<g fill="none" stroke="#9aa8ab" stroke-width="1.6" stroke-linecap="round"><path d="M80 34q-5-6 0-12t0-12"/><path d="M100 30q-5-6 0-12t0-12"/><path d="M120 34q-5-6 0-12t0-12"/></g>`;
const antebrazo = () => `<path d="M10 112Q70 92 190 102L190 132Q70 134 10 128Z" fill="#e7b995"/><path d="M14 118Q70 104 186 112" fill="none" stroke="#d29c78" stroke-width="1.5"/>`;
const microscopio = () => `<rect x="62" y="116" width="76" height="9" rx="4" fill="#44575c"/><path d="M120 116V52Q120 36 104 36H94" fill="none" stroke="#5b7076" stroke-width="9" stroke-linecap="round"/><rect x="86" y="18" width="16" height="36" rx="3" fill="#6e8187"/><rect x="89" y="8" width="10" height="12" rx="2" fill="#2d3b3a"/><rect x="91" y="56" width="6" height="16" rx="1" fill="#3a4a4f"/><rect x="72" y="90" width="44" height="5" rx="2" fill="#8a9a9d"/><circle cx="94" cy="108" r="5" fill="#ffd966"/><text x="150" y="40" font-size="10" fill="#4b5f5e" font-family="Public Sans,sans-serif">40X / 100X</text>`;
const PROC = {
  gota: () => portaobj('', '<ellipse cx="100" cy="100" rx="9" ry="6" fill="#9fd0f2" stroke="#5aa9e6"/>') + gotero(100, 70, '#9fd0f2'),
  extender: () => portaobj('', '<ellipse cx="100" cy="100" rx="30" ry="9" fill="#d8cfae" opacity=".85"/>') + asa(112, 94),
  fijar: () => mechero() + portaobj('', '<ellipse cx="100" cy="30" rx="26" ry="7" fill="#d8cfae" opacity=".85"/>', 22, -8) + '<path d="M150 84q12-12 0-24" fill="none" stroke="#c0392b" stroke-width="2"/><path d="M150 60l-5 6 8 1z" fill="#c0392b"/>',
  calor: () => antebrazo() + portaobj('', '<ellipse cx="100" cy="100" rx="28" ry="8" fill="#d8cfae" opacity=".85"/>', 78, -4) + '<text x="100" y="56" text-anchor="middle" font-size="10" fill="#4b5f5e" font-family="Public Sans,sans-serif">temperatura tolerable</text>',
  tinte: (o) => portaobj(o.cover) + gotero(100, 66, o.c) + frasco(150, 18, o.c),
  lavar: (o) => lavador() + portaobj(o.cover, '', 88),
  decol: (o) => portaobj(o.cover) + gotero(100, 66, '#d8eaf2') + `<path d="M150 112q3 6 0 10" stroke="${o.cover}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  hervir: (o) => mechero() + portaobj(o.cover, '', 30, -8) + vapor(),
  micro: () => microscopio()
};
const PFIG = {
  'gram-01': ['gota', {}, 'Microgota de agua'], 'gram-02': ['extender', {}, 'Extender con el asa'], 'gram-03': ['fijar', {}, 'Fijar con calor'], 'gram-04': ['calor', {}, 'Probar el calor'],
  'gram-05': ['tinte', {c: '#6a3d9a', cover: '#8b62c4'}, 'Cristal violeta'], 'gram-06': ['lavar', {cover: '#8b62c4'}, 'Lavar con agua'],
  'gram-07': ['tinte', {c: '#c07a2c', cover: '#4a2a80'}, 'Lugol'], 'gram-08': ['lavar', {cover: '#4a2a80'}, 'Lavar con agua'],
  'gram-09': ['decol', {cover: '#7a5cad'}, 'Alcohol-acetona'], 'gram-10': ['lavar', {cover: '#e6dff0'}, 'Lavar con agua'],
  'gram-11': ['tinte', {c: '#d63a73', cover: '#e6dff0'}, 'Safranina'], 'gram-12': ['lavar', {cover: '#cf86b0'}, 'Lavar y secar'], 'gram-13': ['micro', {}, 'Observar al microscopio'],
  'zn-01': ['gota', {}, 'Microgota de agua'], 'zn-02': ['extender', {}, 'Extender con el asa'], 'zn-03': ['fijar', {}, 'Fijar con calor'], 'zn-04': ['calor', {}, 'Probar el calor'],
  'zn-05': ['tinte', {c: '#d81b60', cover: '#e9a1bd'}, 'Carbolfucsina'], 'zn-06': ['hervir', {cover: '#d81b60'}, 'Calentar hasta emitir vapores'],
  'zn-07': ['lavar', {cover: '#d81b60'}, 'Lavar con agua'], 'zn-08': ['decol', {cover: '#e45a8f'}, 'Alcohol ácido'], 'zn-09': ['lavar', {cover: '#f3d3df'}, 'Lavar con agua'],
  'zn-10': ['tinte', {c: '#2f5fb0', cover: '#f3d3df'}, 'Azul de metileno'], 'zn-11': ['lavar', {cover: '#9bb3df'}, 'Lavar y secar'], 'zn-12': ['micro', {}, 'Observar con 100X']
};

/* --- campos de microscopio --- */
function campo(tipo) {
  const id = 'cl' + (++_fid), r = rng({saureus: 11, spyogenes: 23, ecoli: 37, paeruginosa: 41, mphlei: 53}[tipo]);
  const C = {saureus: ['#efe0b6', '#5b3a9a'], spyogenes: ['#efe0b6', '#6a3d9a'], ecoli: ['#efe0b6', '#d6457a'], paeruginosa: ['#efe0b6', '#e0508a'], mphlei: ['#c6d6ee', '#c2185b']}[tipo];
  const cocos = (x, y, s, c) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3 * s).toFixed(1)}" fill="${c}"/>`;
  const rod = (x, y, a, l, w, c, curva) => `<rect x="${(x - l / 2).toFixed(1)}" y="${(y - w / 2).toFixed(1)}" width="${l}" height="${w}" rx="${w / 2}" fill="${c}" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  const dibujar = (cx, cy, rad, s, n) => {
    let o = '';
    const pt = () => { const a = r() * 6.283, d = Math.sqrt(r()) * (rad - 8 * s); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; };
    for (let i = 0; i < n; i++) {
      const [x, y] = pt();
      if (tipo === 'saureus') { const m = 4 + Math.floor(r() * 4); for (let j = 0; j < m; j++) o += cocos(x + (r() - .5) * 13 * s, y + (r() - .5) * 13 * s, s, C[1]); }
      else if (tipo === 'spyogenes') { let a = r() * 6.283, px = x, py = y; const L = 3 + Math.floor(r() * 5); for (let j = 0; j < L; j++) { o += cocos(px, py, s * .9, C[1]); px += Math.cos(a) * 5.4 * s; py += Math.sin(a) * 5.4 * s; a += (r() - .5) * .6; } }
      else if (tipo === 'ecoli') o += rod(x, y, r() * 180, 9 * s, 3.2 * s, C[1]);
      else if (tipo === 'paeruginosa') o += rod(x, y, r() * 180, 11 * s, 2.4 * s, C[1]);
      else o += rod(x, y, r() * 180, 10 * s, 2.6 * s, C[1]);
    }
    return o;
  };
  const n = {saureus: 13, spyogenes: 12, ecoli: 55, paeruginosa: 45, mphlei: 22}[tipo];
  const dentro = dibujar(88, 70, 60, 1, n);
  const inset = dibujar(166, 104, 28, 2.6, tipo === 'ecoli' || tipo === 'paeruginosa' ? 4 : tipo === 'mphlei' ? 3 : 2);
  return marco(`<defs><clipPath id="${id}a"><circle cx="88" cy="70" r="60"/></clipPath><clipPath id="${id}b"><circle cx="166" cy="104" r="28"/></clipPath></defs>
    <circle cx="88" cy="70" r="62" fill="#fff" stroke="#8fa5ad" stroke-width="2"/><circle cx="88" cy="70" r="60" fill="${C[0]}"/><g clip-path="url(#${id}a)">${dentro}</g>
    <circle cx="166" cy="104" r="28" fill="${C[0]}" stroke="#8fa5ad" stroke-width="2"/><g clip-path="url(#${id}b)">${inset}</g>
    <path d="M122 92L141 96M118 108L138 112" stroke="#8fa5ad" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="176" y="20" text-anchor="end" font-size="10" fill="#4b5f5e" font-family="Public Sans,sans-serif">100X</text>`, 'Campo de microscopio con ' + tipo);
}

/* --- pared de las micobacterias --- */
function paredMico() {
  const colas = (x0, x1, y, c) => { let o = ''; for (let x = x0; x <= x1; x += 9) o += `<path d="M${x} ${y}q3 8 0 16t0 16" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`; return o; };
  const L = (y, t) => `<path d="M212 ${y}H236" stroke="#8fa5ad" stroke-width="1"/><text x="240" y="${y + 4}" font-size="11" font-family="Public Sans,sans-serif" fill="#15302f">${t}</text>`;
  return marco(`<g>${colas(14, 204, 18, '#b3261e')}<rect x="10" y="52" width="198" height="14" rx="3" fill="#b3261e"/><rect x="10" y="68" width="198" height="26" rx="3" fill="#2f8f5a"/>
    ${[22, 52, 82, 112, 142, 172].map(x => `<path d="M${x} 72l10 8-10 8M${x + 14} 72l-8 8 8 8" fill="none" stroke="#bfe5cf" stroke-width="1.6"/>`).join('')}
    <rect x="10" y="96" width="198" height="14" rx="3" fill="#4d6fae"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map(i => `<circle cx="${17 + i * 9}" cy="122" r="3.5" fill="#e3ac3f"/><path d="M${17 + i * 9} 126v12M${17 + i * 9 - 2} 126v10" stroke="#e3ac3f" stroke-width="1.4"/>`).join('')}
    <ellipse cx="108" cy="138" rx="9" ry="20" fill="#e07b39" opacity=".9" transform="translate(0 6)"/></g>
    ${L(26, 'Lípidos libres')}${L(59, 'Ácidos micólicos')}${L(81, 'Arabinogalactano')}${L(103, 'Peptidoglicano')}${L(126, 'Membrana citoplasmática')}
    <text x="10" y="210" font-size="11" fill="#4b5f5e" font-family="Public Sans,sans-serif">La capa de ácidos micólicos explica la ácido-alcohol resistencia.</text>`, 'Esquema de la pared de las micobacterias', '0 0 380 220');
}

/* --- placas de agar --- */
function placaGrande(tipo) {
  if (tipo === 'sangre') {
    const col = (x, y, h, t) => `${h ? `<circle cx="${x}" cy="${y}" r="21" fill="${h}" opacity=".9"/>` : ''}<circle cx="${x}" cy="${y}" r="6" fill="#efe3c0" stroke="#bda97a"/><text x="${x}" y="${y + 36}" text-anchor="middle" font-size="10" font-weight="600" fill="#fff" font-family="Public Sans,sans-serif">${t}</text>`;
    return marco(`<circle cx="100" cy="68" r="62" fill="#e8eef0" stroke="#aebdc2" stroke-width="2"/><circle cx="100" cy="68" r="58" fill="#8e1f25"/>${col(70, 54, '#9aa13a', 'α: halo verdoso')}${col(132, 54, '#e9a9a2', 'β: halo claro')}${col(100, 92, '', 'γ: sin cambio')}`, 'Agar sangre con tres tipos de hemólisis');
  }
  const trazos = [[58, 50, 140, 42], [60, 70, 144, 66], [64, 90, 138, 90]];
  return marco(`<circle cx="100" cy="68" r="62" fill="#e8eef0" stroke="#aebdc2" stroke-width="2"/><circle cx="100" cy="68" r="58" fill="#7a4a26"/>${trazos.map(([x1, y1, x2, y2]) => { let o = ''; for (let i = 0; i <= 12; i++) o += `<circle cx="${x1 + (x2 - x1) * i / 12}" cy="${y1 + (y2 - y1) * i / 12 + (i % 2 ? 2 : -2)}" r="2.8" fill="#cdbfae" opacity=".9"/>`; return o; }).join('')}<text x="100" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#15302f" font-family="Public Sans,sans-serif">Haemophilus influenzae</text>`, 'Agar chocolate con colonias de Haemophilus');
}

/* --- punto de entrada --- */
function fig(nombre, alt = '') {
  if (PFIG[nombre]) { const [k, o, t] = PFIG[nombre]; return marco(PROC[k](o) + rotulo(t), alt || t); }
  if (nombre.startsWith('mic-')) return campo(nombre.slice(4));
  if (nombre === 'pared-mico') return paredMico();
  if (nombre === 'agar-sangre') return placaGrande('sangre');
  if (nombre === 'agar-chocolate') return placaGrande('chocolate');
  return '';
}
document.querySelectorAll('[data-fig]').forEach(e => e.insertAdjacentHTML('afterbegin', fig(e.dataset.fig)));
