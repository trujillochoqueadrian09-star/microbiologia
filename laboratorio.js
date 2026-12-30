/* =========== Tinciones: Gram y Ziehl-Neelsen =========== */
function celda(forma, cx, id) {
  return forma === 'coco'
    ? `<circle id="${id}" cx="${cx}" cy="85" r="48"/>`
    : `<rect id="${id}" x="${cx - 78}" y="57" width="156" height="56" rx="28"/>`;
}
function stepper(host, cfg) {
  const alto = cfg.pared ? 330 : 190;
  let svg = `<svg viewBox="0 0 520 ${alto}" class="cells" role="img" aria-label="${cfg.alt}">${celda(cfg.a.forma, 130, host + '-a')}${celda(cfg.b.forma, 390, host + '-b')}<text x="130" y="170">${cfg.a.nombre}</text><text x="390" y="170">${cfg.b.nombre}</text>`;
  if (cfg.pared) {
    svg += `<text x="260" y="205" class="peq">Corte de la pared celular</text>
      <g transform="translate(45 218)"><rect x="0" y="0" width="170" height="6" class="mc"/><rect id="${host}-pg1" x="0" y="8" width="170" height="36" rx="3"/><text x="85" y="66" class="peq">Peptidoglicano grueso</text><text x="85" y="82" class="peq">Sin membrana externa</text></g>
      <g transform="translate(305 218)"><rect x="0" y="0" width="170" height="6" class="mc"/><rect id="${host}-pg2" x="0" y="8" width="170" height="10" rx="3"/><rect id="${host}-me" x="0" y="26" width="170" height="10" rx="4" class="me"/><text x="85" y="58" class="peq">Peptidoglicano delgado</text><text x="85" y="74" class="peq">Membrana externa con LPS</text></g>`;
  }
  $('#' + host).innerHTML = `<div class="stepper">${svg}</svg><div class="pestanas pasos"></div><article class="ficha" aria-live="polite"></article></div>`;
  const caja = $('#' + host);
  const fill = (id, c) => { const e = $('#' + id); if (e) e.style.fill = c; };
  cfg.pasos.forEach((p, i) => {
    const b = document.createElement('button');
    b.textContent = `${i + 1}. ${p.n}`;
    b.onclick = () => {
      [...caja.querySelectorAll('.pasos button')].forEach((x, j) => x.setAttribute('aria-pressed', i === j));
      fill(host + '-a', p.a); fill(host + '-b', p.b);
      if (cfg.pared) {
        fill(host + '-pg1', p.a); fill(host + '-pg2', p.b);
        const me = $('#' + host + '-me'); if (me) { me.style.opacity = i >= 3 ? .15 : 1; me.style.strokeDasharray = i >= 3 ? '5 4' : '0'; }
      }
      caja.querySelector('.ficha').innerHTML = `<h4>${p.n}${p.t ? ` <span class="tiempo-chip">${p.t}</span>` : ''}</h4><p>${p.d}</p>`;
    };
    caja.querySelector('.pasos').append(b);
  });
  caja.querySelector('.pasos button').click();
}
stepper('gram-lab', {
  alt: 'Un coco Gram positivo y un bacilo Gram negativo durante la tinción',
  a: {forma: 'coco', nombre: 'Gram positivo'}, b: {forma: 'bacilo', nombre: 'Gram negativo'}, pared: true,
  pasos: [
    {n: 'Frotis fijado', t: '', a: '#d8d3c4', b: '#d8d3c4', d: 'Las bacterias están extendidas en capa fina y fijadas con calor (3 o 4 pasadas sobre la llama). Todavía no tienen color. El portaobjetos debe quedar tolerable al apoyarlo en la cara interna de la mano.'},
    {n: 'Cristal violeta', t: '10 s', a: '#7b4cb8', b: '#7b4cb8', d: 'Colorante primario. Tiene afinidad por el peptidoglicano de la pared, y todas las bacterias se tiñen de azul-violeta. Luego se lava con agua.'},
    {n: 'Lugol', t: '10 s', a: '#3b1f6b', b: '#3b1f6b', d: 'Mordente. Forma el complejo cristal violeta-yodo, que satura los espacios del peptidoglicano e impide que el color salga con facilidad. Todas siguen azul-violeta. Se lava el exceso.'},
    {n: 'Alcohol-acetona', t: 'hasta decolorar (máx. 10 s)', a: '#3b1f6b', b: '#f1eee6', d: 'Paso decisivo. Deshidrata la pared, cierra sus poros y disuelve la membrana externa de las Gram negativas. Las Gram positivas, con mucho peptidoglicano, retienen el complejo. Las Gram negativas lo pierden y quedan incoloras. Se lava de inmediato con agua.'},
    {n: 'Safranina', t: '10 s', a: '#5a2d91', b: '#d63a73', d: 'Colorante de contraste: tiñe de rojo-rosa a las bacterias que se decoloraron. Se lava, se seca al aire y se observa con objetivos de 40X y 100X.'}
  ]
});
stepper('zn-lab', {
  alt: 'Un bacilo ácido-alcohol resistente y un coco no resistente durante la tinción de Ziehl-Neelsen',
  a: {forma: 'bacilo', nombre: 'BAAR positivo'}, b: {forma: 'coco', nombre: 'BAAR negativo'},
  pasos: [
    {n: 'Frotis fijado', t: '', a: '#d8d3c4', b: '#d8d3c4', d: 'Frotis fino fijado con calor. Las bacterias no tienen color.'},
    {n: 'Carbolfucsina + calor', t: '5 min', a: '#d81b60', b: '#d81b60', d: 'Colorante primario. Se calienta por debajo del portaobjetos hasta emitir vapores, sin hervir ni dejar secar. El calor disuelve las ceras de la pared y el colorante penetra. Todas las bacterias quedan rosa intenso. Se lava con agua.'},
    {n: 'Alcohol ácido', t: '1 min', a: '#d81b60', b: '#f1eee6', d: 'Decolorante (H₂SO₄ al 3 % en etanol al 95 %). Las BAAR positivas conservan el color gracias a los ácidos micólicos. Las demás se decoloran. Se lava con agua.'},
    {n: 'Azul de metileno', t: '30 s', a: '#d81b60', b: '#2f5fb0', d: 'Colorante de contraste. Las BAAR positivas siguen rosa intenso y las BAAR negativas se tiñen de azul. Se lava y se seca al aire; se observa con 100X.'}
  ]
});

