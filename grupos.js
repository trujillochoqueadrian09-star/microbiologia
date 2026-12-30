/* =========== Grupos de bacterias =========== */
const NB = {
  'Staphylococcus aureus': '+', 'Staphylococcus coagulasa negativo': '+', 'Streptococcus pyogenes': '+', 'Streptococcus agalactiae': '+',
  'Streptococcus pneumoniae': '+', 'Estreptococos viridans': '+', 'Enterococcus faecalis': '+', 'Clostridium perfringens': '+', 'Corynebacterium diphtheriae': '+',
  'Mycobacterium tuberculosis': 'BAAR', 'Mycobacterium leprae': 'BAAR',
  'Escherichia coli': '-', 'Klebsiella pneumoniae': '-', 'Salmonella': '-', 'Shigella': '-', 'Yersinia enterocolitica': '-', 'Proteus': '-', 'Enterobacter': '-',
  'Serratia': '-', 'Citrobacter': '-', 'Edwardsiella': '-', 'Pseudomonas aeruginosa': '-', 'Haemophilus influenzae': '-', 'Bordetella pertussis': '-',
  'Moraxella catarrhalis': '-', 'Helicobacter pylori': '-'
};
const ENT = ['Escherichia coli', 'Klebsiella pneumoniae', 'Salmonella', 'Shigella', 'Yersinia enterocolitica', 'Proteus', 'Enterobacter', 'Serratia', 'Citrobacter', 'Edwardsiella'];
const ENT_SIN_Y = ENT.filter(x => x !== 'Yersinia enterocolitica');
const ESTR = ['Streptococcus pyogenes', 'Streptococcus agalactiae', 'Streptococcus pneumoniae', 'Estreptococos viridans'];
const CR = [
  {n: 'Gram y forma', f: 'Es el primer paso del criterio de Cowan y Steel: la tinción refleja la estructura de la envoltura celular y por eso se relaciona con la taxonomía. Según el resultado se decide qué pruebas siguen.', g: [
    ['Cocos Gram positivos', 'Pared gruesa de peptidoglicano con ácidos teicoicos y sin membrana externa: retiene el complejo cristal violeta-yodo aun después del alcohol-acetona. Su forma esférica depende del plano en que se dividen.', 'Azul-violeta al Gram. La catalasa los separa: <i>Staphylococcus</i> (+) y <i>Streptococcus</i>/<i>Enterococcus</i> (−).', ['Staphylococcus aureus', 'Staphylococcus coagulasa negativo', 'Streptococcus pyogenes', 'Streptococcus agalactiae', 'Streptococcus pneumoniae|diplococos', 'Estreptococos viridans', 'Enterococcus faecalis']],
    ['Bacilos Gram positivos', 'Tienen la misma pared gruesa, pero con forma de bastón. Las esporas y la ácido-resistencia solo se evalúan en este grupo.', 'Gram positivo; esporas (<i>Clostridium</i>) o "letras chinas" (<i>Corynebacterium</i>).', ['Clostridium perfringens|esporulado', 'Corynebacterium diphtheriae|letras chinas']],
    ['Bacilos ácido-alcohol resistentes (BAAR)', 'Su pared tiene ácidos micólicos que rechazan los colorantes comunes y, una vez teñida, resiste la decoloración con alcohol-ácido. Por eso el Gram los tiñe mal.', 'Ziehl-Neelsen: bacilos rosa intenso sobre fondo azul.', ['Mycobacterium tuberculosis', 'Mycobacterium leprae']],
    ['Bacilos Gram negativos', 'Pared con poco peptidoglicano y una membrana externa con LPS: el alcohol-acetona la disuelve y el cristal violeta sale; luego captan la safranina. Tienen forma de bastón.', 'Rojo-rosa al Gram. La oxidasa y la prueba O/F separan a las enterobacterias de los no fermentadores.', [...ENT_SIN_Y, 'Pseudomonas aeruginosa']],
    ['Cocobacilos Gram negativos', 'Misma envoltura Gram negativa, con forma intermedia entre coco y bacilo. Suelen ser exigentes.', 'Gram negativo. Crecen en chocolate (<i>Haemophilus</i>), Bordet-Gengou (<i>Bordetella</i>) o CIN (<i>Yersinia</i>).', ['Haemophilus influenzae', 'Bordetella pertussis', 'Yersinia enterocolitica']],
    ['Cocos Gram negativos', 'Envoltura Gram negativa y forma de coco, casi siempre en parejas (diplococos).', 'Gram negativo; oxidasa positiva.', ['Moraxella catarrhalis']],
    ['Bacilos curvos Gram negativos', 'Envoltura Gram negativa y forma curva o espiral.', 'Gram negativo curvo; ureasa muy positiva.', ['Helicobacter pylori']]
  ]},
  {n: 'Oxígeno', f: 'Las bacterias se agrupan según el efecto del oxígeno sobre su crecimiento y su metabolismo. Esta propiedad importa para la patogenia y para elegir cómo incubar el cultivo. Se observa en caldo con tioglicolato, que forma un gradiente de oxígeno.', g: [
    ['Aerobios estrictos', 'Obtienen energía solo por respiración, con O₂ como aceptor final de electrones, y no pueden fermentar. Sin O₂ no crecen.', 'Tioglicolato: crecen solo arriba, donde hay oxígeno.', ['Pseudomonas aeruginosa', 'Mycobacterium tuberculosis', 'Mycobacterium leprae', 'Bordetella pertussis', 'Moraxella catarrhalis']],
    ['Anaerobios estrictos', 'El O₂ les resulta tóxico: carecen de enzimas que neutralicen sus derivados (superóxido dismutasa y catalasa) y obtienen energía por fermentación.', 'Crecen solo en el fondo del tioglicolato o en jarra anaerobia. Catalasa negativa.', ['Clostridium perfringens']],
    ['Anaerobios facultativos', 'Tienen respiración aerobia y vía fermentativa: usan O₂ si hay y fermentan si no hay. Por eso crecen en toda la columna del tubo.', 'Turbidez en todo el tioglicolato; crecen en aerobiosis y en anaerobiosis.', [...ENT, 'Staphylococcus aureus', 'Staphylococcus coagulasa negativo', ...ESTR, 'Enterococcus faecalis', 'Haemophilus influenzae', 'Corynebacterium diphtheriae']],
    ['Microaerófilos', 'Necesitan O₂ a baja concentración (alrededor del 5 %) y se dañan con la concentración del aire.', 'Crecen en una banda cerca de la superficie; cultivo en atmósfera microaerófila.', ['Helicobacter pylori']]
  ]},
  {n: 'Metabolismo de la glucosa (O/F)', f: 'Se basa en cómo degradan la glucosa. En el medio de Hugh-Leifson se inoculan dos tubos y uno se sella con aceite. La fermentación es un proceso anaerobio que exige fosforilar la glucosa antes de degradarla y produce más ácido; la oxidación es estrictamente aerobia y produce menos.', g: [
    ['Fermentadores', 'Degradan la glucosa por glucólisis sin depender del oxígeno y con un aceptor orgánico de electrones. Producen suficiente ácido para acidificar ambos tubos.', 'O/F: ambos tubos amarillos. TSI o Kligler: fondo amarillo.', [...ENT, 'Staphylococcus aureus', 'Staphylococcus coagulasa negativo', ...ESTR, 'Enterococcus faecalis', 'Haemophilus influenzae', 'Clostridium perfringens', 'Corynebacterium diphtheriae']],
    ['Oxidativos (no fermentadores)', 'Oxidan la glucosa por respiración aerobia, sin fermentarla. La acidez es débil y solo aparece donde hay oxígeno.', 'O/F: solo el tubo abierto vira a amarillo. TSI: pico y fondo alcalinos (K/K).', ['Pseudomonas aeruginosa']],
    ['No sacarolíticos', 'No usan los carbohidratos como fuente de energía. Toman la energía de aminoácidos y peptonas, que liberan amoníaco y alcalinizan el medio.', 'O/F: ambos tubos permanecen verdes o azules.', ['Moraxella catarrhalis', 'Bordetella pertussis', 'Helicobacter pylori']]
  ]},
  {n: 'Lactosa', f: 'Dentro de los fermentadores, la lactosa separa a las enterobacterias. Para fermentarla hacen falta dos proteínas: una permeasa que la introduce y una β-galactosidasa que la rompe. Se ve en MacConkey y en el pico del TSI, y la ONPG detecta solo la β-galactosidasa.', g: [
    ['Fermentadores rápidos de lactosa', 'Tienen permeasa y β-galactosidasa activas. Producen ácido pronto y el rojo neutro vira a rosa.', 'MacConkey: colonias rosadas. TSI: pico amarillo. ONPG positivo.', ['Escherichia coli', 'Klebsiella pneumoniae', 'Enterobacter']],
    ['Fermentadores tardíos', 'Tienen β-galactosidasa (ONPG positivo) pero la permeasa es lenta o escasa, y el ácido aparece tras 48 horas o más.', 'ONPG positivo con lactosa positiva solo en lecturas tardías.', ['Citrobacter']],
    ['No fermentadores de lactosa', 'No tienen una de las dos proteínas, o no fermentan ningún azúcar. <i>Yersinia</i> tiene β-galactosidasa pero no permeasa.', 'MacConkey: colonias incoloras. TSI: pico rojo.', ['Salmonella', 'Shigella', 'Yersinia enterocolitica|ONPG +', 'Proteus', 'Serratia', 'Edwardsiella', 'Pseudomonas aeruginosa|no fermenta azúcares']]
  ]},
  {n: 'Oxidasa', f: 'La prueba detecta el citocromo c oxidasa, que es el último complejo de la cadena respiratoria. Si lo tiene, oxida el reactivo (tetrametil-p-fenilendiamina) a indofenol púrpura. Se lee antes de 15 segundos.', g: [
    ['Oxidasa positiva', 'Su cadena respiratoria termina en citocromo c oxidasa, que cede electrones al reactivo.', 'Papel o disco que vira a púrpura en segundos.', ['Pseudomonas aeruginosa', 'Moraxella catarrhalis', 'Haemophilus influenzae', 'Bordetella pertussis', 'Helicobacter pylori']],
    ['Oxidasa negativa', 'Terminan su cadena respiratoria con otras oxidasas (como las de tipo bd o bo), que no reaccionan con el reactivo. Todas las enterobacterias son oxidasa negativas.', 'El papel no cambia de color.', [...ENT, 'Staphylococcus aureus|microdase', 'Staphylococcus coagulasa negativo|microdase']]
  ]},
  {n: 'Catalasa', f: 'La catalasa degrada el peróxido de hidrógeno en agua y oxígeno. Detectarla separa dos grandes grupos de cocos Gram positivos. Se ejecuta con una gota de H₂O₂ y se observa el burbujeo.', g: [
    ['Catalasa positiva', 'Tienen respiración con citocromos y hemoproteínas, y producen catalasa, que también es una hemoproteína: así se protegen del H₂O₂ que genera su propio metabolismo aerobio.', 'Burbujas inmediatas.', ['Staphylococcus aureus', 'Staphylococcus coagulasa negativo', ...ENT, 'Pseudomonas aeruginosa', 'Haemophilus influenzae', 'Moraxella catarrhalis', 'Bordetella pertussis', 'Helicobacter pylori', 'Corynebacterium diphtheriae', 'Mycobacterium tuberculosis']],
    ['Catalasa negativa', 'Obtienen energía solo por fermentación láctica, sin citocromos ni hemo, y no fabrican catalasa. Los enterococos pueden dar burbujeo débil por una pseudocatalasa, que no cuenta como positivo.', 'Sin burbujas. No usar colonias de agar sangre: dan falsos positivos.', [...ESTR, 'Enterococcus faecalis|pseudocatalasa', 'Clostridium perfringens']]
  ]},
  {n: 'RM y VP (enterobacterias)', f: 'Las enterobacterias fermentan la glucosa por dos vías principales. Se distinguen con dos pruebas del mismo caldo de Clark y Lubs: rojo de metilo (RM) para el ácido y Voges-Proskauer (VP) para la acetoína.', g: [
    ['Fermentación ácido-mixta (RM+, VP−)', 'Desdoblan el piruvato en formiato y acetil-CoA y producen muchos ácidos estables que bajan el pH por debajo de 4,4. Si tienen hidrogenasa fórmica, el formiato se convierte en CO₂ e H₂ (gas).', 'Rojo de metilo: rojo. VP: sin color rojo.', ['Escherichia coli', 'Shigella', 'Salmonella', 'Edwardsiella', 'Citrobacter', 'Proteus', 'Yersinia enterocolitica|VP variable']],
    ['Fermentación butanodiólica o acetoínica (VP+, RM−)', 'Condensan el piruvato en acetoína y 2,3-butanodiol, productos neutros. Producen poco ácido: no alcanza para virar el rojo de metilo.', 'Voges-Proskauer: rojo con α-naftol y KOH. Rojo de metilo: amarillo.', ['Klebsiella pneumoniae', 'Enterobacter', 'Serratia|RM variable']]
  ]},
  {n: 'Tribus de enterobacterias', f: 'La familia Enterobacteriaceae agrupa bacilos Gram negativos, fermentadores de glucosa con producción de ácido y gas, oxidasa negativos y que reducen nitratos a nitritos. Dentro de ella, las clasificaciones de Edwards y Ewing las separan en tribus según un conjunto de pruebas.', g: [
    ['Escherichieae', 'Fermentan glucosa, no producen H₂S ni usan el citrato. <i>Escherichia</i> fermenta lactosa; <i>Shigella</i> no.', 'Citrato −, H₂S −, RM +.', ['Escherichia coli', 'Shigella']],
    ['Edwardsielleae', 'No fermentan lactosa, producen H₂S e indol y descarboxilan lisina y ornitina.', 'H₂S +, indol +, lactosa −.', ['Edwardsiella']],
    ['Citrobactereae', 'Usan el citrato y producen H₂S; fermentan la lactosa en forma tardía.', 'Citrato +, H₂S +, lactosa tardía.', ['Citrobacter']],
    ['Salmonelleae', 'No fermentan lactosa, producen H₂S y descarboxilan lisina. Casi siempre son móviles.', 'Lactosa −, H₂S +, lisina +.', ['Salmonella']],
    ['Klebsielleae', 'Producen acetoína (VP +), usan el citrato y suelen fermentar lactosa. Muchos tienen cápsula o son móviles.', 'VP +, citrato +, RM −.', ['Klebsiella pneumoniae', 'Enterobacter', 'Serratia']],
    ['Proteeae', 'Tienen fenilalanina desaminasa y ureasa potente. No fermentan lactosa y se extienden en forma de oleada ("swarming").', 'Desaminasa +, urea +, lactosa −; en LIA el pico se vuelve rojizo.', ['Proteus']],
    ['Yersinieae', 'Tribu propia en esta clasificación. Crecen mejor a 25-30 °C y son móviles solo a esa temperatura.', 'Lactosa −, H₂S +; agar CIN.', ['Yersinia enterocolitica']]
  ]},
  {n: 'Cocos Gram positivos', f: 'La catalasa separa estafilococos de estreptococos. Dentro de cada género, la coagulasa (estafilococos) y el patrón de hemólisis con pruebas de sensibilidad (estreptococos) completan la clasificación. Los estreptococos se agrupan además por antígenos de la pared (grupos de Lancefield).', g: [
    ['Estafilococos coagulasa positivos', 'Producen coagulasa, que convierte el fibrinógeno del plasma en fibrina. Además fermentan manitol en agar manitol salado.', 'Catalasa +, coagulasa +, manitol salado amarillo.', ['Staphylococcus aureus']],
    ['Estafilococos coagulasa negativos', 'No producen coagulasa, ni fermentan el manitol en la mayoría de los casos.', 'Catalasa +, coagulasa −. Novobiocina resistente: <i>S. saprophyticus</i>.', ['Staphylococcus coagulasa negativo']],
    ['Estreptococos β-hemolíticos', 'Sus hemolisinas (estreptolisinas) rompen por completo los eritrocitos y dejan un halo transparente. Grupo A: sensible a bacitracina. Grupo B: CAMP positivo e hidroliza el hipurato.', 'Catalasa −, β-hemólisis. Bacitracina sensible: grupo A. CAMP +: grupo B.', ['Streptococcus pyogenes|grupo A', 'Streptococcus agalactiae|grupo B']],
    ['Estreptococos α-hemolíticos', 'Producen peróxido de hidrógeno que reduce la hemoglobina y deja un halo verdoso (lisis parcial).', 'Catalasa −, α-hemólisis. Optoquina sensible y soluble en bilis: <i>S. pneumoniae</i>. Resistentes: grupo viridans.', ['Streptococcus pneumoniae|optoquina S', 'Estreptococos viridans|optoquina R']],
    ['Enterococos y grupo D', 'Hidrolizan la esculina en presencia de bilis. Los enterococos además crecen en NaCl al 6,5 %.', 'Bilis-esculina +, NaCl 6,5 % +, catalasa −.', ['Enterococcus faecalis']]
  ]},
  {n: 'Estructuras especiales', f: 'Algunas bacterias se agrupan por una estructura que cambia cómo se ven, cómo crecen o cómo resisten.', g: [
    ['Con ácidos micólicos (BAAR)', 'Su pared lleva ácidos micólicos y ceras, que las hacen resistentes a decolorantes y a muchos desinfectantes. Crecen muy lento.', 'Ziehl-Neelsen o Kinyoun; cultivo en Löwenstein-Jensen.', ['Mycobacterium tuberculosis', 'Mycobacterium leprae']],
    ['Formadoras de esporas', 'Forman una endospora resistente al calor y a los desinfectantes, con una cubierta de proteínas y dipicolinato de calcio.', 'Espora visible como zona clara; cultivo en anaerobiosis.', ['Clostridium perfringens']],
    ['Encapsuladas', 'Tienen una cápsula de polisacárido que evita la fagocitosis y da colonias mucoides o brillantes.', 'Colonias mucoides en agar; cápsula como halo claro en tinciones especiales.', ['Streptococcus pneumoniae', 'Klebsiella pneumoniae', 'Haemophilus influenzae|tipo b']],
    ['Productoras de pigmento', 'Sintetizan pigmentos que se acumulan en la colonia o se difunden al medio.', 'Piocianina verde-azulada (<i>Pseudomonas</i>), pigmento dorado (<i>S. aureus</i>), prodigiosina roja (<i>Serratia marcescens</i>).', ['Pseudomonas aeruginosa', 'Staphylococcus aureus', 'Serratia|S. marcescens']]
  ]},
  {n: 'Exigencias nutricionales', f: 'La mayoría de las bacterias patógenas son quimioheterótrofas: usan un compuesto químico como fuente de carbono y de energía. Se diferencian por cuántos nutrientes pueden fabricar ellas mismas.', g: [
    ['No exigentes', 'Sintetizan todos sus componentes a partir de sales y una fuente de carbono, por eso crecen en medios simples como agar nutritivo o MacConkey.', 'Crecen en 18-24 horas en medios básicos.', [...ENT, 'Pseudomonas aeruginosa', 'Staphylococcus aureus', 'Staphylococcus coagulasa negativo', 'Enterococcus faecalis', 'Moraxella catarrhalis']],
    ['Exigentes (fastidiosas)', 'No pueden fabricar algunos factores y deben recibirlos hechos: hemina (factor X) y NAD (factor V) en <i>Haemophilus</i>; sangre o carbón en <i>Bordetella</i>; sangre y CO₂ en los estreptococos.', 'Necesitan agar sangre, chocolate, Bordet-Gengou o Loeffler.', ['Haemophilus influenzae', 'Bordetella pertussis', 'Corynebacterium diphtheriae|suero de Loeffler', ...ESTR, 'Helicobacter pylori']],
    ['Crecimiento muy lento o no cultivable', 'Se dividen tan despacio que los cultivos tardan semanas, o no se pueden cultivar en medios artificiales.', 'Löwenstein-Jensen de 3 a 8 semanas; <i>M. leprae</i> no se cultiva.', ['Mycobacterium tuberculosis', 'Mycobacterium leprae']]
  ]}
];
const nombre = b => b.split('|')[0];
const chip = b => { const [n, nota] = b.split('|'); return `<button class="chip" data-b="${n}" style="--g:${COL[NB[n]]}"><i>${n}</i>${nota ? `<small>${nota}</small>` : ''}</button>`; };
function pintarCrit(i) {
  const c = CR[i];
  [...$('#grupos-tabs').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#grupos-cont').innerHTML = `<p class="fund">${c.f}</p><div class="gcards">${c.g.map(([n, r, p, bs]) => `<article class="gcard"><h4>${n}</h4><p><b>Por qué pertenecen:</b> ${r}</p><p><b>Cómo se reconoce:</b> ${p}</p><div class="chips">${bs.map(chip).join('')}</div></article>`).join('')}</div>`;
}
CR.forEach((c, i) => { const b = document.createElement('button'); b.textContent = c.n; b.onclick = () => pintarCrit(i); $('#grupos-tabs').append(b); });
pintarCrit(0);

const IDX = {};
CR.forEach(c => c.g.forEach(([n, r, p, bs]) => bs.forEach(b => { (IDX[nombre(b)] = IDX[nombre(b)] || {})[c.n] = {g: n, r, nota: b.split('|')[1]}; })));
$('#grupos-sel').innerHTML = Object.keys(NB).sort().map(n => `<option>${n}</option>`).join('');
function ficha(n) {
  $('#grupos-sel').value = n;
  const f = IDX[n] || {};
  $('#grupos-ficha').innerHTML = `<h4 class="sub"><i>${n}</i> <span class="etiqueta" style="--g:${COL[NB[n]]}">${GRAM[NB[n]]}</span></h4><div class="tabla"><table><tr><th>Criterio</th><th>Grupo</th><th>Por qué</th></tr>${CR.map(c => { const x = f[c.n]; return `<tr><td>${c.n}</td>${x ? `<td><b>${x.g}</b>${x.nota ? `<br><small>${x.nota}</small>` : ''}</td><td>${x.r}</td>` : '<td colspan="2"><small>No se evalúa o no aplica a esta bacteria</small></td>'}</tr>`; }).join('')}</table></div>`;
}
$('#grupos-sel').onchange = e => ficha(e.target.value);
$('#grupos').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { ficha(b.dataset.b); $('#grupos-sel').scrollIntoView({behavior: 'smooth', block: 'center'}); } });
ficha('Escherichia coli');
$('#grupos-arbol').innerHTML = `<ul class="flujo"><li><b>Bacilo Gram negativo</b> → oxidasa
 <ul><li><b>Oxidasa −</b> → O/F: <b>fermentador</b> → <b>Enterobacteriaceae</b> → lactosa (MacConkey), TSI, citrato, urea, SIM, LIA, RM/VP
   <ul><li>Lactosa +: <i>Escherichia</i>, <i>Klebsiella</i>, <i>Enterobacter</i> (VP + separa <i>Klebsiella</i> y <i>Enterobacter</i> de <i>E. coli</i>)</li><li>Lactosa −: <i>Salmonella</i>, <i>Shigella</i>, <i>Proteus</i>, <i>Yersinia</i> (H₂S, urea y movilidad los separan)</li></ul></li></ul>
 <ul><li><b>Oxidasa +</b> → O/F
   <ul><li>Oxidativo → <i>Pseudomonas</i> (piocianina, crece a 42 °C)</li><li>No sacarolítico → <i>Moraxella</i> (cocos) y <i>Bordetella</i> (cocobacilo, Bordet-Gengou)</li><li>Exigente con factores X y V → <i>Haemophilus</i> (agar chocolate)</li><li>Curvo, ureasa + → <i>Helicobacter</i></li></ul></li></ul></li></ul>
<p class="nota">Los grupos de Gram positivos están en la pestaña "Cocos Gram positivos" y en el camino de decisión de la sección de pruebas bioquímicas.</p>`;
