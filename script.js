const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const COL = {'+': '#6a3d9a', '-': '#d63a73', 'BAAR': '#b3261e'};
const GRAM = {'+': 'Gram positivo', '-': 'Gram negativo', 'BAAR': 'BAAR (ácido-alcohol resistente)'};

/* ---------- Iconos de morfología ---------- */
const ICON = {
  coco: '<circle cx="28" cy="22" r="10"/>',
  racimos: '<circle cx="18" cy="12" r="6"/><circle cx="30" cy="12" r="6"/><circle cx="12" cy="24" r="6"/><circle cx="24" cy="24" r="6"/><circle cx="36" cy="24" r="6"/><circle cx="18" cy="36" r="6"/><circle cx="30" cy="36" r="6"/>',
  cadenas: [[6,32],[15,26],[24,21],[33,21],[42,26],[51,32]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5.5"/>`).join(''),
  diplo: '<circle cx="12" cy="14" r="6"/><circle cx="24" cy="14" r="6"/><circle cx="26" cy="32" r="6"/><circle cx="38" cy="32" r="6"/>',
  tetrada: '<circle cx="21" cy="15" r="7"/><circle cx="35" cy="15" r="7"/><circle cx="21" cy="29" r="7"/><circle cx="35" cy="29" r="7"/>',
  sarcina: '<g opacity=".5"><circle cx="26" cy="12" r="6"/><circle cx="38" cy="12" r="6"/><circle cx="26" cy="24" r="6"/><circle cx="38" cy="24" r="6"/></g><circle cx="18" cy="20" r="6"/><circle cx="30" cy="20" r="6"/><circle cx="18" cy="32" r="6"/><circle cx="30" cy="32" r="6"/>',
  bacilos: '<rect x="4" y="9" width="34" height="11" rx="5.5"/><rect x="14" y="26" width="34" height="11" rx="5.5"/>',
  esporas: '<rect x="4" y="9" width="38" height="13" rx="6"/><ellipse cx="22" cy="15.5" rx="5" ry="3.5" fill="#fff"/><rect x="10" y="27" width="38" height="13" rx="6"/><ellipse cx="30" cy="33.5" rx="5" ry="3.5" fill="#fff"/>',
  cocobacilos: '<ellipse cx="14" cy="14" rx="9" ry="6"/><ellipse cx="34" cy="18" rx="9" ry="6"/><ellipse cx="20" cy="33" rx="9" ry="6"/>',
  diplobacilo: '<rect x="3" y="16" width="24" height="12" rx="6"/><rect x="29" y="16" width="24" height="12" rx="6"/>',
  estreptobacilo: '<rect x="2" y="16" width="17" height="12" rx="5"/><rect x="20" y="16" width="17" height="12" rx="5"/><rect x="38" y="16" width="17" height="12" rx="5"/>',
  empalizada: [0,1,2,3,4].map(i => `<rect x="${7 + i * 9}" y="8" width="7" height="28" rx="3.5"/>`).join(''),
  letras: '<rect x="6" y="8" width="26" height="8" rx="4" transform="rotate(-25 19 12)"/><rect x="14" y="26" width="26" height="8" rx="4" transform="rotate(20 27 30)"/><rect x="26" y="8" width="20" height="8" rx="4" transform="rotate(35 36 12)"/>',
  vibrio: '<path d="M10 14Q28 42 46 14" fill="none" stroke-width="9" stroke-linecap="round"/>',
  curvo: '<path d="M5 32Q14 8 26 22T47 14" fill="none" stroke-width="8" stroke-linecap="round"/>',
  espirilo: '<path d="M3 24Q9 8 16 24T29 24T42 24T54 24" fill="none" stroke-width="6" stroke-linecap="round"/>',
  espiroqueta: '<path d="M3 22q3-12 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0" fill="none" stroke-width="3" stroke-linecap="round"/>',
  filamento: '<path d="M3 36C14 6 22 40 30 18S46 8 53 30" fill="none" stroke-width="4" stroke-linecap="round"/>'
};
const icono = (m, c) => `<svg viewBox="0 0 56 44" fill="${c}" stroke="${c}" stroke-width="0" aria-hidden="true">${ICON[m]}</svg>`;

/* ---------- Introducción: formas y agrupaciones ---------- */
const GRUPOS = [
  ['Cocos', 'Forma esférica u ovalada (0,5 a 1 µm). Al dividirse quedan unidos de formas características.', [
    ['Coco', 'coco', 'Célula esférica aislada.', 'Ej.: <i>Micrococcus</i>'],
    ['Diplococo', 'diplo', 'Se dividen en un plano y quedan en parejas.', 'Ej.: <i>S. pneumoniae</i>, <i>Enterococcus</i>, <i>Moraxella</i> (Gram negativo)'],
    ['Estreptococo', 'cadenas', 'Se dividen en planos paralelos y forman cadenas.', 'Ej.: <i>S. pyogenes</i>'],
    ['Tétrada', 'tetrada', 'Se dividen en dos planos perpendiculares: grupos de 4.', 'Ej.: <i>Micrococcus</i>'],
    ['Sarcina', 'sarcina', 'Tres planos perpendiculares: paquetes cúbicos de 8 o más.', 'Ej.: <i>Sarcina</i>'],
    ['Estafilococo', 'racimos', 'Se dividen en tres planos distintos: racimos.', 'Ej.: <i>S. aureus</i>']]],
  ['Bacilos', 'Forma de bastón (0,5 a 20 µm). Se agrupan menos que los cocos.', [
    ['Bacilo', 'bacilos', 'Bastón aislado, recto.', 'Ej.: <i>E. coli</i>, <i>Klebsiella</i>, <i>Pseudomonas</i>, <i>Salmonella</i>'],
    ['Bacilo esporulado', 'esporas', 'Bastón con espora interna (zona clara).', 'Ej.: <i>Clostridium</i>, <i>Bacillus</i>'],
    ['Cocobacilo', 'cocobacilos', 'Forma intermedia entre coco y bacilo.', 'Ej.: <i>H. influenzae</i>, <i>B. pertussis</i>'],
    ['Diplobacilo', 'diplobacilo', 'Dos bacilos unidos en pareja, por división en un mismo plano.', 'Ej.: <i>Moraxella lacunata</i>'],
    ['Estreptobacilo', 'estreptobacilo', 'Bacilos unidos en cadena.', 'Ej.: <i>Bacillus anthracis</i>'],
    ['Empalizada', 'empalizada', 'Bacilos paralelos, lado a lado.', 'Ej.: <i>Corynebacterium</i>'],
    ['Letras chinas', 'letras', 'Bacilos en ángulo o en V, parecidos a letras chinas.', 'Ej.: <i>C. diphtheriae</i>']]],
  ['Curvos y espirales', 'Forma helicoidal o curva (1 a 100 µm).', [
    ['Vibrio', 'vibrio', 'Bastón curvo, en forma de coma.', 'Ej.: <i>Vibrio cholerae</i>'],
    ['Curvo o espiral', 'curvo', 'Bacilo curvo o con pocas vueltas.', 'Ej.: <i>H. pylori</i>'],
    ['Espirilo', 'espirilo', 'Espiral rígida con varias vueltas.', 'Ej.: <i>Spirillum</i>'],
    ['Espiroqueta', 'espiroqueta', 'Espiral flexible y apretada, tipo sacacorchos.', 'Ej.: <i>Treponema</i>, <i>Leptospira</i>']]],
  ['Filamentosas', 'Hilos largos que al microscopio recuerdan a los hongos.', [
    ['Filamentosa', 'filamento', 'Filamentos largos, a veces ramificados.', 'Ej.: <i>Nocardia</i>, <i>Actinomyces</i>']]]
];
$('#formas').innerHTML = GRUPOS.map(([g, d, items]) => `<div class="grupo-forma"><h4>${g}</h4><p>${d}</p><div class="cartas">${items.map(([n, ic, t, ej]) => `<div class="carta">${icono(ic, '#15302f')}<b>${n}</b><span>${t}</span><small>${ej}</small></div>`).join('')}</div></div>`).join('');

/* ---------- Bacterias ---------- */
const BAC = {
  saureus: {n: 'Staphylococcus aureus', g: '+', m: 'racimos', f: 'Cocos en racimos', d: 'Produce pus y destruye tejido. Tiene coagulasa, proteína A (evita la fagocitosis) y toxinas como la exfoliativa y la TSST-1. El SARM resiste a los betalactámicos.', l: 'Catalasa positiva y coagulasa positiva. Crece en agar sangre (beta-hemólisis) y en agar manitol salado (colonias amarillas).'},
  spyogenes: {n: 'Streptococcus pyogenes', g: '+', m: 'cadenas', f: 'Cocos en cadenas', d: 'Estreptococo beta-hemolítico del grupo A. La proteína M evita la fagocitosis y las estreptolisinas destruyen células. Sus exotoxinas pirógenas explican la fiebre y la escarlatina.', l: 'Catalasa negativa, beta-hemólisis amplia y sensible al disco de bacitracina.'},
  mleprae: {n: 'Mycobacterium leprae', g: 'BAAR', m: 'bacilos', f: 'Bacilos ácido-alcohol resistentes', d: 'Crece muy lento y prefiere las zonas frías del cuerpo: piel, nervios periféricos y nariz. Invade las células de Schwann y causa pérdida de sensibilidad y deformidades.', l: 'No se cultiva en medios artificiales. Se diagnostica con baciloscopía (Ziehl-Neelsen) de linfa cutánea y con biopsia.'},
  paeruginosa: {n: 'Pseudomonas aeruginosa', g: '-', m: 'bacilos', f: 'Bacilos aerobios, móviles', d: 'Produce piocianina (pigmento verde azulado), exotoxina A y biopelículas. Es naturalmente resistente a muchos antibióticos y por eso predomina en hospitales.', l: 'Oxidasa positiva y no fermenta lactosa. Las colonias tienen olor dulce y color verdoso.'},
  cperfringens: {n: 'Clostridium perfringens', g: '+', m: 'esporas', f: 'Bacilos grandes, esporulados, anaerobios', d: 'Su toxina alfa (lecitinasa) destruye las membranas celulares: necrosis del músculo, gas en los tejidos y hemólisis.', l: 'Crece solo sin oxígeno. En agar sangre forma un doble halo de hemólisis. Prueba de Nagler positiva.'},
  spneumoniae: {n: 'Streptococcus pneumoniae', g: '+', m: 'diplo', f: 'Diplococos lanceolados con cápsula', d: 'La cápsula de polisacárido evita la fagocitosis. La neumolisina daña el epitelio y provoca inflamación en el alvéolo.', l: 'Alfa-hemolítico, sensible a optoquina y soluble en bilis. Existe antígeno en orina.'},
  mtb: {n: 'Mycobacterium tuberculosis', g: 'BAAR', m: 'bacilos', f: 'Bacilos ácido-alcohol resistentes', d: 'Se transmite por aerosoles. Los macrófagos lo fagocitan pero no lo destruyen, y se forman granulomas con necrosis caseosa en el pulmón.', l: 'Baciloscopía con Ziehl-Neelsen y cultivo en Löwenstein-Jensen, que tarda de 3 a 8 semanas. Las pruebas moleculares (Xpert MTB/RIF) detectan también resistencia a rifampicina.'},
  cdiph: {n: 'Corynebacterium diphtheriae', g: '+', m: 'letras', f: 'Bacilos pleomórficos en "letras chinas"', d: 'La toxina diftérica, codificada por un bacteriófago, inhibe la síntesis de proteínas (factor EF-2). Destruye la mucosa y daña corazón y nervios.', l: 'Medios con telurito (colonias grises o negras) y Loeffler. Hay que avisar al laboratorio: otras especies de <i>Corynebacterium</i> son flora de piel y suelen ser contaminantes.'},
  bpert: {n: 'Bordetella pertussis', g: '-', m: 'cocobacilos', f: 'Cocobacilos pequeños, aerobios estrictos', d: 'La toxina pertussis, la adenilato ciclasa y la citotoxina traqueal destruyen el epitelio ciliado, y el moco ya no se puede eliminar.', l: 'Exigente: crece en agar Bordet-Gengou o Regan-Lowe. La PCR es la prueba más sensible al inicio de la enfermedad.'},
  kpneu: {n: 'Klebsiella pneumoniae', g: '-', m: 'bacilos', f: 'Bacilos encapsulados, inmóviles', d: 'La cápsula forma colonias mucoides y evita la fagocitosis. Algunas cepas producen BLEE o carbapenemasas y son muy difíciles de tratar.', l: 'Fermenta lactosa (colonias rosadas y mucosas en MacConkey), ureasa positiva e indol negativo.'},
  hinf: {n: 'Haemophilus influenzae', g: '-', m: 'cocobacilos', f: 'Cocobacilos pequeños', d: 'La cápsula tipo b es su principal factor de virulencia. Las cepas sin cápsula causan otitis, sinusitis y exacerbaciones de EPOC. La vacuna Hib redujo mucho la enfermedad invasiva.', l: 'Necesita factor X y V: crece en agar chocolate y forma satelitismo alrededor de colonias de <i>S. aureus</i> en agar sangre.'},
  mcat: {n: 'Moraxella catarrhalis', g: '-', m: 'diplo', f: 'Diplococos', d: 'Coloniza la vía respiratoria alta. Casi todas las cepas producen betalactamasa y resisten a penicilina y ampicilina.', l: 'Oxidasa positiva y DNasa positiva. Crece en agar sangre y agar chocolate.'},
  hpylori: {n: 'Helicobacter pylori', g: '-', m: 'curvo', f: 'Bacilos curvos o espirales, microaerófilos', d: 'La ureasa convierte la urea en amoníaco y neutraliza el ácido a su alrededor. Los flagelos le permiten atravesar el moco y las toxinas CagA y VacA dañan el epitelio.', l: 'Ureasa, oxidasa y catalasa positivas. En la biopsia se usa el test rápido de ureasa; el cultivo requiere atmósfera microaerófila.'},
  ecoli: {n: 'Escherichia coli', g: '-', m: 'bacilos', f: 'Bacilos fermentadores de lactosa', d: 'Según el patotipo: fimbrias para adherirse al urotelio (UPEC), toxinas (ETEC y toxina Shiga en EHEC) o invasión de la mucosa (EIEC). El LPS puede desencadenar choque séptico.', l: 'Colonias rosadas en MacConkey y verde metálico en agar EMB. Indol positivo. <i>E. coli</i> O157:H7 no fermenta sorbitol.'},
  salm: {n: 'Salmonella', g: '-', m: 'bacilos', f: 'Bacilos móviles, no fermentan lactosa', d: 'Invade las células M del intestino y sobrevive dentro de los macrófagos. <i>S.</i> Typhi tiene cápsula Vi.', l: 'Colonias incoloras con centro negro (H2S positivo) en agar SS o XLD. Se confirma por serotipificación.'},
  shig: {n: 'Shigella', g: '-', m: 'bacilos', f: 'Bacilos inmóviles, no fermentan lactosa', d: 'Invade el epitelio del colon y pasa de célula a célula. La toxina Shiga de <i>S. dysenteriae</i> daña los vasos. Bastan muy pocas bacterias para infectar.', l: 'Colonias incoloras sin H2S en agar SS o XLD. Es muy frágil: la muestra debe procesarse pronto.'},
  yers: {n: 'Yersinia enterocolitica', g: '-', m: 'cocobacilos', f: 'Cocobacilos', d: 'Invade el íleon terminal y los ganglios mesentéricos. Puede crecer a 4 °C, incluso en alimentos refrigerados.', l: 'Agar CIN (colonias en "ojo de buey"). Se incuba a 25-30 °C o se usa enriquecimiento en frío.'},
  enter: {n: 'Enterococcus', g: '+', m: 'diplo', f: 'Cocos en parejas y cadenas cortas', d: 'Resiste bilis, sal y calor. Es intrínsecamente resistente a cefalosporinas, y algunas cepas lo son a vancomicina (ERV).', l: 'Crece en bilis-esculina y en NaCl al 6,5 %. PYR positivo. Las especies principales son <i>E. faecalis</i> y <i>E. faecium</i>.'}
};

/* ---------- Regiones, muestras ---------- */
const REG = {
  piel: {n: 'Piel, mucosas y tejidos blandos', u: 2,
    d: 'La piel y las mucosas son la primera barrera. Cuando se rompen (heridas, quemaduras, cirugías, picaduras) las bacterias entran a los tejidos blandos: grasa, músculo y fascia.',
    b: [
      ['saureus', ['Impétigo, foliculitis, forúnculos y ántrax', 'Abscesos y celulitis', 'Síndrome de piel escaldada estafilocócica', 'Infección de heridas quirúrgicas y úlceras']],
      ['spyogenes', ['Impétigo', 'Erisipela y celulitis', 'Fascitis necrosante', 'Secuelas tardías: fiebre reumática y glomerulonefritis postestreptocócica']],
      ['mleprae', ['Lepra (enfermedad de Hansen): formas tuberculoide y lepromatosa', 'Manchas con pérdida de sensibilidad y nódulos', 'Engrosamiento de nervios y compromiso de la mucosa nasal']],
      ['paeruginosa', ['Infección de quemaduras y heridas, con pus verdoso', 'Ectima gangrenoso (úlcera necrótica en inmunodeprimidos)', 'Foliculitis por agua de piscinas', 'Otitis externa']],
      ['cperfringens', ['Gangrena gaseosa (mionecrosis)', 'Celulitis anaerobia', 'Heridas con tierra, traumatismos y cirugías']]
    ],
    m: [
      {n: 'Pus de absceso (aspirado)', c: ['Desinfectar la piel con alcohol o clorhexidina', 'Aspirar el pus con jeringa y aguja estéril; es mejor que el hisopo'], t: 'En la misma jeringa, sin aguja y tapada, o en tubo o frasco estéril', x: '2 horas', k: 'Temperatura ambiente', o: 'Si se sospechan anaerobios, enviar sin aire en la jeringa o en medio de transporte anaerobio.'},
      {n: 'Herida abierta o úlcera (hisopo)', c: ['Limpiar la superficie con suero fisiológico estéril; no usar antisépticos', 'Rotar el hisopo en el fondo o en el borde activo de la lesión', 'No tocar la piel sana'], t: 'Hisopo en medio de transporte (Amies o Stuart), rotulado con el sitio de la herida', x: '2 horas', k: 'Temperatura ambiente', o: 'Tomarla antes del antibiótico. Un hisopo del exudado superficial arrastra flora de la piel y confunde el resultado.'},
      {n: 'Tejido o herida con sospecha de gangrena', c: ['El cirujano obtiene un trozo de tejido o un aspirado profundo', 'No usar un hisopo superficial'], t: 'Frasco estéril o sistema de transporte para anaerobios, bien cerrado', x: '2 horas', k: 'Temperatura ambiente, sin refrigerar', o: 'El oxígeno mata a <i>Clostridium</i>. Avisar al laboratorio porque es una urgencia; el Gram directo da una pista rápida.'},
      {n: 'Mucosas (nasal, oral, conjuntival)', c: ['Humedecer el hisopo con suero fisiológico estéril', 'Rotarlo sobre la mucosa o la lesión'], t: 'Hisopo en medio de transporte', x: '2 horas', k: 'Temperatura ambiente', o: 'Rotular siempre el sitio exacto de donde se tomó.'},
      {n: 'Lepra: frotis de linfa y biopsia', c: ['Pellizcar la lesión o el lóbulo de la oreja y hacer un corte superficial', 'Raspar la linfa con el bisturí y extenderla en un portaobjetos', 'La biopsia del borde de la lesión la toma el especialista'], t: 'Láminas secas y rotuladas; la biopsia en formol', x: 'Sin urgencia', k: 'Temperatura ambiente', o: 'No se cultiva. Se tiñe con Ziehl-Neelsen y se calcula el índice bacteriológico.'}
    ]},
  snc: {n: 'Sistema nervioso central', u: 4,
    d: 'Las meninges y el encéfalo son sitios estériles: cualquier bacteria en el líquido cefalorraquídeo (LCR) es significativa. Suelen llegar desde la sangre, el oído, los senos o los pulmones.',
    nota: 'En tu lista, estas dos bacterias causan meningitis. Otras que no figuran en la unidad, como <i>Neisseria meningitidis</i>, también la causan.',
    b: [
      ['spneumoniae', ['Meningitis bacteriana aguda, la más frecuente en adultos', 'Fiebre, cefalea intensa, rigidez de nuca y alteración de la conciencia']],
      ['hinf', ['Meningitis, sobre todo en niños pequeños sin vacunar (tipo b)', 'Ha disminuido mucho con la vacuna Hib']]
    ],
    m: [
      {n: 'Líquido cefalorraquídeo (LCR)', c: ['Lo obtiene el médico por punción lumbar con técnica estéril', 'Se recogen 3 tubos numerados; el tubo 2 va a microbiología (si solo hay uno, va primero a microbiología)', 'Se necesita al menos 1 mL para cultivo de bacterias'], t: 'Tubo estéril sin anticoagulante, llevado en mano al laboratorio', x: '15 minutos', k: 'Temperatura ambiente. No refrigerar', o: 'La meningitis es una urgencia: no se espera el resultado para tratar. Pedir hemocultivo en paralelo.'}
    ]},
  resp: {n: 'Tracto respiratorio', u: 4,
    d: 'La vía respiratoria alta tiene mucha flora normal y el patógeno se busca entre ella. Las vías bajas (bronquios y alvéolos) normalmente casi no tienen bacterias.',
    b: [
      ['spneumoniae', ['Neumonía lobar adquirida en la comunidad', 'Sinusitis y otitis media aguda', 'Puede pasar a la sangre y a las meninges']],
      ['mtb', ['Tuberculosis pulmonar: tos de más de 2 semanas, sudor nocturno, pérdida de peso y hemoptisis', 'Tuberculosis miliar o extrapulmonar si se disemina']],
      ['cdiph', ['Difteria: faringitis con pseudomembrana gris adherente', 'Complicaciones por la toxina: miocarditis y neuropatía']],
      ['bpert', ['Tos ferina: fase catarral, fase paroxística (tos en accesos) y convalecencia', 'Grave en lactantes, que pueden hacer apneas']],
      ['kpneu', ['Neumonía necrosante con cavitación', 'Esputo espeso y sanguinolento, "en jalea de grosella"', 'Frecuente en alcohólicos, diabéticos y pacientes hospitalizados']],
      ['hinf', ['Neumonía, bronquitis y exacerbación de EPOC', 'Sinusitis y otitis media', 'Epiglotitis en niños sin vacunar']],
      ['mcat', ['Otitis media y sinusitis en niños', 'Bronquitis y exacerbación de EPOC en adultos mayores']]
    ],
    m: [
      {n: 'Esputo expectorado', c: ['Primera muestra de la mañana, antes de comer', 'Enjuagar la boca solo con agua', 'Toser profundo y escupir lo que viene del pecho, no la saliva', 'Recoger unos 3 a 5 mL'], t: 'Frasco estéril de boca ancha con tapa de rosca, cerrado y dentro de una bolsa', x: '2 horas', k: 'Temperatura ambiente. Si hay demora, refrigerar (2-8 °C)', o: 'Una muestra transparente y acuosa es saliva y se rechaza. Para tuberculosis se piden 2 o 3 muestras (baciloscopía seriada).'},
      {n: 'Aspirado endotraqueal o lavado bronquioalveolar (por sonda)', c: ['En el paciente intubado, el personal aspira con una sonda estéril', 'El lavado bronquioalveolar se obtiene por broncoscopia'], t: 'Trampa de esputo o frasco estéril hermético', x: '2 horas', k: 'Temperatura ambiente', o: 'Indicar si es aspirado o lavado: se interpretan distinto.'},
      {n: 'Hisopado faríngeo', c: ['Sentar al paciente y bajar la lengua con un baja-lenguas', 'Frotar ambas amígdalas y la faringe posterior', 'No tocar la lengua ni las mejillas; si hay pseudomembrana, tomar bajo su borde'], t: 'Hisopo en medio de transporte (Amies o Stuart)', x: '2 horas', k: 'Temperatura ambiente', o: 'Si se sospecha difteria, avisar al laboratorio porque usan medios especiales.'},
      {n: 'Hisopado nasofaríngeo (tos ferina)', c: ['Usar un hisopo flexible de dacrón o rayón, nunca de algodón ni de alginato de calcio', 'Introducirlo por la nariz hasta la pared posterior de la nasofaringe y rotar'], t: 'Medio Regan-Lowe, o tubo seco si se hace PCR', x: '24 horas (en Regan-Lowe)', k: 'Temperatura ambiente', o: 'Rinde más en las primeras semanas de tos.'}
    ]},
  sangre: {n: 'Sangre (bacteriemias)', u: 4,
    d: 'La sangre es estéril. Hay bacteriemia cuando las bacterias pasan desde un foco (pulmón, orina, piel) a la sangre, y puede llevar a sepsis. Aun así, los contaminantes de la piel son frecuentes en los hemocultivos.',
    nota: '<i>S. aureus</i>, <i>E. coli</i> y <i>Pseudomonas</i> (unidades 2 y 3) también causan bacteriemia.',
    b: [
      ['spneumoniae', ['Bacteriemia secundaria a neumonía, otitis o meningitis', 'Sepsis en ancianos y en personas sin bazo']],
      ['hinf', ['Bacteriemia y sepsis, con foco en pulmón, epiglotis o meninges']],
      ['kpneu', ['Bacteriemia secundaria a neumonía o a infección urinaria u hospitalaria', 'Cepas con BLEE o carbapenemasas: tratamiento difícil']]
    ],
    m: [
      {n: 'Hemocultivo', c: ['Lavarse las manos y usar guantes', 'Limpiar la piel con alcohol y luego con clorhexidina o yodo povidona; dejar secar', 'Desinfectar con alcohol el tapón de cada frasco', 'Extraer 20 mL en adultos: 10 mL en el frasco aerobio y 10 mL en el anaerobio', 'Tomar 2 o 3 sets de punciones distintas'], t: 'Frascos aerobio y anaerobio, sin ventilar ni sobrellenar. Anotar el volumen y el sitio', x: '2 horas', k: 'Temperatura ambiente. No refrigerar', o: 'Tomar antes del antibiótico, de preferencia al subir la fiebre. En niños el volumen depende del peso.'},
      {n: 'Sangre por catéter central', c: ['Tomar un set del catéter y otro de una punción periférica al mismo tiempo', 'Rotular de dónde viene cada uno'], t: 'Igual que el hemocultivo', x: '2 horas', k: 'Temperatura ambiente. No refrigerar', o: 'Comparar el tiempo en que se positivizan ayuda a saber si el catéter es el foco.'}
    ]},
  estomago: {n: 'Estómago', u: 3,
    d: 'El ácido del estómago mata a casi todas las bacterias, pero una especie está adaptada a vivir en la mucosa gástrica. Más de la mitad de la población mundial la porta, aunque no todos enferman.',
    b: [['hpylori', ['Gastritis crónica, casi siempre presente', 'Úlcera gástrica y duodenal', 'Mayor riesgo de adenocarcinoma gástrico y de linfoma MALT']]],
    m: [
      {n: 'Biopsia gástrica (endoscopia)', c: ['El paciente va en ayunas; sin antibióticos 4 semanas ni inhibidores de la bomba de protones 2 semanas antes', 'El gastroenterólogo toma biopsias del antro y del cuerpo gástrico'], t: 'Suero fisiológico estéril o medio de transporte para <i>H. pylori</i>; otra biopsia en formol para histología o directo al test de ureasa', x: 'Pocas horas (confirmar con el laboratorio)', k: 'Según el medio de transporte', o: 'El cultivo es delicado. El tiempo exacto depende del protocolo de cada laboratorio.'},
      {n: 'Antígeno en heces', c: ['Heces recientes, con las mismas suspensiones de medicamentos que la biopsia'], t: 'Frasco limpio de boca ancha', x: 'El mismo día', k: 'Si hay demora, refrigerar (2-8 °C)', o: 'La prueba del aliento con urea marcada es otra opción sin endoscopia.'}
    ]},
  intestino: {n: 'Intestino', u: 3,
    d: 'El intestino grueso alberga billones de bacterias normales. Los patógenos entéricos llegan por agua y alimentos contaminados (vía fecal-oral) y causan diarrea, con moco, sangre o fiebre según la especie.',
    b: [
      ['ecoli', ['Diarrea del viajero (ETEC)', 'Colitis hemorrágica y síndrome urémico hemolítico (EHEC O157:H7)', 'Diarrea infantil (EPEC) y disentería (EIEC)']],
      ['salm', ['Fiebre tifoidea y paratifoidea', 'Gastroenteritis por huevos, aves y alimentos mal cocidos', 'Bacteriemia en inmunodeprimidos']],
      ['shig', ['Shigelosis o disentería bacilar: diarrea con moco y sangre, cólicos y pujo', 'Contagio fecal-oral con dosis infectiva muy baja']],
      ['yers', ['Enterocolitis, sobre todo en niños', 'Adenitis mesentérica que simula apendicitis', 'Se adquiere con carne de cerdo cruda o leche contaminada']],
      ['enter', ['Forma parte de la flora intestinal normal', 'Desde el intestino pasa a vías urinarias, heridas y sangre en pacientes hospitalizados']]
    ],
    m: [
      {n: 'Heces (coprocultivo)', c: ['Defecar en un recipiente limpio y seco, sin mezclar con orina, agua ni jabón', 'Con la paleta, tomar una cucharadita, de preferencia las partes con moco, sangre o líquidas', 'Idealmente antes del antibiótico'], t: 'Frasco limpio de boca ancha con tapa, o medio Cary-Blair', x: '1 a 2 horas', k: 'Temperatura ambiente. Si hay demora, refrigerar o usar Cary-Blair', o: '<i>Shigella</i> es muy frágil: llevar la muestra lo antes posible.'},
      {n: 'Hisopado rectal', c: ['Introducir el hisopo 2 o 3 cm en el recto y rotar', 'Debe salir manchado de materia fecal'], t: 'Hisopo en Cary-Blair', x: '24 horas', k: 'Temperatura ambiente', o: 'Útil en niños o en pacientes que no pueden dar heces.'},
      {n: 'Hemocultivo (fiebre tifoidea)', c: ['Se toma durante la primera semana de fiebre, antes del antibiótico'], t: 'Frascos de hemocultivo (ver Sangre)', x: '2 horas', k: 'Temperatura ambiente. No refrigerar', o: 'El coprocultivo rinde más desde la segunda o tercera semana.'}
    ]},
  urinario: {n: 'Vías urinarias', u: 3,
    d: 'La orina normal es estéril. Las bacterias del intestino llegan por la uretra, suben a la vejiga y pueden alcanzar los riñones. Las sondas vesicales aumentan mucho el riesgo.',
    b: [
      ['ecoli', ['Cistitis: ardor al orinar, urgencia y polaquiuria', 'Pielonefritis aguda: fiebre y dolor lumbar', 'Es la causa más frecuente de infección urinaria']],
      ['kpneu', ['Infección urinaria hospitalaria y asociada a sonda', 'Pielonefritis, sobre todo en diabéticos', 'Cepas BLEE frecuentes']],
      ['paeruginosa', ['Infección urinaria asociada a sonda vesical o instrumentación', 'Hospitalaria y con mucha resistencia a antibióticos']],
      ['enter', ['Infección urinaria asociada a sonda y en adultos mayores', 'Puede pasar a la sangre y causar endocarditis']]
    ],
    m: [
      {n: 'Orina de chorro medio', c: ['Primera orina de la mañana, o 2 a 3 horas después de la última micción', 'Lavar manos y genitales con agua y jabón; en mujeres, separar los labios', 'Eliminar el primer chorro y recoger el chorro medio en el frasco', 'Cerrar sin tocar el interior'], t: 'Frasco estéril de boca ancha, rotulado (unos 10 mL)', x: '2 horas', k: 'Temperatura ambiente. Si hay demora, refrigerar (2-8 °C) hasta 24 horas', o: 'Tomarla antes del antibiótico.'},
      {n: 'Paciente con sonda vesical permanente', c: ['No tomar la muestra de la bolsa colectora', 'Pinzar la sonda unos minutos hasta que se acumule orina', 'Desinfectar con alcohol el puerto de la sonda y puncionar con jeringa y aguja estéril', 'Si la sonda lleva más de 2 semanas, cambiarla y tomar de la nueva'], t: 'Frasco estéril. No enviar la punta de la sonda', x: '2 horas', k: 'Temperatura ambiente. Si hay demora, refrigerar hasta 24 horas', o: 'La orina de la bolsa está colonizada y la punta de la sonda da falsos positivos.'},
      {n: 'Sonda recta (cateterismo único)', c: ['El personal de salud pasa una sonda estéril y recoge la orina directamente'], t: 'Frasco estéril', x: '2 horas', k: 'Temperatura ambiente. Si hay demora, refrigerar hasta 24 horas', o: 'Se usa cuando no es posible obtener un chorro medio confiable.'}
    ]}
};

/* ---------- Cuerpo SVG ---------- */
const MITAD = [[230,14,246,36,246,62],[246,88,232,108,216,116],[215,121,214,127,214,132],[214,138,232,142,252,148],[270,153,286,160,292,178],[300,205,302,240,306,270],[310,305,316,340,322,380],[326,410,332,440,338,466],[344,480,350,500,347,518],[345,530,334,532,330,522],[326,512,322,500,322,488],[321,470,318,440,312,410],[306,380,300,340,296,310],[292,280,284,248,276,220],[274,250,270,285,266,318],[264,340,272,360,278,384],[284,408,284,432,280,456],[276,520,270,570,266,620],[262,660,262,700,262,740],[262,770,262,790,262,800],[270,812,284,820,284,832],[270,838,250,838,232,834],[230,820,232,806,232,790],[232,740,230,700,228,660],[226,630,226,600,224,570],[222,520,212,470,202,452],[201,450,200,449,200,448]];
function contorno() {
  const pts = [[200, 14], ...MITAD.map(s => [s[4], s[5]])];
  let d = 'M200 14';
  MITAD.forEach(s => d += `C${s.join(' ')} `);
  for (let i = MITAD.length - 1; i >= 0; i--) {
    const s = MITAD[i], p = pts[i];
    d += `C${400 - s[2]} ${s[3]} ${400 - s[0]} ${s[1]} ${400 - p[0]} ${p[1]} `;
  }
  return d + 'Z';
}
const CONT = contorno();
const detalle = '<g class="det-anat">' +
  '<path d="M200 150Q226 140 262 152M200 150Q174 140 138 152"/><path d="M200 152V236"/>' +
  [0, 1, 2, 3, 4, 5].map(i => { const y = 168 + i * 14; return `<path d="M200 ${y}Q236 ${y - 8} 260 ${y + 12}M200 ${y}Q164 ${y - 8} 140 ${y + 12}"/>`; }).join('') +
  '<path d="M146 408Q200 450 254 408"/><path d="M190 120H210M190 128H210"/></g>';
const siluetaSVG = `<path class="o" d="${CONT}"/><path class="f" d="${CONT}"/>${detalle}`;
const T = '<g transform="translate(100 0)">';
const ZONAS = {
  piel: [T + siluetaSVG + '</g>', '<path class="lead" d="M140 548H226"/><text class="lab" x="8" y="540">Piel, mucosas y</text><text class="lab" x="8" y="562">tejidos blandos</text>'],
  sangre: [T + '<path class="lin fino" d="M206 160V120M236 160Q282 170 292 240L304 380L330 468M164 160Q118 170 108 240L96 380L70 468M204 432Q232 470 240 520L244 640L246 790M196 432Q168 470 160 520L156 640L154 790M216 214Q216 190 206 160M208 258Q206 340 200 432" /><path class="lin hit" d="M206 160V120M236 160Q282 170 292 240L304 380L330 468M164 160Q118 170 108 240L96 380L70 468M204 432Q232 470 240 520L244 640L246 790M196 432Q168 470 160 520L156 640L154 790M216 214Q216 190 206 160M208 258Q206 340 200 432"/><path class="org" d="M214 258C190 240 196 214 208 214C214 214 218 218 220 222C224 216 232 212 238 214C250 218 246 240 214 258Z"/></g>', '<path class="lead" d="M424 232H352"/><text class="lab" x="592" y="238" text-anchor="end">Sangre (bacteriemias)</text>'],
  resp: [T + '<path class="org" d="M194 158C170 154 152 176 148 212C145 242 150 264 162 268C178 270 192 262 194 246Z"/><path class="org" d="M206 158C230 154 248 176 252 212C255 242 250 264 238 268C222 270 208 262 206 246Z"/><path class="lin fino" d="M150 210Q172 214 194 204M250 210Q228 214 206 204M246 238Q226 238 206 232"/><path class="lin" d="M200 108V176M200 176Q186 186 172 200M200 176Q214 186 228 200"/></g>', '<path class="lead" d="M160 196H246"/><text class="lab" x="8" y="202">Tracto respiratorio</text>'],
  snc: [T + '<path class="org" d="M200 26C176 24 168 44 172 60C174 76 188 82 200 80C212 82 226 76 228 60C232 44 224 24 200 26Z"/><path class="lin fino" d="M200 28V80M178 40Q188 36 194 44M178 56Q190 52 196 60M222 40Q212 36 206 44M222 56Q210 52 204 60M184 70Q192 66 198 72M216 70Q208 66 202 72"/></g>', '<path class="lead" d="M196 62H270"/><text class="lab" x="8" y="68">Sistema nervioso central</text>'],
  estomago: [T + '<path class="org" d="M202 266C232 258 252 276 248 296C244 316 214 318 206 304C212 296 210 282 202 266Z"/></g>', '<path class="lead" d="M424 292H354"/><text class="lab" x="592" y="298" text-anchor="end">Estómago</text>'],
  intestino: [T + '<rect class="hit" x="156" y="340" width="88" height="62"/><path class="lin" d="M158 398V352Q200 338 242 352V398" stroke-width="7"/><path class="lin fino" d="M170 366q15-12 30 0t30 0M170 380q15-12 30 0t30 0M170 394q15-12 30 0t30 0"/></g>', '<path class="lead" d="M424 372H344"/><text class="lab" x="592" y="378" text-anchor="end">Intestino</text>'],
  urinario: [T + '<path class="org" d="M158 318C150 322 148 344 156 350C164 352 168 342 166 334C164 328 168 320 158 318Z"/><path class="org" d="M242 318C250 322 252 344 244 350C236 352 232 342 234 334C236 328 232 320 242 318Z"/><path class="lin fino" d="M164 350Q170 392 192 408M236 350Q230 392 208 408"/><path class="org" d="M200 402C186 404 184 424 200 430C216 424 214 404 200 402Z"/></g>', '<path class="lead" d="M424 428H318"/><text class="lab" x="592" y="434" text-anchor="end">Vías urinarias</text>']
};
$('#cuerpo').innerHTML = Object.entries(ZONAS).map(([id, [forma, rot]]) =>
  `<g class="zona" data-r="${id}" style="--c:var(--u${REG[id].u})" tabindex="0" role="button" aria-label="${REG[id].n}">${forma}${rot}</g>`).join('');

/* ---------- Zonas (lista) y panel ---------- */
const est = {r: null, tab: 'b', filtro: 'todas', b: null};
Object.entries(REG).forEach(([id, r]) => {
  const b = document.createElement('button');
  b.dataset.r = id;
  b.style.setProperty('--c', `var(--u${r.u})`);
  b.textContent = r.n;
  $('#zonas').append(b);
});

function pintar() {
  const p = $('#panel'), r = REG[est.r];
  if (!r) {
    p.innerHTML = '<div class="vacio"><h3>Elige una zona del cuerpo</h3><p>Los colores indican la unidad: <b style="color:var(--u2)">naranja</b> unidad 2, <b style="color:var(--u3)">verde</b> unidad 3 y <b style="color:var(--u4)">azul</b> unidad 4.</p><p>Dentro de cada zona podrás filtrar las bacterias por Gram y ver cómo se toma la muestra.</p></div>';
    return;
  }
  let h = `<div style="--c:var(--u${r.u})"><div class="rh"><span>Unidad ${r.u}</span><h3>${r.n}</h3></div><p>${r.d}</p>`;
  if (r.nota) h += `<p class="aviso">${r.nota}</p>`;
  h += `<div class="tabs"><button data-tab="b" aria-pressed="${est.tab === 'b'}">Bacterias</button><button data-tab="m" aria-pressed="${est.tab === 'm'}">Muestras para microbiología</button></div>`;
  h += est.tab === 'b' ? vistaBact(r) : vistaMuestras(r);
  p.innerHTML = h + '</div>';
}
function vistaBact(r) {
  const tipos = [...new Set(r.b.map(([id]) => BAC[id].g))];
  let h = '';
  if (tipos.length > 1) {
    h += '<div class="pestanas">' + ['todas', ...tipos].map(t => `<button data-f="${t}" aria-pressed="${est.filtro === t}">${t === 'todas' ? 'Todas' : GRAM[t]}</button>`).join('') + '</div>';
  }
  const lista = r.b.filter(([id]) => est.filtro === 'todas' || BAC[id].g === est.filtro);
  if (!lista.some(([id]) => id === est.b)) est.b = lista.length ? lista[0][0] : null;
  h += '<div class="tarjetas">' + lista.map(([id]) => {
    const b = BAC[id];
    return `<button data-b="${id}" style="--g:${COL[b.g]}" aria-pressed="${est.b === id}">${icono(b.m, COL[b.g])}<i>${b.n}</i></button>`;
  }).join('') + '</div>';
  const sel = r.b.find(([id]) => id === est.b);
  if (sel) {
    const b = BAC[sel[0]];
    h += `<div class="det" style="--g:${COL[b.g]}"><h4>${b.n}</h4><span class="etiqueta">${GRAM[b.g]}</span> ${b.f}
      <h5>Qué provoca en esta zona</h5><ul>${sel[1].map(x => `<li>${x}</li>`).join('')}</ul>
      <h5>Cómo daña</h5><p>${b.d}</p>
      <h5>En el laboratorio</h5><p>${b.l}</p></div>`;
  }
  return h;
}
function vistaMuestras(r) {
  return '<p>Rotula siempre: nombre, fecha, hora, sitio de la muestra, diagnóstico presuntivo y antibióticos recibidos.</p>' + r.m.map(m => `<div class="muestra"><h4>${m.n}</h4>
    <b>Cómo se toma</b><ol>${m.c.map(x => `<li>${x}</li>`).join('')}</ol>
    <p><b>Cómo traerla:</b> ${m.t}</p>
    <div class="tiempo"><span>Tiempo máximo</span><b>${m.x}</b><span>${m.k}</span></div>
    <div class="ojo">${m.o}</div></div>`).join('');
}
function elegir(id) {
  if (est.r !== id) { est.r = id; est.tab = 'b'; est.filtro = 'todas'; est.b = null; }
  $$('.zona').forEach(z => z.classList.toggle('activo', z.dataset.r === id));
  $$('#zonas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === id));
  pintar();
  if (innerWidth < 860) $('#panel').scrollIntoView({behavior: 'smooth', block: 'start'});
}
$$('.zona').forEach(z => {
  z.onclick = () => elegir(z.dataset.r);
  z.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(z.dataset.r); } };
});
$('#zonas').onclick = e => { const b = e.target.closest('button'); if (b) elegir(b.dataset.r); };
$('#panel').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.tab) est.tab = b.dataset.tab;
  if (b.dataset.f) est.filtro = b.dataset.f;
  if (b.dataset.b) est.b = b.dataset.b;
  pintar();
};
pintar();