function procedimiento(host, pasos) {
  $('#' + host).innerHTML = '<ol class="proc">' + pasos.map((p, i) => `<li><div class="fotos">${p.f.map(f => fig(f)).join('')}</div><div class="txt"><b>${i + 1}. ${p.t}</b>${p.x ? `<span class="tiempo-chip">${p.x}</span>` : ''}<p>${p.d}</p></div></li>`).join('') + '</ol>';
}
procedimiento('gram-proc', [
  {t: 'Extender la muestra', f: ['gram-01', 'gram-02'], d: 'Poner una microgota de agua en el portaobjetos y extender con el asa el material, de forma homogénea y en capa fina.'},
  {t: 'Fijar con calor', f: ['gram-03', 'gram-04'], d: 'Pasar el portaobjetos 3 o 4 veces sobre la llama. Comprobar que el calor sea tolerable en la cara interna de la mano.'},
  {t: 'Cristal violeta', f: ['gram-05', 'gram-06'], x: '10 s', d: 'Cubrir el frotis con cristal violeta y lavar con agua.'},
  {t: 'Lugol', f: ['gram-07', 'gram-08'], x: '10 s', d: 'Cubrir con lugol, dejar actuar y lavar el exceso de yodo.'},
  {t: 'Alcohol-acetona', f: ['gram-09', 'gram-10'], x: 'máx. 10 s', d: 'Agregar gotas hasta decolorar y lavar inmediatamente con agua.'},
  {t: 'Safranina', f: ['gram-11', 'gram-12'], x: '10 s', d: 'Cubrir con safranina, lavar con agua y dejar secar al aire.'},
  {t: 'Observar', f: ['gram-13'], d: 'Mirar con objetivos de 40X y 100X (inmersión). Gram positivas: azul-violeta. Gram negativas: rojo-rosa.'}
]);
procedimiento('zn-proc', [
  {t: 'Extender y fijar', f: ['zn-01', 'zn-02', 'zn-03', 'zn-04'], d: 'Igual que en Gram: microgota de agua, extensión homogénea y fijación con calor (3 o 4 pasadas).'},
  {t: 'Carbolfucsina y calor', f: ['zn-05', 'zn-06'], x: '5 min', d: 'Cubrir el frotis. Pasar la llama por debajo hasta que salgan vapores, retirar y repetir sin dejar que hierva. No dejar secar: agregar gotas de reactivo.'},
  {t: 'Lavar con agua', f: ['zn-07'], d: 'Enjuagar con agua antes de decolorar.'},
  {t: 'Alcohol ácido', f: ['zn-08', 'zn-09'], x: '1 min', d: 'Decolorar con H₂SO₄ al 3 % en etanol al 95 % y lavar con agua.'},
  {t: 'Azul de metileno', f: ['zn-10', 'zn-11'], x: '30 s', d: 'Contrastar con azul de metileno, lavar con agua y secar al aire.'},
  {t: 'Observar', f: ['zn-12'], d: 'Observar con objetivo de 100X. BAAR positivas: rosa intenso. BAAR negativas: azul.'}
]);
const galeria = (host, items) => $('#' + host).innerHTML = items.map(([f, t]) => `<figure>${fig(f)}<figcaption>${t}</figcaption></figure>`).join('');
galeria('gram-mic', [['mic-saureus', 'Staphylococcus aureus: cocos Gram positivos en racimos'], ['mic-spyogenes', 'Streptococcus pyogenes: cocos Gram positivos en pares y cadenas'], ['mic-ecoli', 'Escherichia coli: bacilos Gram negativos'], ['mic-paeruginosa', 'Pseudomonas aeruginosa: bacilos Gram negativos']]);
galeria('zn-mic', [['mic-mphlei', 'Bacilos rosa intenso (BAAR positivos) sobre fondo azul, como <i>M. phlei</i>']]);

/* =========== Medios de cultivo =========== */
const TIPOS = {basico: 'Básico', enriquecido: 'Enriquecimiento', selectivo: 'Selectivo', diferencial: 'Diferencial', transporte: 'Transporte', antibiograma: 'Antibiograma'};
const MED = [
  {n: 'Agar sangre', t: ['basico', 'diferencial'], img: 'agar-sangre', pie: 'Esquema de agar sangre: α-hemólisis (halo verdoso), β-hemólisis (halo transparente) y γ (sin cambio).', f: 'Base nutritiva con 5 % de sangre. Permite crecer a casi todas las bacterias y detectar hemolisinas: α-hemólisis (halo verdoso por oxidación de la hemoglobina), β-hemólisis (halo transparente por lisis total) y γ (sin cambio).', v: 'α: <i>S. pneumoniae</i>, estreptococos viridans. β: <i>S. pyogenes</i>, <i>S. agalactiae</i>, <i>S. aureus</i>. γ: <i>Enterococcus</i>.'},
  {n: 'Agar chocolate', t: ['enriquecido'], img: 'agar-chocolate', pie: 'Esquema de agar chocolate: colonias pequeñas, grises y húmedas de <i>H. influenzae</i> sobre fondo marrón.', f: 'La sangre calentada rompe los eritrocitos y libera el factor X (hemina) y el factor V (NAD). Esos factores son indispensables para bacterias exigentes.', v: '<i>Haemophilus influenzae</i> (colonias grises y grandes), <i>Neisseria</i>, <i>S. pneumoniae</i>.'},
  {n: 'Agar MacConkey', t: ['selectivo', 'diferencial'], ag: '#e9b9c4', col: [{c: '#c2185b'}, {c: '#c2185b'}, {c: '#f3ece0'}, {c: '#f3ece0'}], f: 'Las sales biliares y el cristal violeta inhiben a las Gram positivas (selectivo). La lactosa con rojo neutro diferencia: si la fermentan, producen ácido y la colonia se vuelve rosa; si no, queda incolora.', v: 'Rosadas (lactosa +): <i>E. coli</i>, <i>Klebsiella</i>, <i>Enterobacter</i>. Incoloras (lactosa −): <i>Salmonella</i>, <i>Shigella</i>, <i>Proteus</i>, <i>Pseudomonas</i>.'},
  {n: 'Agar EMB (eosina azul de metileno)', t: ['selectivo', 'diferencial'], ag: '#5b2a55', col: [{c: '#1f8a70'}, {c: '#c27ba0'}, {c: '#e8d9e3'}, {c: '#1f8a70'}], f: 'La eosina y el azul de metileno inhiben a las Gram positivas. Los fuertes fermentadores de lactosa o sacarosa precipitan los colorantes y dan colonias oscuras.', v: '<i>E. coli</i>: brillo verde metálico. <i>Klebsiella</i> y <i>Enterobacter</i>: rosa-púrpura y mucoides. Los no fermentadores: incoloras.'},
  {n: 'Agar manitol salado', t: ['selectivo', 'diferencial'], ag: '#d86a6a', col: [{c: '#f2dc5d', h: '#f6e68c'}, {c: '#f2dc5d', h: '#f6e68c'}, {c: '#f4e6e6'}], f: 'El NaCl al 7,5 % permite crecer solo a los estafilococos (selectivo). El manitol con rojo de fenol diferencia: si lo fermentan, acidifican y el medio vira a amarillo.', v: '<i>S. aureus</i>: colonias amarillas con halo amarillo. Estafilococos coagulasa negativos: colonias pequeñas sin cambio de color.'},
  {n: 'Agar Salmonella-Shigella (SS)', t: ['selectivo', 'diferencial'], ag: '#e3b9a8', col: [{c: '#f3ede0', k: '#111'}, {c: '#f3ede0'}, {c: '#d34a6a'}], f: 'Las sales biliares, el verde brillante y el citrato inhiben a los coliformes y a las Gram positivas. La lactosa con rojo neutro diferencia, y el tiosulfato con citrato férrico revela el H₂S (centro negro).', v: '<i>Salmonella</i>: incolora, a menudo con centro negro. <i>Shigella</i>: incolora. <i>E. coli</i>: rosa, poco crecimiento. No es ideal para <i>S. dysenteriae</i> tipo 1.'},
  {n: 'Agar XLD (xilosa-lisina-desoxicolato)', t: ['selectivo', 'diferencial'], ag: '#e26a5d', col: [{c: '#f6e05e'}, {c: '#d33a3a', k: '#111'}, {c: '#d33a3a'}], f: 'El desoxicolato inhibe a las Gram positivas. Fermenta xilosa, lactosa y sacarosa (amarillo); <i>Salmonella</i> descarboxila lisina y produce H₂S.', v: '<i>E. coli</i>: amarillas. <i>Salmonella</i>: rojas con centro negro. <i>Shigella</i>: rojas.'},
  {n: 'Agar Hektoen', t: ['selectivo', 'diferencial'], ag: '#6aa58a', col: [{c: '#2f6f9b', k: '#111'}, {c: '#3a7ca5'}, {c: '#f0a266'}], f: 'Las sales biliares inhiben a las Gram positivas. Fermenta lactosa, sacarosa y salicina (colonias anaranjadas); detecta H₂S con tiosulfato y hierro.', v: '<i>Salmonella</i>: azul-verde con centro negro. <i>Shigella</i>: azul-verde. Coliformes: naranja salmón.'},
  {n: 'Agar CIN', t: ['selectivo', 'diferencial'], ag: '#e8c8d0', col: [{c: '#f1e6e8', k: '#b0203a'}, {c: '#f1e6e8', k: '#b0203a'}], f: 'Cefsulodina, irgasán y novobiocina inhiben a la flora acompañante. La fermentación del manitol acidifica el centro de la colonia.', v: '<i>Yersinia enterocolitica</i>: colonias en "ojo de buey" (centro rojo, borde transparente). Incubar a 25-30 °C.'},
  {n: 'Löwenstein-Jensen', t: ['selectivo', 'enriquecido'], ag: '#a9b86a', col: [{c: '#f1e4c2'}, {c: '#f1e4c2'}, {c: '#f1e4c2'}], f: 'Medio con huevo, glicerol y verde de malaquita, que inhibe a la flora común. Las micobacterias crecen muy lento.', v: '<i>Mycobacterium tuberculosis</i>: colonias cremas, rugosas, en forma de "migas de pan". Tarda de 3 a 8 semanas.'},
  {n: 'Bordet-Gengou / Regan-Lowe', t: ['enriquecido', 'selectivo'], ag: '#7a1f2a', col: [{c: '#d8dfe3'}, {c: '#d8dfe3'}], f: 'Papa-glicerol-sangre (Bordet-Gengou) o carbón con sangre y antibiótico (Regan-Lowe). El carbón absorbe sustancias tóxicas para <i>Bordetella</i>.', v: '<i>Bordetella pertussis</i>: colonias pequeñas, brillantes, "gotas de mercurio".'},
  {n: 'Loeffler y telurito', t: ['enriquecido', 'selectivo', 'diferencial'], ag: '#b9996a', col: [{c: '#3a3a3a'}, {c: '#555'}], f: 'El suero de Loeffler favorece el crecimiento. El telurito inhibe a la flora y es reducido por <i>Corynebacterium</i> a telurio metálico.', v: '<i>C. diphtheriae</i>: colonias gris-negras. Avisar al laboratorio si se sospecha difteria.'},
  {n: 'Mueller-Hinton', t: ['antibiograma'], ag: '#e3d2a0', col: [{c: '#fff', h: '#efe6c8', d: 1}, {c: '#fff', h: '#efe6c8', d: 1}, {c: '#fff', h: '#efe6c8', d: 1}], f: 'Medio estandarizado, de composición y profundidad controladas (pH 7,2-7,4). No interfiere con los antibióticos, así que los halos de inhibición son reproducibles (Kirby-Bauer).', v: 'Césped bacteriano con discos de antibiótico y halos transparentes alrededor. El diámetro del halo indica sensible, intermedio o resistente.'},
  {n: 'Caldo tioglicolato', t: ['enriquecido'], tubo: '#e5d58b', turbio: 1, f: 'Contiene tioglicolato, que reduce el oxígeno: crea un gradiente de oxígeno según la profundidad del tubo.', v: 'Aerobias arriba, anaerobias abajo y facultativas en todo el tubo. Útil para <i>Clostridium</i>.'},
  {n: 'Caldo BHI (infusión cerebro-corazón)', t: ['basico', 'enriquecido'], tubo: '#d9b86a', turbio: 1, f: 'Medio líquido muy nutritivo, para bacterias exigentes y para obtener cultivo puro en abundancia.', v: 'Turbidez uniforme cuando hay crecimiento.'},
  {n: 'Caldo selenito', t: ['enriquecido', 'selectivo'], tubo: '#efd9a0', turbio: 1, f: 'El selenito inhibe a los coliformes y deja crecer a <i>Salmonella</i> y <i>Shigella</i> antes de sembrar en placa.', v: 'Se incuba unas horas y se siembra en SS, XLD o Hektoen.'},
  {n: 'Cary-Blair, Amies y Stuart', t: ['transporte'], tubo: '#e8dca8', f: 'Medios semisólidos sin nutrientes para multiplicación: mantienen vivas a las bacterias sin que crezcan, hasta llegar al laboratorio. Cary-Blair se usa para heces; Amies y Stuart para hisopos.', v: 'Se usan con hisopo de dacrón. Rotular y entregar cuanto antes.'}
];
function placa(m) {
  const pos = [[-18, -14], [14, -18], [-4, 6], [20, 8], [-22, 18], [4, 24]];
  if (m.tubo) {
    return `<svg viewBox="0 0 90 110" class="placa" aria-hidden="true"><path d="M30 8V84a15 15 0 0 0 30 0V8" fill="rgba(255,255,255,.5)" stroke="#8a9a9d" stroke-width="3"/><path d="M33 26V84a12 12 0 0 0 24 0V26Z" fill="${m.tubo}"/>${m.turbio ? '<circle cx="42" cy="50" r="2" fill="#fff" opacity=".6"/><circle cx="50" cy="66" r="2" fill="#fff" opacity=".6"/><circle cx="45" cy="80" r="2" fill="#fff" opacity=".6"/>' : '<rect x="44" y="26" width="2" height="50" fill="#6b5b3a" opacity=".5"/>'}<rect x="27" y="3" width="36" height="10" rx="3" fill="#cfd8dc"/></svg>`;
  }
  return `<svg viewBox="0 0 100 100" class="placa" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#eef3f4" stroke="#b7c4c8" stroke-width="3"/><circle cx="50" cy="50" r="40" fill="${m.ag}"/>${m.col.map((c, i) => { const [dx, dy] = pos[i % 6]; const x = 50 + dx, y = 50 + dy; return `${c.h ? `<circle cx="${x}" cy="${y}" r="${c.d ? 14 : 13}" fill="${c.h}" opacity="${c.d ? 1 : .8}"/>` : ''}<circle cx="${x}" cy="${y}" r="${c.d ? 4 : 7.5}" fill="${c.c}" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>${c.k ? `<circle cx="${x}" cy="${y}" r="3.2" fill="${c.k}"/>` : ''}`; }).join('')}</svg>`;
}
let filtroMed = 'todos';
function pintarMedios() {
  $('#medios-grid').innerHTML = MED.filter(m => filtroMed === 'todos' || m.t.includes(filtroMed)).map(m => `<article class="medio"><div class="medio-vis">${m.img ? `<figure>${fig(m.img)}<figcaption>${m.pie}</figcaption></figure>` : placa(m)}</div><div class="medio-txt"><h4>${m.n}</h4><p class="etiquetas">${m.t.map(t => `<span class="t-${t}">${TIPOS[t]}</span>`).join('')}</p><p><b>Fundamento:</b> ${m.f}</p><p><b>Qué se ve y qué bacterias:</b> ${m.v}</p></div></article>`).join('');
}
['todos', ...Object.keys(TIPOS)].forEach(k => {
  const b = document.createElement('button');
  b.textContent = k === 'todos' ? 'Todos' : TIPOS[k];
  b.onclick = () => { filtroMed = k; [...$('#medios-filtros').children].forEach(x => x.setAttribute('aria-pressed', x === b)); pintarMedios(); };
  $('#medios-filtros').append(b);
});
$('#medios-filtros').children[0].click();

/* =========== Galería de bacilos Gram negativos =========== */
const CH = [
  ['glu', 'Glucosa', 'Fondo del TSI amarillo'], ['lac', 'Lactosa', 'Pico del TSI amarillo'], ['gas', 'Gas de glucosa', 'Burbujas o agar roto en el TSI'],
  ['sh2', 'SH₂', 'Ennegrecimiento'], ['cit', 'Citrato', 'Azul = positivo'], ['ure', 'Urea', 'Rosa fucsia = positivo'],
  ['ind', 'Indol', 'Anillo rojo (Kovac) en SIM'], ['mov', 'Movilidad', 'Turbidez que se aleja de la picadura'], ['orn', 'Ornitina', 'MIO púrpura = positivo'],
  ['lis', 'Lisina', 'LIA todo violeta = positivo'], ['rm', 'Rojo de metilo', 'Rojo = positivo'], ['onpg', 'ONPG', 'Amarillo = positivo'], ['sor', 'Sorbitol', 'Amarillo = fermenta']
];
const KEYS = CH.map(c => c[0]);
/* orden: glu lac gas sh2 cit ure ind mov orn lis rm onpg sor */
const ORG = [
  ['Pseudomonas spp.', '----VV--++---', ''],
  ['Providencia alcalifaciens', '+-V-+-++--+--', 'Colistina, nitrofurantoína'],
  ['Morganella morganii', '+-+--++++-+--', 'Nitrofurantoína'],
  ['Proteus vulgaris', '+-++V+-++-+--', 'Colistina, nitrofurantoína'],
  ['Proteus mirabilis', '+-V+V+++--+--', 'Colistina, nitrofurantoína'],
  ['Serratia liquefaciens', '+-+-+--++++++', 'Colistina, nitrofurantoína'],
  ['Serratia marcescens', '+-+-+--+++V++', 'Colistina, nitrofurantoína'],
  ['Hafnia alvei', '+-+----+++V+-', 'Amoxicilina-clavulánico'],
  ['Enterobacter cloacae', '+++-+V-++--++', 'Amoxicilina-clavulánico'],
  ['Enterobacter aerogenes', '+++-+--+++-++', 'Amoxicilina-clavulánico'],
  ['Klebsiella ozaenae', '+VV-VV---V++V', ''],
  ['Klebsiella oxytoca', '+++-+++--+V++', 'Ampicilina'],
  ['Klebsiella pneumoniae', '+++-++---+-++', ''],
  ['Escherichia coli', '+++---VVVV++-', ''],
  ['Escherichia coli enteropatógena', '+++---+VVV+++', ''],
  ['Shigella spp.', '+-----V-V-+VV', ''],
  ['Edwardsiella tarda', '+-++--++++++-', ''],
  ['Salmonella Typhi', '+--++--++++-+', ''],
  ['Salmonella Choleraesuis', '+-+VV--++++-+', ''],
  ['Salmonella Enteritidis', '+-+++--++++-+', ''],
  ['Yersinia enterocolitica', '+--+-VV-+-+++', 'Amoxicilina-clavulánico'],
  ['Citrobacter freundii', '+V+V+V-+V--++', 'Amoxicilina-clavulánico'],
  ['Citrobacter koseri', '+V+-+V+++-+++', '']
];
const TUBOS = [['tsi', 'TSI', 'glucosa · lactosa · gas · H₂S'], ['cit', 'Citrato', 'Simmons'], ['ure', 'Urea', 'Christensen'], ['sim', 'SIM', 'H₂S · indol · movilidad'], ['mio', 'MIO', 'ornitina'], ['lia', 'LIA', 'lisina'], ['rm', 'RM', 'rojo de metilo'], ['onpg', 'ONPG', 'β-galactosidasa'], ['sor', 'Sorbitol', 'fermentación']];
const FUND = {
  tsi: ['Agar hierro triple azúcar (TSI) y Kligler', 'Contiene glucosa (0,1 %), lactosa y, en el TSI, sacarosa (1 %), con rojo de fenol, tiosulfato y sulfato ferroso. Todo fermentador de glucosa acidifica el fondo (amarillo). En el pico hay oxígeno: si además fermenta lactosa o sacarosa, el pico también se mantiene ácido; si no, las peptonas lo alcalinizan (rojo). El gas rompe el agar y el H₂S forma sulfuro ferroso negro.', 'Pico rojo / fondo amarillo (K/A): fermenta solo glucosa (ej. <i>Salmonella</i>, <i>Shigella</i>). A/A: fermenta lactosa y/o sacarosa (ej. <i>E. coli</i>). K/K: no fermenta (ej. <i>Pseudomonas</i>). Leer a las 18-24 h.'],
  cit: ['Citrato de Simmons', 'El citrato es la única fuente de carbono y el fosfato de amonio la única de nitrógeno. Si la bacteria usa citrato, libera amoníaco, el medio se alcaliniza y el azul de bromotimol pasa de verde (pH 6,9) a azul.', 'Azul = positivo (<i>Klebsiella</i>, <i>Enterobacter</i>, <i>Citrobacter</i>, <i>Serratia</i>). Verde = negativo (<i>E. coli</i>, <i>Shigella</i>).'],
  ure: ['Urea de Christensen', 'La ureasa hidroliza la urea en dos moléculas de amoníaco y CO₂. El amoníaco alcaliniza el medio y el rojo de fenol vira de amarillo-anaranjado a rosa fucsia.', 'Rosa = positivo (<i>Proteus</i> rápido, <i>Klebsiella</i>, <i>Morganella</i>; también <i>H. pylori</i>). Amarillo = negativo.'],
  sim: ['SIM (sulfuro, indol, movilidad)', 'Tres pruebas en un tubo semisólido. H₂S: el tiosulfato y el hierro dan sulfuro ferroso negro. Indol: la triptofanasa degrada el triptófano a indol, que con el reactivo de Kovac forma un anillo rojo. Movilidad: las bacterias móviles se difunden y enturbian el medio alrededor de la picadura.', 'Negro = H₂S+. Anillo rojo = indol+. Turbidez difusa = móvil; crecimiento solo en la línea de picadura = inmóvil.'],
  mio: ['MIO (movilidad, indol, ornitina)', 'La descarboxilación de la ornitina es anaerobia y ocurre en dos etapas. Primero la glucosa se fermenta y acidifica el medio (pH < 6, amarillo), condición necesaria para activar la enzima. Luego la ornitina descarboxilasa forma putrescina, que alcaliniza y devuelve el color púrpura.', 'Púrpura = ornitina positiva. Amarillo = negativa (solo fermentó glucosa).'],
  lia: ['LIA (agar hierro lisina)', 'Combina glucosa, lisina, hierro y púrpura de bromocresol. La fermentación de glucosa acidifica el fondo; la lisina descarboxilasa forma cadaverina, que lo alcaliniza de nuevo. Detecta además H₂S.', 'Todo violeta (K/K) = lisina positiva. Pico violeta y fondo amarillo (K/A) = negativa. Negro = H₂S. En <i>Proteus</i>, <i>Providencia</i> y <i>Morganella</i> el pico se vuelve rojo por desaminasa.'],
  rm: ['Rojo de metilo (RM)', 'Detecta la fermentación ácido-mixta de la glucosa, que mantiene un pH por debajo de 4,4. El rojo de metilo es rojo a pH 4,2 y amarillo a 6,3. Las bacterias que siguen la vía butanodiólica (Voges-Proskauer positivas) producen menos ácido.', 'Rojo = positivo (<i>E. coli</i>, <i>Salmonella</i>, <i>Shigella</i>). Amarillo = negativo (<i>Klebsiella</i>, <i>Enterobacter</i>).'],
  onpg: ['ONPG (β-galactosidasa)', 'El ONPG es incoloro. Si la bacteria tiene β-galactosidasa lo hidroliza a o-nitrofenol, que es amarillo. Distingue a los fermentadores lentos de lactosa, que tienen la enzima pero les falta la permeasa.', 'Amarillo = positivo. Incoloro = negativo.'],
  sor: ['Fermentación de sorbitol', 'Las bacterias que fermentan el azúcar producen ácido, y el indicador de pH (rojo de fenol) vira de rojo a amarillo. Con <i>E. coli</i> O157:H7, que no fermenta sorbitol, se usa agar sorbitol-MacConkey.', 'Amarillo = fermenta. Rojo = no fermenta.']
};
const gnb = {i: null, mis: true, run: null, marks: {}};
const resueltos = () => { const o = {}; KEYS.forEach((k, j) => { const v = ORG[gnb.i][1][j]; o[k] = v === 'V' ? (Math.random() < .5 ? '+' : '-') : v; }); return o; };
const tuboSVG = k => {
  const cuerpos = {
    tsi: '<polygon id="tsi-sl" points="14,72 56,120 56,130 14,130"/><rect id="tsi-bt" x="14" y="130" width="42" height="90"/><ellipse id="tsi-h" class="neg" cx="35" cy="172" rx="16" ry="26"/><g id="tsi-g" class="blanco"><circle cx="24" cy="152" r="3.5"/><circle cx="45" cy="166" r="3"/><circle cx="30" cy="190" r="4"/><circle cx="46" cy="142" r="2.5"/></g>',
    cit: '<polygon id="cit-m" points="14,84 56,150 56,220 14,220"/><path id="cit-g" class="crema" d="M17 92L52 146"/>',
    ure: '<polygon id="ure-m" points="14,84 56,150 56,220 14,220"/><path id="ure-g" class="crema" d="M17 92L52 146"/>',
    sim: '<rect id="sim-m" x="14" y="74" width="42" height="146"/><ellipse id="sim-h" class="neg" cx="35" cy="150" rx="17" ry="62"/><rect id="sim-z" class="blanco" x="18" y="86" width="34" height="110" rx="17"/><rect id="sim-l" x="34" y="76" width="3" height="124" class="linea"/><rect id="sim-i" class="rojo" x="14" y="74" width="42" height="9"/>',
    mio: '<rect id="mio-m" x="14" y="74" width="42" height="146"/><rect id="mio-l" x="34" y="76" width="3" height="124" class="linea"/>',
    lia: '<polygon id="lia-sl" points="14,98 56,138 56,148 14,148"/><rect id="lia-bt" x="14" y="148" width="42" height="72"/><ellipse id="lia-h" class="neg" cx="35" cy="182" rx="15" ry="24"/>',
    rm: '<rect id="rm-m" x="14" y="96" width="42" height="124"/>',
    onpg: '<rect id="onpg-m" x="14" y="110" width="42" height="110"/>',
    sor: '<rect id="sor-m" x="14" y="110" width="42" height="110"/>'
  };
  return `<svg viewBox="0 0 70 235" aria-hidden="true"><defs><clipPath id="cl-${k}"><path d="M14 26V190a21 21 0 0 0 42 0V26Z"/></clipPath></defs><g clip-path="url(#cl-${k})">${cuerpos[k]}</g><path d="M11 14V190a24 24 0 0 0 48 0V14" fill="rgba(255,255,255,.1)" stroke="#8a9a9d" stroke-width="3"/><rect x="8" y="4" width="54" height="13" rx="4" fill="#d8dfe1" stroke="#9aa8ab"/></svg>`;
};
const setS = (id, p, v) => { const e = $('#' + id); if (e) e.style[p] = v; };
function colorear(run) {
  const ini = !run;
  const sin = (id, c) => setS(id, 'fill', c);
  const r = run || {};
  if (ini) { sin('tsi-sl', '#d65a2e'); sin('tsi-bt', '#d65a2e'); }
  else if (r.glu === '-') { sin('tsi-sl', '#b3271d'); sin('tsi-bt', '#b3271d'); }
  else if (r.lac === '+') { sin('tsi-sl', '#f1c40f'); sin('tsi-bt', '#f1c40f'); }
  else { sin('tsi-sl', '#b3271d'); sin('tsi-bt', '#f1c40f'); }
  setS('tsi-g', 'opacity', r.gas === '+' ? 1 : 0); setS('tsi-h', 'opacity', r.sh2 === '+' ? .92 : 0);
  sin('cit-m', r.cit === '+' ? '#1f5fbf' : '#2f8f3a'); setS('cit-g', 'opacity', ini ? 0 : r.cit === '+' ? 1 : .2);
  sin('ure-m', r.ure === '+' ? '#d6247f' : '#f2c76b'); setS('ure-g', 'opacity', ini ? 0 : .6);
  sin('sim-m', '#efe3c2'); setS('sim-h', 'opacity', r.sh2 === '+' ? .85 : 0); setS('sim-z', 'opacity', r.mov === '+' ? .6 : 0);
  setS('sim-l', 'opacity', ini ? 0 : .8); setS('sim-i', 'opacity', r.ind === '+' ? 1 : 0);
  sin('mio-m', ini || r.orn === '+' ? '#7a4aa8' : '#e9c93a'); setS('mio-l', 'opacity', ini ? 0 : .8);
  sin('lia-sl', '#7b4fa8'); sin('lia-bt', ini || r.lis === '+' ? '#7b4fa8' : '#e9c93a'); setS('lia-h', 'opacity', r.sh2 === '+' ? .9 : 0);
  sin('rm-m', ini ? '#e4cf86' : r.rm === '+' ? '#c4202d' : '#f0c63a');
  sin('onpg-m', r.onpg === '+' ? '#f2dc19' : '#e9efec');
  sin('sor-m', r.sor === '+' ? '#eec62d' : '#cf2b2b');
}
$('#gnb-tubos').innerHTML = TUBOS.map(([k, n, s]) => `<button class="tubo" data-t="${k}" aria-label="${n}: ${s}">${tuboSVG(k)}<b>${n}</b><small>${s}</small></button>`).join('');
$('#gnb-tubos').onclick = e => {
  const b = e.target.closest('.tubo'); if (!b) return;
  const [t, f, l] = FUND[b.dataset.t];
  $$('.tubo').forEach(x => x.classList.toggle('sel', x === b));
  $('#gnb-fund').innerHTML = `<h4>${t}</h4><p><b>Fundamento:</b> ${f}</p><p><b>Cómo se lee:</b> ${l}</p>`;
};
$('#gnb-sel').innerHTML = '<option value="r">🎲 Aislamiento misterioso</option>' + ORG.map((o, i) => `<option value="${i}">${o[0]}</option>`).join('');
const sg = v => v === '-' ? '−' : v;
function nuevoEnsayo() {
  const v = $('#gnb-sel').value;
  gnb.mis = v === 'r';
  gnb.i = gnb.mis ? Math.floor(Math.random() * ORG.length) : +v;
  gnb.run = null; gnb.marks = {};
  colorear(null);
  $('#gnb-lectura').innerHTML = '';
  $('#gnb-inc').disabled = false;
  $('#gnb-fund').innerHTML = gnb.mis ? '<p>Aislamiento misterioso listo. Pulsa <b>Inocular e incubar</b>. Toca un tubo para ver su fundamento.</p>' : `<p>Aislamiento: <b>${ORG[gnb.i][0]}</b>. Pulsa <b>Inocular e incubar</b>. Toca un tubo para ver su fundamento.</p>`;
}
$('#gnb-sel').onchange = nuevoEnsayo;
$('#gnb-nuevo').onclick = nuevoEnsayo;
$('#gnb-inc').onclick = () => {
  gnb.run = resueltos();
  colorear(gnb.run);
  $('#gnb-inc').disabled = true;
  if (!gnb.mis) return mostrarTabla();
  $('#gnb-lectura').innerHTML = `<h4 class="sub">Interpreta los tubos</h4><div class="lectura">${CH.map(([k, n, h]) => `<div class="fila" data-k="${k}"><span><b>${n}</b><small>${h}</small></span><span class="par"><button data-v="+" aria-pressed="false">+</button><button data-v="-" aria-pressed="false">−</button></span></div>`).join('')}</div><button id="gnb-comp" class="boton">Comprobar lectura</button><div id="gnb-res"></div>`;
};
function mostrarTabla() {
  const o = ORG[gnb.i];
  $('#gnb-lectura').innerHTML = `<h4 class="sub">${o[0]}: perfil esperado y resultado de este ensayo</h4><div class="tabla"><table><tr><th>Prueba</th><th>Tarjeta</th><th>Este ensayo</th></tr>${CH.map(([k, n], j) => `<tr><td>${n}</td><td>${sg(o[1][j])}${o[1][j] === 'V' ? ' (variable)' : ''}</td><td>${sg(gnb.run[k])}</td></tr>`).join('')}</table></div>${o[2] ? `<p class="aviso"><b>Resistencia natural:</b> ${o[2]}.</p>` : ''}`;
}
$('#gnb-lectura').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.v) {
    const k = b.closest('.fila').dataset.k;
    gnb.marks[k] = b.dataset.v;
    [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b));
  } else if (b.id === 'gnb-comp') {
    let ok = 0, falta = 0;
    $$('#gnb-lectura .fila').forEach(f => {
      const k = f.dataset.k, m = gnb.marks[k];
      f.classList.remove('bien', 'mal');
      if (!m) { falta++; return; }
      if (m === gnb.run[k]) { ok++; f.classList.add('bien'); } else f.classList.add('mal');
    });
    const cand = ORG.map((o, i) => ({i, mal: KEYS.filter((k, j) => gnb.marks[k] && o[1][j] !== 'V' && o[1][j] !== gnb.marks[k]).length})).sort((a, b) => a.mal - b.mal).slice(0, 5);
    $('#gnb-res').innerHTML = `<p class="aviso">Lecturas correctas: <b>${ok}</b> de ${KEYS.length}${falta ? ` (${falta} sin marcar)` : ''}. Según tu lectura, estas son las bacterias más compatibles. Elige una:</p><div class="pestanas">${cand.map(c => `<button data-g="${c.i}">${ORG[c.i][0]} (${c.mal} diferencias)</button>`).join('')}</div><div id="gnb-rev"></div>`;
  } else if (b.dataset.g !== undefined) {
    const acierto = +b.dataset.g === gnb.i;
    $('#gnb-rev').innerHTML = `<p class="${acierto ? 'ok' : 'no'}">${acierto ? '¡Correcto!' : 'No era esa.'} El aislamiento era <b>${ORG[gnb.i][0]}</b>.</p>`;
    mostrarTablaAbajo();
  }
};
function mostrarTablaAbajo() {
  const o = ORG[gnb.i];
  $('#gnb-rev').insertAdjacentHTML('beforeend', `<div class="tabla"><table><tr><th>Prueba</th><th>Tarjeta</th><th>Este ensayo</th></tr>${CH.map(([k, n], j) => `<tr><td>${n}</td><td>${sg(o[1][j])}${o[1][j] === 'V' ? ' (variable)' : ''}</td><td>${sg(gnb.run[k])}</td></tr>`).join('')}</table></div>${o[2] ? `<p class="aviso"><b>Resistencia natural:</b> ${o[2]}.</p>` : ''}`);
}
nuevoEnsayo();

/* =========== Cocos Gram positivos =========== */
const GP = [
  ['Staphylococcus aureus', 'b+ +fRR-+'.replace(/ /g, '')],
  ['Staphylococcus coagulasa negativo (S. epidermidis)', 'g+-cRR-+'],
  ['Streptococcus pyogenes (grupo A)', 'b--nSR--'],
  ['Streptococcus agalactiae (grupo B)', 'b--nRR--'],
  ['Streptococcus pneumoniae', 'a--nRS--'],
  ['Estreptococos del grupo viridans', 'a--nRR--'],
  ['Streptococcus bovis (grupo D, no enterococo)', 'g--nRR+-'],
  ['Enterococcus faecalis', 'g--nRR++']
];
const PR = [
  ['hem', 'Hemólisis', 'Agar sangre'], ['cat', 'Catalasa', 'H₂O₂ al 3 %'], ['coag', 'Coagulasa', 'Plasma en tubo'], ['man', 'Manitol salado', 'NaCl 7,5 % + manitol'],
  ['bac', 'Bacitracina', 'Disco 0,04 U'], ['opt', 'Optoquina', 'Disco'], ['be', 'Bilis-esculina', 'Bilis 40 % + esculina'], ['nacl', 'NaCl 6,5 %', 'Caldo hipersalino']
];
const FG = {
  hem: ['Hemólisis en agar sangre', 'Las hemolisinas rompen los eritrocitos. α: reducen la hemoglobina a metahemoglobina (halo verdoso, lisis parcial). β: lisis total (halo transparente). γ: no hay hemólisis.', 'Cocos catalasa negativos: β = <i>S. pyogenes</i>/<i>S. agalactiae</i>; α = <i>S. pneumoniae</i>/viridans; γ = enterococos.'],
  cat: ['Catalasa', 'La catalasa hidroliza el peróxido de hidrógeno en agua y oxígeno, que se libera en burbujas. Se lee en 10-20 s. No tomar colonias de agar sangre: dan falsos positivos. Control positivo: <i>S. aureus</i>; negativo: <i>S. pyogenes</i>.', 'Burbujas = positiva (<i>Staphylococcus</i>). Sin burbujas = negativa (<i>Streptococcus</i>, <i>Enterococcus</i>).'],
  coag: ['Coagulasa', 'La coagulasa convierte el fibrinógeno del plasma en fibrina. Se puede medir como factor de agregación (en lámina) o como enzima libre (en tubo, 4 h a 35 °C; si es negativa, hasta 24 h). Se hace solo con cocos en racimos catalasa positivos.', 'Coágulo = positiva (<i>S. aureus</i>). Plasma líquido = negativa (estafilococos coagulasa negativos).'],
  man: ['Agar manitol salado', 'El NaCl al 7,5 % es selectivo para estafilococos. El manitol con rojo de fenol diferencia: si lo fermentan, acidifican el medio y este se vuelve amarillo.', 'Amarillo = fermenta (<i>S. aureus</i>). Crece sin cambio de color = estafilococo que no fermenta. Sin crecimiento = no es estafilococo.'],
  bac: ['Bacitracina', 'Los estreptococos β-hemolíticos del grupo A son sensibles a concentraciones bajas de bacitracina, a diferencia de la mayoría de los otros estreptococos. Es una prueba presuntiva.', 'Halo de inhibición = sensible (<i>S. pyogenes</i>). Sin halo = resistente.'],
  opt: ['Optoquina', 'La etilhidrocupreína (optoquina) inhibe a muy baja concentración a <i>S. pneumoniae</i> y no a otros estreptococos α-hemolíticos. La solubilidad en bilis la confirma.', 'Halo de inhibición = sensible (<i>S. pneumoniae</i>). Sin halo = resistente (viridans).'],
  be: ['Bilis-esculina', 'La bilis inhibe a la mayoría de los estreptococos. Los que hidrolizan la esculina liberan esculetina, que con el citrato férrico forma un compuesto negro-pardo.', 'Ennegrecimiento = positiva (<i>Enterococcus</i>, grupo D). Sin cambio = negativa.'],
  nacl: ['Crecimiento en NaCl 6,5 %', 'Algunas bacterias resisten concentraciones altas de sal. Se usa para separar enterococos de otros estreptococos del grupo D.', 'Turbidez = positiva (<i>Enterococcus</i>). Claro = negativa (<i>S. bovis</i>).']
};
const gp = {i: 0, hechas: new Set(), fin: false};
function dibujoGP(k, v) {
  const f = (s, w = 120) => `<svg viewBox="0 0 120 100" class="res" aria-hidden="true">${s}</svg>`;
  if (k === 'hem') { const c = {a: ['#7f8a2b', 'α-hemólisis: halo verdoso'], b: ['#e9b8b0', 'β-hemólisis: halo transparente'], g: ['#8e1f25', 'γ: sin cambio']}[v]; return [f(`<circle cx="60" cy="50" r="44" fill="#8e1f25" stroke="#b7c4c8" stroke-width="3"/><circle cx="60" cy="50" r="${v === 'g' ? 8 : 24}" fill="${c[0]}" opacity=".9"/><circle cx="60" cy="50" r="6" fill="#efe3c0"/>`), c[1]]; }
  if (k === 'cat') return [f(`<rect x="10" y="60" width="100" height="22" rx="3" fill="#dfe8ea" stroke="#9aa8ab"/><ellipse cx="60" cy="58" rx="30" ry="12" fill="#eef7fb" stroke="#9fc4d6"/>${v === '+' ? [[44, 52], [54, 46], [66, 50], [74, 44], [58, 56], [48, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#9fc4d6"/>`).join('') : ''}`), v === '+' ? 'Burbujas: positiva' : 'Sin burbujas: negativa'];
  if (k === 'coag') return [f(`<path d="M42 12V70a18 18 0 0 0 36 0V12" fill="rgba(255,255,255,.4)" stroke="#8a9a9d" stroke-width="3"/>${v === '+' ? '<path d="M45 30V70a15 15 0 0 0 30 0V30Z" fill="#f3e9c4"/><path d="M45 30h30" stroke="#d4c58f" stroke-width="2"/>' : '<path d="M45 52L75 46V70a15 15 0 0 1-30 0Z" fill="#f6e9a8" opacity=".85"/>'}`), v === '+' ? 'Coágulo firme: positiva' : 'Plasma líquido: negativa'];
  if (k === 'man') { const m = {f: ['#f2d95a', 'Amarillo: fermenta'], c: ['#d86a6a', 'Crece sin fermentar'], n: ['#d86a6a', 'No crece']}[v]; return [f(`<circle cx="60" cy="50" r="44" fill="${v === 'f' ? '#f5e27a' : '#d86a6a'}" stroke="#b7c4c8" stroke-width="3"/>${v === 'n' ? '' : '<circle cx="46" cy="42" r="5" fill="#f4eed2"/><circle cx="70" cy="48" r="5" fill="#f4eed2"/><circle cx="58" cy="66" r="5" fill="#f4eed2"/>'}`), m[1]]; }
  if (k === 'bac' || k === 'opt') return [f(`<circle cx="60" cy="50" r="44" fill="#e3d2a0" stroke="#b7c4c8" stroke-width="3"/>${v === 'S' ? '<circle cx="60" cy="50" r="26" fill="#f4ecd0"/>' : ''}<circle cx="60" cy="50" r="5" fill="#fff" stroke="#9aa8ab"/>`), v === 'S' ? 'Halo de inhibición: sensible' : 'Sin halo: resistente'];
  if (k === 'be') return [f(`<path d="M42 12V70a18 18 0 0 0 36 0V12" fill="rgba(255,255,255,.4)" stroke="#8a9a9d" stroke-width="3"/><path d="M45 42L75 56V70a15 15 0 0 1-30 0Z" fill="${v === '+' ? '#2a2018' : '#d9c58a'}"/><path d="M45 42L75 56" stroke="#8a7a50" stroke-width="1"/>`), v === '+' ? 'Negro: positiva' : 'Sin cambio: negativa'];
  return [f(`<path d="M42 12V70a18 18 0 0 0 36 0V12" fill="rgba(255,255,255,.4)" stroke="#8a9a9d" stroke-width="3"/><path d="M45 30V70a15 15 0 0 0 30 0V30Z" fill="${v === '+' ? '#d8c58a' : '#ece6c6'}" opacity="${v === '+' ? 1 : .5}"/>`), v === '+' ? 'Turbio: crece' : 'Claro: no crece'];
}
const etq = {hem: {a: 'α', b: 'β', g: 'γ'}, man: {f: 'fermenta', c: 'crece, no fermenta', n: 'no crece'}};
function pintarGP() {
  $('#gpc-pruebas').innerHTML = PR.map(([k, n, s], j) => {
    const v = GP[gp.i][1][j], hecha = gp.hechas.has(k);
    return `<div class="prueba ${hecha ? 'hecha' : ''}"><b>${n}</b><small>${s}</small>${hecha ? (() => { const [svg, t] = dibujoGP(k, v); return svg + `<span>${t}</span>`; })() : `<button data-p="${k}">Realizar prueba</button>`}<button class="info" data-i="${k}" aria-label="Fundamento de ${n}">?</button></div>`;
  }).join('');
  $('#gpc-cuenta').textContent = `Pruebas realizadas: ${gp.hechas.size} de ${PR.length}`;
  $('#gpc-adivina').innerHTML = gp.fin ? '' : `<h4 class="sub">¿Qué bacteria es?</h4><div class="pestanas">${GP.map(([n], i) => `<button data-a="${i}">${n}</button>`).join('')}</div>`;
}
function nuevoGP() { gp.i = Math.floor(Math.random() * GP.length); gp.hechas = new Set(); gp.fin = false; $('#gpc-fund').innerHTML = '<p>Realiza las pruebas que consideres necesarias. Toca <b>?</b> para ver el fundamento de cada una.</p>'; pintarGP(); }
$('#gpc-nuevo').onclick = nuevoGP;
$('#gpc-pruebas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.p) { gp.hechas.add(b.dataset.p); pintarGP(); }
  if (b.dataset.i) { const [t, f, l] = FG[b.dataset.i]; $('#gpc-fund').innerHTML = `<h4>${t}</h4><p><b>Fundamento:</b> ${f}</p><p><b>Cómo se lee:</b> ${l}</p>`; }
};
$('#gpc-adivina').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const ok = +b.dataset.a === gp.i;
  gp.fin = true;
  PR.forEach(([k]) => gp.hechas.add(k));
  pintarGP();
  $('#gpc-adivina').innerHTML = `<p class="${ok ? 'ok' : 'no'}">${ok ? '¡Correcto!' : 'No era esa.'} El aislamiento era <b>${GP[gp.i][0]}</b>. ${ok ? `Lo resolviste con ${gp.usadas ?? ''}` : ''}</p>`.replace(/ Lo resolviste con $/, '');
};
const _adiv = $('#gpc-adivina').onclick;
$('#gpc-adivina').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.a !== undefined) gp.usadas = `${gp.hechas.size} pruebas.`; _adiv(e); };
nuevoGP();
$('#gpc-flujo').innerHTML = `<ul class="flujo"><li><b>Cocos Gram positivos</b><ul>
<li><b>Catalasa +</b> (<i>Staphylococcus</i>) → coagulasa
 <ul><li>Coagulasa + → <b><i>S. aureus</i></b> (manitol salado amarillo)</li><li>Coagulasa − → <b>estafilococo coagulasa negativo</b> (<i>S. epidermidis</i>, <i>S. saprophyticus</i>)</li></ul></li>
<li><b>Catalasa −</b> (<i>Streptococcus</i>, <i>Enterococcus</i>) → hemólisis
 <ul><li><b>β-hemólisis</b> → bacitracina: sensible → <b><i>S. pyogenes</i></b>; resistente → <b><i>S. agalactiae</i></b> (CAMP +)</li>
 <li><b>α-hemólisis</b> → optoquina: sensible → <b><i>S. pneumoniae</i></b> (soluble en bilis); resistente → <b>viridans</b></li>
 <li><b>γ o sin hemólisis</b> → bilis-esculina: positiva → NaCl 6,5 %: crece → <b><i>Enterococcus</i></b>; no crece → <b><i>S. bovis</i></b></li></ul></li></ul></li></ul>`;

/* tarjeta de referencia: tabla con todos los perfiles */
(function () {
  const cls = v => v === '+' ? 'p' : v === '-' ? 'n' : 'v';
  $('#tabla-ref').innerHTML = `<table class="tref"><tr><th>Bacteria</th>${CH.map(c => `<th>${c[1]}</th>`).join('')}<th>Resistencia natural</th></tr>${ORG.map(o => `<tr><td><i>${o[0]}</i></td>${[...o[1]].map(v => `<td class="${cls(v)}">${sg(v)}</td>`).join('')}<td>${o[2] || ''}</td></tr>`).join('')}</table>`;
})();
