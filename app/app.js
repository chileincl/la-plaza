const CUENTOS_CATALOGO = [
  {
    id: 'el_senor',
    codigo: 'PALABRAS.EXE',
    titulo: 'El Señor de Señores',
    color: 'Amarillo',
    colorHex: '#f5e13b',
    carpetaSalida: 'extraccion/salida/cuentos/el_senor/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  },
  {
    id: 'el_viento_y_el_sol',
    codigo: 'VIENTO.EXE',
    titulo: 'El Viento y el Sol',
    color: 'Verde',
    colorHex: '#4be08a',
    carpetaSalida: 'extraccion/salida/cuentos/el_viento_y_el_sol/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  },
  {
    id: 'los_flamencos',
    codigo: 'FLAME.EXE',
    titulo: 'Los Flamencos',
    color: 'Rosado',
    colorHex: '#f07ad8',
    carpetaSalida: 'extraccion/salida/cuentos/los_flamencos/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  },
  {
    id: 'los_monos',
    codigo: 'GORROS.EXE',
    titulo: 'Los Monos',
    color: 'Celeste',
    colorHex: '#48d9f0',
    carpetaSalida: 'extraccion/salida/cuentos/los_monos/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  },
  {
    id: 'medio_kilo_de_azucar',
    codigo: 'GMONO.EXE',
    titulo: 'Medio Kilo de Azúcar',
    color: 'Rojo',
    colorHex: '#d9534f',
    carpetaSalida: 'extraccion/salida/cuentos/medio_kilo_de_azucar/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  },
  {
    id: 'una_trenza_tan_larga',
    codigo: 'TRENZA.EXE',
    titulo: 'Una Trenza Tan Larga',
    color: 'Naranjo',
    colorHex: '#f29a38',
    carpetaSalida: 'extraccion/salida/cuentos/una_trenza_tan_larga/',
    motor: 'Macromedia Director 4.0 (PJ93)'
  }
];

const VALID_ROUTES = ['splash', 'plaza', 'museo', 'kiosco', 'pueblo', 'anatomia', 'dibujo', 'cuento', 'correo', 'cultural'];
const PUEBLO_TABS = ['diccionario', 'imagenes', 'audios', 'videos'];

const STORAGE_CORREO_SENT = 'laplaza_correo_sent_v1';
const STORAGE_GALERIA = 'laplaza_galeria_dibujos_v1';

const CORREO_INBOX_INICIAL = [
  {
    id: 'msg_enlaces',
    de: 'Red Enlaces (1997)',
    para: 'Estudiantes y Profesores',
    fecha: 'Marzo 1997',
    asunto: '¡Bienvenido a La Plaza!',
    estampilla: '🏛️',
    cuerpo:
      '¡Hola! Te damos la bienvenida a La Plaza 2.2, software educativo creado por el Instituto de Informática Educativa de la Universidad de La Frontera (Temuco) junto al Ministerio de Educación de Chile para el Proyecto Enlaces.\n\nDesde la plaza central puedes recorrer sus cuatro ambientes: el Museo (con el Centro de Anatomía, El Pueblo de la Prevención y el Taller de Dibujo), el Kiosco (con 6 cuentos interactivos ilustrados), el Correo para escribir y guardar tus postales locales, y el Centro Cultural con exposiciones y tu galería de creaciones.'
  },
  {
    id: 'msg_anatomia',
    de: 'Centro de Anatomía',
    para: 'Explorador de Ciencias',
    fecha: 'Abril 1997',
    asunto: 'Tu carnet de explorador',
    estampilla: '🫀',
    cuerpo:
      'Tu carnet del Centro de Anatomía ya está activo. Entra por el Museo, cruza la fachada del edificio y recorre el Piso 1 y el Piso 2 usando el ascensor.\n\nEn la Consulta te esperan las 63 animaciones del cuerpo humano; en la Biblioteca encontrarás el diccionario de 83 términos y el Puzzle 4×4; y en el segundo piso podrás ponerte a prueba en Rayos X, el Scanner (Colgado) y la Sala 1 de Memoria.'
  },
  {
    id: 'msg_pueblo',
    de: 'Pueblo de la Prevención',
    para: 'Vecinos y Escolares',
    fecha: 'Mayo 1997',
    asunto: 'Consejos de seguridad',
    estampilla: '🚸',
    cuerpo:
      'La Asociación Chilena de Seguridad (ACHS) y la UFRO te invitan a recorrer El Pueblo de la Prevención.\n\nVisita los tres ambientes —Escuela, Hogar y Calle— para explorar las 11 historias narradas con audio, alterna la vista "Riesgos B&N" para identificar peligros cotidianos y consulta el Glosario de 49 términos de salud y autocuidado.'
  },
  {
    id: 'msg_kiosco',
    de: 'Kiosco de Cuentos',
    para: 'Lectores de La Plaza',
    fecha: 'Junio 1997',
    asunto: '6 nuevos cuentos disponibles',
    estampilla: '📚',
    cuerpo:
      '¡Acaban de llegar al Kiosco los 6 cuentos electrónicos ilustrados del Centro de Informática Educativa (PUC)!\n\nToca cada cuadro de color en el Kiosco para leer: "El Señor de Señores", "El Viento y el Sol", "Los Flamencos", "Los Monos", "Medio Kilo de Azúcar" y "Una Trenza Tan Larga", todos con sus ilustraciones originales, textos y sonidos.'
  }
];

const CORREO_STAMPS = ['🏛️', '📚', '🌳', '💌', '⭐', '🇨🇱'];

const CULTURAL_SABERES = [
  {
    titulo: 'El corazón nunca descansa',
    texto: 'El corazón humano late alrededor de 100.000 veces al día y bombea cerca de 7.000 litros de sangre a través de arterias, venas y capilares.'
  },
  {
    titulo: 'Alvéolos y respiración',
    texto: 'En los pulmones existen cientos de millones de alvéolos microscópicos donde el oxígeno pasa a la sangre y se elimina el dióxido de carbono.'
  },
  {
    titulo: 'Agua y electricidad no se mezclan',
    texto: 'El agua conduce la electricidad: nunca se debe tocar un enchufe o artefacto eléctrico (como un secador de pelo) con las manos mojadas o descalzo.'
  },
  {
    titulo: 'Volantines lejos del tendido eléctrico',
    texto: 'En septiembre y todo el año, los volantines deben elevarse en espacios abiertos, nunca cerca de cables ni usando hilo curado.'
  },
  {
    titulo: 'Horacio Quiroga y "Los Flamencos"',
    texto: 'El cuento "Las medias de los flamencos" forma parte de los célebres "Cuentos de la selva" (1918), un clásico de la literatura infantil latinoamericana.'
  },
  {
    titulo: 'Fábulas de Esopo: "El Viento y el Sol"',
    texto: 'Transmitida desde la antigua Grecia hace más de 2.500 años, esta fábula enseña que la suavidad y la persuasión logran más que la fuerza.'
  }
];

const CULTURAL_EFEMERIDES = [
  { fecha: '22 de abril', evento: 'Día de la Tierra', detalle: 'Cuidado del medio ambiente, el agua y los bosques nativos.' },
  { fecha: '23 de abril', evento: 'Día Internacional del Libro', detalle: 'Celebración de la lectura, los cuentos y las bibliotecas escolares.' },
  { fecha: 'Último fin de semana de mayo', evento: 'Día de los Patrimonios (Chile)', detalle: 'Puesta en valor de nuestra historia, arquitectura y patrimonio digital.' },
  { fecha: 'Primer domingo de agosto', evento: 'Día de la Niñez', detalle: 'Jornada dedicada al juego, los derechos y el bienestar infantil.' },
  { fecha: '18 y 19 de septiembre', evento: 'Fiestas Patrias de Chile', detalle: 'Tradiciones populares, cueca, volantines seguros y encuentro comunitario.' },
  { fecha: '4 de octubre', evento: 'Día de la Música Chilena', detalle: 'Homenaje al natalicio de Violeta Parra y a los creadores nacionales.' },
  { fecha: '16 de octubre', evento: 'Día del Profesor y la Profesora', detalle: 'Reconocimiento a docentes de escuelas y liceos de todo Chile.' }
];

const state = {
  route: 'splash',
  puebloTab: 'diccionario',
  diccionario: null,
  media: null,
  anatomia: null,
  cuentosData: null,
  // Estado Correo (#correo)
  correoView: 'hall',
  correoSelectedId: null,
  correoSelectedBox: 'inbox',
  correoStamp: '💌',
  // Estado Centro Cultural (#cultural)
  cultRoom: 'patio',
  // Estado visor de cuentos (#cuento)
  cuentoActivoId: null,
  cuentoPageIdx: 0,
  cuentoAudioIdx: 0,
  cuentoShowText: false,
  // Estado dibujador / creador de caras (#dibujo)
  dibujoReturnRoute: 'museo',
  dibujoTool: 'stamp',
  dibujoColor: '#111111',
  dibujoStampPage: 0,
  dibujoSelectedStampId: 'face_eyes1',
  dibujoInitialized: false,
  dibujoUndoStack: [],
  // Estado point-and-click de El Pueblo de la Prevención (#pueblo)
  puebloView: 'pueblo',
  puebloStoryId: 'PH1',
  puebloStepIdx: 0,
  puebloBnMode: false,
  puebloMediaTab: 'videos',
  dicLetra: 'ALL',
  dicQuery: '',
  imgQuery: '',
  imgGroup: 'ALL',
  imgVariant: 'ALL',
  audQuery: '',
  // Estado point-and-click de Centro de Anatomía
  anatScene: 'fachada',
  anatReturnScene: 'consulta',
  anatSfxEnabled: true,
  anatVideoIdx: 0,
  anatMaletinMode: 'foto',
  anatMaletinOrganId: null,
  anatRayosxOrgan: null,
  anatRayosxVidas: 5,
  anatRayosxPuntaje: 0,
  anatRayosxMsg: 'Toca el sistema al que pertenece este órgano',
  // Minijuego Puzzle (Biblioteca)
  puzzleOrgan: null,
  puzzleTrayOrder: [],
  puzzlePlaced: [],
  puzzleSelected: null,
  puzzleShowGuide: false,
  puzzleMsg: 'Toca una pieza arriba y luego su lugar en la caja',
  // Minijuego Scanner / Colgado (Pasillo Piso 2)
  scannerOrgan: null,
  scannerWord: '',
  scannerGuessed: [],
  scannerPistas: 3,
  scannerVidas: 5,
  scannerPuntaje: 0,
  scannerSolved: false,
  scannerMsg: 'Adivina el órgano oculto',
  // Minijuego Sala 1 / Memoria (Pasillo Piso 2)
  memoriaMode: 'foto-foto',
  memoriaLevel: 2,
  memoriaCards: [],
  memoriaFlipped: [],
  memoriaLocked: false,
  memoriaMoves: 0,
  anatDicLetra: 'ALL',
  anatDicQuery: '',
  anatPickerQuery: '',
  anatPickerSys: 'ALL'
};

let toastTimer = null;

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message) {
  const toast = document.getElementById('retro-toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function setRoute(route, pushHistory = false) {
  if (!VALID_ROUTES.includes(route)) route = 'splash';
  stopAllMedia();
  state.route = route;
  document.querySelectorAll('.screen').forEach((el) => {
    const active = el.id === `view-${route}`;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
  });
  if (location.hash !== `#${route}`) {
    if (pushHistory) {
      history.pushState({ route }, '', `#${route}`);
    } else {
      history.replaceState({ route }, '', `#${route}`);
    }
  }
  if (route === 'pueblo' && state.media) {
    renderPuebloScene();
  }
  if (route === 'anatomia' && state.anatomia) {
    renderAnatScene();
  }
  if (route === 'dibujo') {
    initDibujoCanvasIfNeeded();
    renderDibujoTray();
  }
  if (route === 'cuento') {
    renderCuentoReader();
  }
  if (route === 'correo') {
    renderCorreoScene();
  }
  if (route === 'cultural') {
    renderCulturalScene();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* === MOTOR POINT-AND-CLICK: EL PUEBLO DE LA PREVENCION (#pueblo) === */
function getPuebloStory(storyId) {
  return (state.media?.historias || []).find((h) => h.id === storyId) || null;
}

function goPuebloView(view, storyId = null, stepIdx = 0) {
  stopAllMedia();
  state.puebloView = view;
  if (storyId) {
    state.puebloStoryId = storyId;
    state.puebloStepIdx = stepIdx;
  }
  renderPuebloScene();
  if (view === 'historia') {
    const story = getPuebloStory(state.puebloStoryId);
    const sc = story?.escenas?.[state.puebloStepIdx];
    if (sc?.audio) playAudioUrl(sc.audio, `pueblo_${story.id}_${sc.paso}`);
  }
}

function stepPuebloScene(delta) {
  if (state.puebloView === 'historia') {
    const story = getPuebloStory(state.puebloStoryId);
    const escenas = story?.escenas || [];
    if (escenas.length === 0) return;
    stopAllMedia();
    state.puebloStepIdx = (state.puebloStepIdx + delta + escenas.length) % escenas.length;
    renderPuebloScene();
    const sc = escenas[state.puebloStepIdx];
    if (sc?.audio) playAudioUrl(sc.audio, `pueblo_${story.id}_${sc.paso}`);
    return;
  }
  const mapOrder = ['pueblo', 'escuela', 'hogar', 'ubicacion'];
  const idx = mapOrder.indexOf(state.puebloView);
  const next = mapOrder[(idx + delta + mapOrder.length) % mapOrder.length];
  goPuebloView(next);
}

function openPuebloDicModal() {
  stopAllMedia();
  openDialog(
    `El Pueblo · Glosario (${state.diccionario?.totalEntradas || 49} términos)`,
    `
      <div class="win95-toolbar">
        <input type="search" class="win95-input" id="modal-pueblo-dic-q" value="${escapeHtml(state.dicQuery)}" placeholder="Buscar término (ej. abrasiones, arteria, oxígeno)…">
        <span class="win95-status-field" id="modal-pueblo-dic-cnt"></span>
      </div>
      <div class="win95-letter-bar" id="modal-pueblo-dic-letters"></div>
      <div class="win95-dic-list" id="modal-pueblo-dic-list"></div>
    `
  );
  renderPuebloDicModalBody();
  document.getElementById('modal-pueblo-dic-q').addEventListener('input', (e) => {
    state.dicQuery = e.target.value;
    renderPuebloDicModalBody();
  });
}

function renderPuebloDicModalBody() {
  const lettersEl = document.getElementById('modal-pueblo-dic-letters');
  const listEl = document.getElementById('modal-pueblo-dic-list');
  const cntEl = document.getElementById('modal-pueblo-dic-cnt');
  if (!lettersEl || !listEl) return;

  const letras = state.diccionario?.letrasDisponibles || [];
  lettersEl.innerHTML = [
    `<button type="button" class="letter-btn ${state.dicLetra === 'ALL' ? 'is-active' : ''}" data-letter="ALL">Todas</button>`,
    ...letras.map((l) => `<button type="button" class="letter-btn ${state.dicLetra === l ? 'is-active' : ''}" data-letter="${l}">${l}</button>`)
  ].join('');

  const entradas = state.diccionario?.entradas || [];
  const q = normalizeText(state.dicQuery.trim());
  const filtradas = entradas.filter((e) => {
    if (state.dicLetra !== 'ALL' && e.letra !== state.dicLetra) return false;
    if (!q) return true;
    return normalizeText(e.termino).includes(q) || normalizeText(e.definicion).includes(q);
  });

  cntEl.textContent = `${filtradas.length} / ${entradas.length}`;
  listEl.innerHTML = filtradas.length
    ? filtradas.map((e) => `<div class="win95-dic-item"><strong>${escapeHtml(e.termino)}:</strong> ${escapeHtml(e.definicion)}</div>`).join('')
    : `<div class="win95-dic-item">Sin resultados para esa búsqueda.</div>`;
}

function openPuebloMediaModal(tab = 'videos') {
  stopAllMedia();
  state.puebloMediaTab = tab;
  const r = state.media?.resumen || {};
  openDialog(
    `El Pueblo · Medios (${r.videosDisponibles || 2} MP4 · ${r.audiosDisponibles || 78} MP3 · ${r.imagenesDisponibles || 126} PNG)`,
    `
      <div class="pueblo-media-modal-tabs">
        <button type="button" class="win95-btn win95-btn-xs" data-pueblo-mtab="videos">🎬 Videos (${r.videosDisponibles || 0})</button>
        <button type="button" class="win95-btn win95-btn-xs" data-pueblo-mtab="audios">🔊 Audios (${r.audiosDisponibles || 0})</button>
        <button type="button" class="win95-btn win95-btn-xs" data-pueblo-mtab="imagenes">🖼️ Galería (${r.imagenesDisponibles || 0})</button>
      </div>
      <div id="pueblo-media-modal-body"></div>
    `
  );
  renderPuebloMediaModalBody();
}

function renderPuebloMediaModalBody() {
  const body = document.getElementById('pueblo-media-modal-body');
  if (!body || !state.media) return;

  if (state.puebloMediaTab === 'videos') {
    const vids = state.media.videos || [];
    body.innerHTML = `
      <div class="pueblo-modal-vid-grid">
        ${vids.map((v) => `
          <div>
            <div style="font-size:0.8rem;font-weight:700;margin-bottom:3px">🎬 ${escapeHtml(v.nombre)}</div>
            <video controls playsinline preload="metadata" src="${escapeHtml(v.ruta)}"></video>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  if (state.puebloMediaTab === 'audios') {
    const auds = state.media.audios || [];
    body.innerHTML = `
      <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:0.78rem">Toca cualquier audio para escucharlo (gestor central sin solapamientos):</span>
        <button type="button" class="win95-btn win95-btn-xs" data-pueblo-stop-aud="1">⏹ Detener</button>
      </div>
      <div class="pueblo-modal-aud-grid">
        ${auds.map((a) => `
          <button type="button" class="win95-vid-pick-btn" data-pueblo-play-aud="${escapeHtml(a.ruta)}">
            🔊 ${escapeHtml(a.nombre)}
          </button>
        `).join('')}
      </div>
    `;
    return;
  }

  const imgs = state.media.imagenes || [];
  body.innerHTML = `
    <div class="pueblo-modal-media-grid">
      ${imgs.map((img) => `
        <button type="button" class="pueblo-modal-img-btn" data-img-src="${escapeHtml(img.ruta)}" data-img-name="${escapeHtml(img.nombre)}">
          <img src="${escapeHtml(img.ruta)}" alt="${escapeHtml(img.nombre)}" loading="lazy">
          <span>${escapeHtml(img.nombre)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderPuebloScene() {
  const imgEl = document.getElementById('pueblo-scene-img');
  const overlay = document.getElementById('pueblo-overlay');
  const statusEl = document.getElementById('pueblo-room-status');
  const bnBtn = document.getElementById('btn-pueblo-bn');
  const audBtn = document.getElementById('btn-pueblo-audio');
  if (!imgEl || !overlay || !state.media) return;

  const ui = state.media.ui || {};
  if (bnBtn) bnBtn.textContent = state.puebloBnMode ? 'Ver Color' : 'Riesgos B&N';

  if (state.puebloView === 'pueblo') {
    imgEl.src = (state.puebloBnMode && ui.puebloBn) ? ui.puebloBn : ui.pueblo;
    imgEl.alt = 'Mapa de El Pueblo de la Prevención';
    statusEl.textContent = 'El Pueblo · Calle';
    if (audBtn) audBtn.disabled = false;
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:1%;top:33%;width:58%;height:42%;" data-pueblo-view="escuela" aria-label="Entrar a la Escuela">
        <span class="hotspot-tip">Escuela</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:65%;top:31%;width:32%;height:20%;" data-pueblo-view="hogar" aria-label="Entrar al Hogar">
        <span class="hotspot-tip">Hogar</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:33%;top:74%;width:12%;height:20%;" data-pueblo-story="PH10" aria-label="Historia: Volantín en los cables">
        <span class="hotspot-tip">Volantín</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:64%;top:50%;width:15%;height:14%;" data-pueblo-story="PH7" aria-label="Historia: Peligros en la vereda">
        <span class="hotspot-tip">Vereda</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:58%;top:62%;width:30%;height:32%;" data-pueblo-story="PH9" aria-label="Historia: Bus escolar">
        <span class="hotspot-tip">Bus Escolar</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:90%;top:53%;width:10%;height:20%;" data-pueblo-story="PH8" aria-label="Historia: Bicicleta y alcantarilla">
        <span class="hotspot-tip">Bicicleta</span>
      </button>
      <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-route="museo">SALIDA</button>
    `;
    return;
  }

  if (state.puebloView === 'escuela') {
    imgEl.src = (state.puebloBnMode && ui.escuelaBn) ? ui.escuelaBn : ui.escuela;
    imgEl.alt = 'Interior de la Escuela';
    statusEl.textContent = 'El Pueblo · Escuela';
    if (audBtn) audBtn.disabled = false;
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:68%;top:12%;width:30%;height:30%;" data-pueblo-story="PH1" aria-label="Historia: Sala de clases">
        <span class="hotspot-tip">Sala de Clases</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:53%;top:18%;width:22%;height:42%;" data-pueblo-story="PH2" aria-label="Historia: Escaleras peligrosas">
        <span class="hotspot-tip">Escaleras</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:21%;top:55%;width:28%;height:26%;" data-pueblo-story="PH3" aria-label="Historia: Patio escolar">
        <span class="hotspot-tip">Patio</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:34%;width:18%;height:44%;" data-pueblo-story="PH11" aria-label="Historia: Baño escolar">
        <span class="hotspot-tip">Baños</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:57%;top:72%;width:14%;height:24%;" data-pueblo-story="PH10" aria-label="Historia: Volantín en la reja">
        <span class="hotspot-tip">Volantín</span>
      </button>
      <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-pueblo-view="pueblo">SALIDA → Pueblo</button>
    `;
    return;
  }

  if (state.puebloView === 'hogar') {
    imgEl.src = (state.puebloBnMode && ui.hogarBn) ? ui.hogarBn : ui.hogar;
    imgEl.alt = 'Interior del Hogar';
    statusEl.textContent = 'El Pueblo · Hogar';
    if (audBtn) audBtn.disabled = false;
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:1%;top:25%;width:18%;height:50%;" data-pueblo-story="PH5" aria-label="Historia: Electricidad en el baño">
        <span class="hotspot-tip">Baño</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:19%;top:24%;width:57%;height:56%;" data-pueblo-story="PH4" aria-label="Historia: Brasero y cocina">
        <span class="hotspot-tip">Cocina y Brasero</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:77%;top:24%;width:18%;height:50%;" data-pueblo-story="PH6" aria-label="Historia: Puerta y patio">
        <span class="hotspot-tip">Patio / Puerta</span>
      </button>
      <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-pueblo-view="pueblo">SALIDA → Pueblo</button>
    `;
    return;
  }

  if (state.puebloView === 'ubicacion') {
    imgEl.src = ui.arbolUbicacion || ui.pueblo;
    imgEl.alt = 'Árbol de Ubicación de El Pueblo de la Prevención';
    statusEl.textContent = 'El Pueblo · Mapa de Ubicación';
    if (audBtn) audBtn.disabled = true;
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:0%;width:21%;height:22%;" data-pueblo-view="pueblo" aria-label="Ir al Pueblo (Calle)"></button>
      <button type="button" class="hotspot hotspot-active" style="left:33%;top:20%;width:18%;height:19%;" data-pueblo-view="escuela" aria-label="Ir a la Escuela"></button>
      <button type="button" class="hotspot hotspot-active" style="left:68%;top:20%;width:18%;height:19%;" data-pueblo-view="hogar" aria-label="Ir al Hogar"></button>
      <button type="button" class="hotspot hotspot-active" style="left:16%;top:38%;width:15%;height:15%;" data-pueblo-story="PH8" aria-label="PH8 Bicicleta"></button>
      <button type="button" class="hotspot hotspot-active" style="left:16%;top:53%;width:15%;height:15%;" data-pueblo-story="PH7" aria-label="PH7 Vereda"></button>
      <button type="button" class="hotspot hotspot-active" style="left:16%;top:69%;width:15%;height:15%;" data-pueblo-story="PH10" aria-label="PH10 Volantín"></button>
      <button type="button" class="hotspot hotspot-active" style="left:16%;top:84%;width:15%;height:15%;" data-pueblo-story="PH9" aria-label="PH9 Bus Escolar"></button>
      <button type="button" class="hotspot hotspot-active" style="left:51%;top:38%;width:15%;height:15%;" data-pueblo-story="PH11" aria-label="PH11 Baños"></button>
      <button type="button" class="hotspot hotspot-active" style="left:51%;top:53%;width:15%;height:15%;" data-pueblo-story="PH2" aria-label="PH2 Escaleras"></button>
      <button type="button" class="hotspot hotspot-active" style="left:51%;top:69%;width:15%;height:15%;" data-pueblo-story="PH1" aria-label="PH1 Sala"></button>
      <button type="button" class="hotspot hotspot-active" style="left:51%;top:84%;width:15%;height:15%;" data-pueblo-story="PH3" aria-label="PH3 Patio"></button>
      <button type="button" class="hotspot hotspot-active" style="left:85%;top:38%;width:15%;height:15%;" data-pueblo-story="PH5" aria-label="PH5 Baño Hogar"></button>
      <button type="button" class="hotspot hotspot-active" style="left:85%;top:53%;width:15%;height:15%;" data-pueblo-story="PH4" aria-label="PH4 Brasero"></button>
      <button type="button" class="hotspot hotspot-active" style="left:85%;top:69%;width:15%;height:15%;" data-pueblo-story="PH6" aria-label="PH6 Puerta Hogar"></button>
      <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-pueblo-view="pueblo">SALIDA → Pueblo</button>
    `;
    return;
  }

  // Vista de historia (PH1..PH11)
  const story = getPuebloStory(state.puebloStoryId) || state.media.historias[0];
  if (!story) return;
  const escenas = story.escenas || [];
  const sc = escenas[state.puebloStepIdx] || escenas[0];
  const backTarget = story.ambiente === 'calle' ? 'pueblo' : story.ambiente;

  imgEl.src = (state.puebloBnMode && sc?.bn) ? sc.bn : sc.color;
  imgEl.alt = `${story.titulo} — Escena ${state.puebloStepIdx + 1}`;
  statusEl.textContent = `${story.id} · ${state.puebloStepIdx + 1}/${escenas.length}`;
  if (audBtn) audBtn.disabled = !sc?.audio;

  overlay.innerHTML = `
    <button type="button" class="cuento-zone cuento-zone-prev" data-pueblo-action="prev" aria-label="Escena anterior"></button>
    <button type="button" class="cuento-zone cuento-zone-next" data-pueblo-action="next" aria-label="Escena siguiente"></button>
    <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-pueblo-view="${escapeHtml(backTarget)}">SALIDA</button>
    <div class="pueblo-story-caption">
      <span><strong>${escapeHtml(story.titulo)}:</strong> ${escapeHtml(story.descripcion)}</span>
      <span>Escena ${state.puebloStepIdx + 1}/${escenas.length}</span>
    </div>
  `;
}

/* Modal nativo <dialog closedby="any"> + fallback */
const dialog = document.getElementById('previewDialog');
const dialogTitle = document.getElementById('dialogTitle');
const dialogBody = document.getElementById('dialogBody');

if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  });
}

function openDialog(title, html) {
  dialogTitle.textContent = title;
  dialogBody.innerHTML = html;
  dialog.showModal();
}

function openCreditsModal() {
  openDialog(
    'Créditos y Contacto — La Plaza (chilein.cl)',
    `
      <div class="credits-hero">
        <img
          class="credits-icon"
          src="assets/plaza_ui/app_icon_512.png"
          alt="Fuente original de La Plaza"
          width="64"
          height="64"
        >
        <div>
          <p class="credits-title"><strong>La Plaza 2.2 — Edición Preservada</strong></p>
          <p class="credits-sub">Preservación y adaptación moderna de La Plaza (Red Enlaces, 1996–1997). App en desarrollo constante.</p>
        </div>
      </div>

      <div class="credits-thanks">
        ¡Gracias por tu aporte! Al adquirir esta app vuelves a la nostalgia y apoyas directamente a que este proyecto educativo siga creciendo.
      </div>

      <div class="credits-info-grid">
        <div class="credits-info-row">
          <span class="credits-label">Proyecto:</span>
          <a class="credits-link" href="https://chilein.cl" target="_blank" rel="noopener">chilein.cl (https://chilein.cl)</a>
        </div>
        <div class="credits-info-row">
          <span class="credits-label">Contacto y soporte:</span>
          <a class="credits-link" href="mailto:app@chilein.cl">app@chilein.cl</a>
        </div>
      </div>

      <div class="credits-dev-box">
        <strong>App en desarrollo — Un proyecto de chilein.cl</strong>
        <p>
          Pronto se irán mejorando detalles y sumando más contenido. Este proyecto seguirá creciendo. Si tienes dudas, encontraste un error o quieres que arreglemos algo, escríbenos a <a class="credits-link" href="mailto:app@chilein.cl">app@chilein.cl</a>.
        </p>
      </div>

      <details class="cuento-tech-details">
        <summary class="win95-btn win95-btn-xs">Ver créditos originales de 1997 (UFRO / Red Enlaces)</summary>
        <div class="cuento-tech-body">
          <p style="margin-top:0">
            Software educativo original del <strong>Instituto de Informática Educativa, Universidad de La Frontera (Temuco, Chile)</strong> y <strong>Proyecto Enlaces (MINEDUC)</strong>.
          </p>
          <div class="credits-gallery">
            <figure>
              <img src="assets/plaza_ui/exe_recursos/plaza_exe_ne_r44_416x346.png" alt="Créditos Hugo Rodrigo Carvajal Moncada">
              <figcaption>Desarrollo original (UFRO Temuco)</figcaption>
            </figure>
            <figure>
              <img src="assets/plaza_ui/exe_recursos/plaza_exe_ne_r45_416x346.png" alt="Easter egg Hugorick, Jorge Díaz y Eduardo Millar">
              <figcaption>Easter egg original de PLAZA.EXE</figcaption>
            </figure>
          </div>
        </div>
      </details>
    `
  );
}

/* Utilidad portapapeles */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

async function openCuentoModal(c) {
  const rutaRel = c.carpetaSalida;
  const manifestUrl = `assets/cuentos/${c.id}/manifest.json`;

  openDialog(
    c.titulo,
    `
      <div class="cuento-header-row">
        <span class="cuento-swatch-badge">
          <span class="cuento-swatch-dot" style="background:${escapeHtml(c.colorHex || '#f0c238')}"></span>
          Cuadro ${escapeHtml(c.color)}
        </span>
        <span class="win95-status-field">${escapeHtml(c.codigo)}</span>
      </div>

      <div class="cuento-viewer" id="cuento-viewer-slot">
        <p class="cuento-empty-msg">Cargando visor local…</p>
      </div>

      <details class="cuento-tech-details">
        <summary class="win95-btn win95-btn-xs">Info técnica</summary>
        <div class="cuento-tech-body">
          <div><strong>Motor original:</strong> ${escapeHtml(c.motor)}</div>
          <div class="cuento-path-row">
            <code>${escapeHtml(rutaRel)}</code>
            <button type="button" class="win95-btn win95-btn-xs" data-copy-path="${escapeHtml(rutaRel)}">
              Copiar ruta
            </button>
          </div>
          <div class="cuento-notice">
            Los <code>.EXE</code> de Macromedia Director 4.0 (<code>PJ93</code>) requieren extracción previa (ej. con <em>ProjectorRays</em>) en esta ruta y luego ejecutar <code>npm run sync:assets</code>.
          </div>
        </div>
      </details>
    `
  );

  const slot = document.getElementById('cuento-viewer-slot');
  try {
    const res = await fetch(manifestUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('Sin manifiesto local aún');
    const data = await res.json();
    const imgs = data.imagenes || data.sprites || [];
    const auds = data.audios || [];
    const textos = data.textos || [];

    if (imgs.length === 0 && auds.length === 0 && textos.length === 0) {
      slot.innerHTML = `<p class="cuento-empty-msg">Sin páginas ni audios extraídos todavía para este cuento.</p>`;
      return;
    }

    slot.innerHTML = `
      <h3>${escapeHtml(c.titulo)} (${imgs.length} imágenes · ${auds.length} audios)</h3>
      ${imgs.length ? `<div class="cuento-media-strip">${imgs.map((src) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(c.titulo)}" loading="lazy">`).join('')}</div>` : ''}
      ${auds.length ? `<div class="cuento-audio-list">${auds.map((src) => `<audio controls preload="none" src="${escapeHtml(src)}"></audio>`).join('')}</div>` : ''}
    `;
  } catch {
    if (slot) {
      slot.innerHTML = `
        <h3>Visor local del cuento</h3>
        <p class="cuento-empty-msg">
          Cuento pendiente de extracción desde su ejecutable original de Director 4.0. Abre <strong>Info técnica</strong> si necesitas la ruta de extracción.
        </p>
      `;
    }
  }
}

/* === GESTOR CENTRAL DE SFX Y MEDIOS (ANDROID WEBVIEW SAFE) === */
const sfxAudio = new Audio();
sfxAudio.loop = false;
sfxAudio.preload = 'none';
let lastSfxTime = 0;
let lastSfxKey = '';
let memoriaFlipTimer = null;

function stopSfx() {
  try {
    sfxAudio.pause();
    sfxAudio.currentTime = 0;
    sfxAudio.removeAttribute('src');
    sfxAudio.load();
  } catch {
    // ignore WebView state errors
  }
}

function stopAllMedia() {
  clearTimeout(memoriaFlipTimer);
  memoriaFlipTimer = null;
  stopSfx();
  document.querySelectorAll('audio, video').forEach((m) => {
    try {
      m.pause();
      m.currentTime = 0;
    } catch {
      // ignore
    }
  });
}

function playAudioUrl(src, dedupKey = src) {
  if (!state.anatSfxEnabled || !src) return;
  const now = performance.now();
  if (now - lastSfxTime < 140 && dedupKey === lastSfxKey) return;
  lastSfxTime = now;
  lastSfxKey = dedupKey;
  try {
    sfxAudio.pause();
    sfxAudio.currentTime = 0;
    sfxAudio.loop = false;
    sfxAudio.src = src;
    const p = sfxAudio.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // ignore
  }
}

function playAnatSfx(key) {
  if (!key) return;
  const src = state.anatomia?.ui?.audios?.[key];
  if (src) playAudioUrl(src, key);
}

/* === MOTOR POINT-AND-CLICK: CENTRO DE ANATOMIA === */
const ANAT_SCENES_META = {
  fachada: { label: 'Fachada', imgKey: 'fachada' },
  pasillo1: { label: 'Pasillo · Piso 1', imgKey: 'pasillo1' },
  pasillo2: { label: 'Pasillo · Piso 2', imgKey: 'pasillo2' },
  consulta: { label: 'Consulta · Monitor y Maletín', imgKey: 'consulta' },
  biblioteca: { label: 'Biblioteca · Diccionario, Puzzle y Maletín', imgKey: 'biblioteca' },
  rayosx: { label: 'Sala de Rayos X', imgKey: 'rayosx' },
  puzzle: { label: 'Biblioteca · Minijuego Puzzle', imgKey: 'puzzle' },
  scanner: { label: 'Piso 2 · Scanner (Colgado)', imgKey: 'scanner' },
  sala1: { label: 'Piso 2 · Sala 1 (Memoria)', imgKey: 'sala1' },
  memoria: { label: 'Sala 1 · Tablero de Memoria', imgKey: 'memoria' },
  mapa: { label: 'Maletín · Mapa de Ubicación', imgKey: 'mapa' },
  digestivo: { label: 'Maletín · Sistema Digestivo', imgKey: 'digestivo', sistema: 'Digestivo' },
  urinario: { label: 'Maletín · Sistema Urinario', imgKey: 'urinario', sistema: 'Urinario' },
  respiratorio: { label: 'Maletín · Sistema Respiratorio', imgKey: 'respiratorio', sistema: 'Respiratorio' },
  circulatorio: { label: 'Maletín · Sistema Circulatorio', imgKey: 'circulatorio', sistema: 'Circulatorio' },
  cuerpo: { label: 'Maletín · Cuerpo Humano', imgKey: 'cuerpo' }
};

function goAnatScene(nextScene, sfxKey = null) {
  if (!ANAT_SCENES_META[nextScene]) return;
  if (['consulta', 'biblioteca', 'rayosx', 'scanner', 'sala1', 'memoria'].includes(state.anatScene) &&
      ['mapa', 'digestivo', 'urinario', 'respiratorio', 'circulatorio', 'cuerpo'].includes(nextScene)) {
    state.anatReturnScene = state.anatScene;
  }
  stopAllMedia();
  state.anatScene = nextScene;
  state.anatMaletinOrganId = null;
  state.anatMaletinMode = 'foto';
  if (nextScene === 'rayosx' && !state.anatRayosxOrgan) {
    pickNextRayosxOrgan();
  }
  if (nextScene === 'puzzle' && !state.puzzleOrgan) {
    initPuzzleGame(false);
  }
  if (nextScene === 'scanner' && !state.scannerOrgan) {
    initScannerGame(false);
  }
  if (nextScene === 'memoria' && state.memoriaCards.length === 0) {
    initMemoriaGame(false);
  }
  renderAnatScene();
  if (sfxKey) playAnatSfx(sfxKey);
}

function getPlayableOrganFotos() {
  return (state.anatomia?.ui?.fotos || []).filter((f) => !f.esSistema && f.sistema !== 'General');
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* --- MINIJUEGO PUZZLE (4x4 = 16 PIEZAS) --- */
function initPuzzleGame(withSfx = true) {
  const pool = getPlayableOrganFotos();
  if (pool.length === 0) return;
  const candidates = pool.length > 1 && state.puzzleOrgan
    ? pool.filter((f) => f.id !== state.puzzleOrgan.id)
    : pool;
  state.puzzleOrgan = candidates[Math.floor(Math.random() * candidates.length)];
  state.puzzleTrayOrder = shuffleArr([...Array(16).keys()]);
  state.puzzlePlaced = Array(16).fill(false);
  state.puzzleSelected = null;
  state.puzzleShowGuide = false;
  state.puzzleMsg = 'Toca una pieza arriba y luego su lugar en la caja';
  if (withSfx) playAnatSfx('click');
}

function handlePuzzleSlotClick(slotIdx) {
  if (state.puzzlePlaced[slotIdx]) return;
  if (state.puzzleSelected === null) {
    state.puzzleMsg = 'Primero elige una pieza del estante superior';
    renderAnatScene();
    return;
  }
  if (state.puzzleSelected === slotIdx) {
    state.puzzlePlaced[slotIdx] = true;
    state.puzzleSelected = null;
    const doneCount = state.puzzlePlaced.filter(Boolean).length;
    if (doneCount === 16) {
      state.puzzleMsg = `¡Felicitaciones! Armaste: ${state.puzzleOrgan.nombre}`;
      playAnatSfx('puzzleFelicita');
    } else {
      state.puzzleMsg = `¡Bien! ${doneCount}/16 piezas colocadas`;
      playAnatSfx(doneCount % 4 === 0 ? 'puzzleMuyBien' : 'puzzleBien');
    }
  } else {
    state.puzzleMsg = 'Esa pieza va en otro cuadro. ¡Inténtalo de nuevo!';
    playAnatSfx('puzzleBoing');
  }
  renderAnatScene();
}

/* --- MINIJUEGO SCANNER / COLGADO --- */
const SCANNER_ALPHABET = [
  'A','B','C','D','E','F','G','H','I',
  'J','K','L','M','N','Ñ','O','P','Q',
  'R','S','T','U','V','W','X','Y','Z'
];

function stripAccentsKeepEnye(str) {
  return String(str || '')
    .toUpperCase()
    .replace(/Á/g, 'A')
    .replace(/É/g, 'E')
    .replace(/Í/g, 'I')
    .replace(/Ó/g, 'O')
    .replace(/Ú/g, 'U')
    .replace(/Ü/g, 'U');
}

function initScannerGame(withSfx = true) {
  const pool = getPlayableOrganFotos().filter((f) => {
    const clean = stripAccentsKeepEnye(f.nombre).replace(/[^A-ZÑ]/g, '');
    return clean.length >= 4 && clean.length <= 13 && !f.nombre.includes(' ');
  });
  const list = pool.length ? pool : getPlayableOrganFotos();
  if (list.length === 0) return;
  const candidates = list.length > 1 && state.scannerOrgan
    ? list.filter((f) => f.id !== state.scannerOrgan.id)
    : list;
  state.scannerOrgan = candidates[Math.floor(Math.random() * candidates.length)];
  state.scannerWord = stripAccentsKeepEnye(state.scannerOrgan.nombre).replace(/[^A-ZÑ ]/g, '');
  state.scannerGuessed = [];
  state.scannerPistas = 3;
  state.scannerVidas = 5;
  state.scannerSolved = false;
  state.scannerMsg = 'Adivina el órgano usando el teclado';
  if (withSfx) playAnatSfx('click');
}

function guessScannerLetter(letter) {
  if (!state.scannerWord || state.scannerSolved || state.scannerVidas <= 0) return;
  if (state.scannerGuessed.includes(letter)) return;
  state.scannerGuessed.push(letter);

  if (state.scannerWord.includes(letter)) {
    const allFound = [...state.scannerWord].every((ch) => ch === ' ' || state.scannerGuessed.includes(ch));
    if (allFound) {
      state.scannerSolved = true;
      state.scannerPuntaje += 20;
      state.scannerMsg = `¡Correcto! Era ${state.scannerOrgan.nombre} (+20 pts)`;
      playAnatSfx('colgadoFelicita');
    } else {
      state.scannerMsg = `¡Bien! La letra ${letter} está en la palabra`;
      playAnatSfx('tecla');
    }
  } else {
    state.scannerVidas = Math.max(0, state.scannerVidas - 1);
    playAnatSfx('colgadoError');
    if (state.scannerVidas === 0) {
      state.scannerSolved = true;
      state.scannerMsg = `Sin vidas. Era: ${state.scannerOrgan.nombre}. Toca JUEGO`;
    } else {
      state.scannerMsg = `La letra ${letter} no está (${state.scannerVidas} vidas)`;
    }
  }
  renderAnatScene();
}

function useScannerPista() {
  if (!state.scannerWord || state.scannerSolved || state.scannerPistas <= 0) return;
  const missing = [...new Set([...state.scannerWord].filter((ch) => ch !== ' ' && !state.scannerGuessed.includes(ch)))];
  if (missing.length === 0) return;
  state.scannerPistas--;
  const pick = missing[Math.floor(Math.random() * missing.length)];
  state.scannerGuessed.push(pick);
  const allFound = [...state.scannerWord].every((ch) => ch === ' ' || state.scannerGuessed.includes(ch));
  if (allFound) {
    state.scannerSolved = true;
    state.scannerPuntaje += 10;
    state.scannerMsg = `¡Resuelto! ${state.scannerOrgan.nombre}`;
    playAnatSfx('colgadoFelicita');
  } else {
    state.scannerMsg = `Pista: Sistema ${state.scannerOrgan.sistema} (letra ${pick})`;
    playAnatSfx('click');
  }
  renderAnatScene();
}

/* --- MINIJUEGO SALA 1 / MEMORIA --- */
function initMemoriaGame(withSfx = true) {
  clearTimeout(memoriaFlipTimer);
  const pool = shuffleArr(getPlayableOrganFotos());
  const pairsCount = state.memoriaLevel <= 1 ? 4 : 6;
  const chosen = pool.slice(0, pairsCount);
  const cards = [];
  chosen.forEach((org) => {
    const cardA = {
      uid: `${org.id}_a`,
      pairId: org.id,
      kind: state.memoriaMode === 'texto-texto' ? 'text' : 'photo',
      label: org.nombre,
      sub: org.sistema,
      ruta: org.ruta,
      matched: false
    };
    const cardB = {
      uid: `${org.id}_b`,
      pairId: org.id,
      kind: state.memoriaMode === 'foto-foto' ? 'photo' : 'text',
      label: state.memoriaMode === 'texto-texto' ? `Sistema ${org.sistema}` : org.nombre,
      sub: org.nombre,
      ruta: org.ruta,
      matched: false
    };
    cards.push(cardA, cardB);
  });
  state.memoriaCards = shuffleArr(cards);
  state.memoriaFlipped = [];
  state.memoriaLocked = false;
  state.memoriaMoves = 0;
  if (withSfx) playAnatSfx('carta');
}

function flipMemoriaCard(idx) {
  if (state.memoriaLocked) return;
  const card = state.memoriaCards[idx];
  if (!card || card.matched || state.memoriaFlipped.includes(idx)) return;

  state.memoriaFlipped.push(idx);
  playAnatSfx('carta');
  renderAnatScene();

  if (state.memoriaFlipped.length === 2) {
    state.memoriaMoves++;
    const [i1, i2] = state.memoriaFlipped;
    const c1 = state.memoriaCards[i1];
    const c2 = state.memoriaCards[i2];
    if (c1.pairId === c2.pairId) {
      c1.matched = true;
      c2.matched = true;
      state.memoriaFlipped = [];
      const allWon = state.memoriaCards.every((c) => c.matched);
      playAnatSfx(allWon ? 'memoriaFelicita' : 'cartaMatch');
      renderAnatScene();
    } else {
      state.memoriaLocked = true;
      memoriaFlipTimer = setTimeout(() => {
        state.memoriaFlipped = [];
        state.memoriaLocked = false;
        if (state.anatScene === 'memoria') renderAnatScene();
      }, 720);
    }
  }
}

function findOrganDefinition(organName) {
  const entradas = state.anatomia?.diccionario?.entradas || [];
  const target = normalizeText(organName).replace(/^sistema /, '');
  const exact = entradas.find((e) => normalizeText(e.termino) === target);
  if (exact) return `${exact.termino}: ${exact.definicion}`;
  const partial = entradas.find((e) => {
    const t = normalizeText(e.termino);
    return t.includes(target) || target.includes(t);
  });
  if (partial) return `${partial.termino}: ${partial.definicion}`;
  const sys = (state.anatomia?.sistemas || []).find((s) => normalizeText(s.nombre).includes(target));
  if (sys) return `${sys.nombre}: ${sys.organos}`;
  return `Órgano del ${organName}. Usa los botones Foto / Video para ver su animación o lámina.`;
}

function findOrganVideo(organName, sistema) {
  const videos = state.anatomia?.videos || [];
  const norm = normalizeText(organName).replace(/^intestino /, '').replace(/^glandulas /, 'saliv').replace(/^sistema /, '');
  const hit = videos.find((v) => normalizeText(v.id).includes(norm.slice(0, 5)));
  if (hit) return hit;
  return videos.find((v) => v.sistema === sistema) || videos[0] || null;
}

function pickNextRayosxOrgan() {
  const fotos = (state.anatomia?.ui?.fotos || []).filter((f) => !f.esSistema && f.sistema !== 'General');
  if (fotos.length === 0) return;
  const pool = fotos.length > 1 && state.anatRayosxOrgan
    ? fotos.filter((f) => f.id !== state.anatRayosxOrgan.id)
    : fotos;
  state.anatRayosxOrgan = pool[Math.floor(Math.random() * pool.length)];
}

function answerRayosx(chosenSistema) {
  if (!state.anatRayosxOrgan) return;
  if (state.anatRayosxOrgan.sistema === chosenSistema) {
    state.anatRayosxPuntaje += 10;
    state.anatRayosxMsg = `¡Correcto! ${state.anatRayosxOrgan.nombre} → ${chosenSistema}`;
    playAnatSfx('felicita');
    pickNextRayosxOrgan();
  } else {
    state.anatRayosxVidas = Math.max(0, state.anatRayosxVidas - 1);
    playAnatSfx('error');
    if (state.anatRayosxVidas === 0) {
      state.anatRayosxMsg = `Era ${state.anatRayosxOrgan.sistema}. ¡Nuevo intento!`;
      state.anatRayosxVidas = 5;
      state.anatRayosxPuntaje = 0;
      pickNextRayosxOrgan();
    } else {
      state.anatRayosxMsg = `No es ${chosenSistema}. Intenta de nuevo…`;
    }
  }
  renderAnatScene();
}

function openAnatDicModal() {
  playAnatSfx('click');
  openDialog(
    'Biblioteca · Diccionario Anatómico (83 términos)',
    `
      <div class="win95-toolbar">
        <input type="search" class="win95-input" id="modal-anat-dic-q" value="${escapeHtml(state.anatDicQuery)}" placeholder="Buscar término (ej. arteria, nefrón, alvéolo)…">
        <span class="win95-status-field" id="modal-anat-dic-cnt"></span>
      </div>
      <div class="win95-letter-bar" id="modal-anat-dic-letters"></div>
      <div class="win95-dic-list" id="modal-anat-dic-list"></div>
    `
  );
  renderAnatDicModalBody();
  document.getElementById('modal-anat-dic-q').addEventListener('input', (e) => {
    state.anatDicQuery = e.target.value;
    renderAnatDicModalBody();
  });
}

function renderAnatDicModalBody() {
  const lettersEl = document.getElementById('modal-anat-dic-letters');
  const listEl = document.getElementById('modal-anat-dic-list');
  const cntEl = document.getElementById('modal-anat-dic-cnt');
  if (!lettersEl || !listEl) return;

  const letras = state.anatomia?.diccionario?.letrasDisponibles || [];
  lettersEl.innerHTML = [
    `<button type="button" class="letter-btn ${state.anatDicLetra === 'ALL' ? 'is-active' : ''}" data-anat-letter="ALL">Todas</button>`,
    ...letras.map((l) => `<button type="button" class="letter-btn ${state.anatDicLetra === l ? 'is-active' : ''}" data-anat-letter="${l}">${l}</button>`)
  ].join('');

  const entradas = state.anatomia?.diccionario?.entradas || [];
  const q = normalizeText(state.anatDicQuery.trim());
  const filtradas = entradas.filter((e) => {
    if (state.anatDicLetra !== 'ALL' && e.letra !== state.anatDicLetra) return false;
    if (!q) return true;
    return normalizeText(e.termino).includes(q) || normalizeText(e.definicion).includes(q);
  });

  cntEl.textContent = `${filtradas.length} / ${entradas.length}`;
  listEl.innerHTML = filtradas.length
    ? filtradas.map((e) => `<div class="win95-dic-item"><strong>${escapeHtml(e.termino)}:</strong> ${escapeHtml(e.definicion)}</div>`).join('')
    : `<div class="win95-dic-item">Sin resultados para esa búsqueda.</div>`;
}

function openAnatActividadesModal() {
  playAnatSfx('click');
  const parrafos = state.anatomia?.actividades || [];
  openDialog(
    'Biblioteca · Actividades (ACTIVIDA.DOC)',
    `
      <div class="win95-dic-list" style="display:block;max-height:46dvh">
        ${parrafos.map((p) => `<p style="margin:0 0 0.45rem;font-size:0.84rem">${escapeHtml(p)}</p>`).join('')}
      </div>
      <details class="cuento-tech-details">
        <summary class="win95-btn win95-btn-xs">Ver Leeme.txt original</summary>
        <pre class="win95-leeme-pre">${escapeHtml(state.anatomia?.leeme || '')}</pre>
      </details>
    `
  );
}

function openConsultaVideoPicker() {
  playAnatSfx('click');
  openDialog(
    'Consulta · Selector de 63 Animaciones MP4',
    `
      <div class="win95-toolbar">
        <input type="search" class="win95-input" id="modal-vid-q" value="${escapeHtml(state.anatPickerQuery)}" placeholder="Buscar órgano (ej. estómago, corazón)…">
        <select class="win95-select" id="modal-vid-sys">
          <option value="ALL">Todos los sistemas</option>
          <option value="Circulatorio">Circulatorio</option>
          <option value="Digestivo">Digestivo</option>
          <option value="Respiratorio">Respiratorio</option>
          <option value="Urinario">Urinario</option>
          <option value="General">General</option>
        </select>
      </div>
      <div class="win95-vid-picker" id="modal-vid-list"></div>
    `
  );
  const sysSel = document.getElementById('modal-vid-sys');
  sysSel.value = state.anatPickerSys;
  renderConsultaPickerList();
  document.getElementById('modal-vid-q').addEventListener('input', (e) => {
    state.anatPickerQuery = e.target.value;
    renderConsultaPickerList();
  });
  sysSel.addEventListener('change', (e) => {
    state.anatPickerSys = e.target.value;
    renderConsultaPickerList();
  });
}

function renderConsultaPickerList() {
  const listEl = document.getElementById('modal-vid-list');
  if (!listEl) return;
  const videos = state.anatomia?.videos || [];
  const q = normalizeText(state.anatPickerQuery.trim());
  const active = videos[state.anatVideoIdx];
  const filtered = videos
    .map((v, idx) => ({ v, idx }))
    .filter(({ v }) => {
      if (state.anatPickerSys !== 'ALL' && v.sistema !== state.anatPickerSys) return false;
      if (q && !normalizeText(v.titulo).includes(q) && !normalizeText(v.archivo).includes(q)) return false;
      return true;
    });

  listEl.innerHTML = filtered.length
    ? filtered.map(({ v, idx }) => `
        <button type="button" class="win95-vid-pick-btn ${active && active.id === v.id ? 'is-active' : ''}" data-pick-consulta-vid="${idx}">
          ▶ ${escapeHtml(v.titulo)}<br><small style="opacity:0.8">${escapeHtml(v.sistema)}</small>
        </button>
      `).join('')
    : `<div style="padding:0.5rem">Sin animaciones para ese filtro.</div>`;
}

function openConsultaVideoZoom() {
  const videos = state.anatomia?.videos || [];
  const v = videos[state.anatVideoIdx];
  if (!v) return;
  playAnatSfx('click');
  openDialog(
    `${v.titulo} — ${v.sistema} (${state.anatVideoIdx + 1}/${videos.length})`,
    `<video controls autoplay playsinline loop src="${escapeHtml(v.ruta)}" style="width:100%;max-height:66dvh;background:#000"></video>`
  );
}

function renderAnatScene() {
  const imgEl = document.getElementById('anat-scene-img');
  const overlay = document.getElementById('anat-overlay');
  const statusEl = document.getElementById('anat-room-status');
  if (!imgEl || !overlay || !state.anatomia) return;

  const meta = ANAT_SCENES_META[state.anatScene] || ANAT_SCENES_META.fachada;
  const imgKey =
    state.anatScene === 'puzzle' && state.puzzlePlaced.length === 16 && state.puzzlePlaced.every(Boolean)
      ? 'puzzleWin'
      : meta.imgKey;
  const src = state.anatomia.ui?.pantallas?.[imgKey];
  if (src) imgEl.src = src;
  imgEl.alt = meta.label;
  statusEl.textContent = `Centro de Anatomía · ${meta.label}`;

  if (state.anatScene === 'fachada') {
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:33%;top:42%;width:32%;height:48%;" data-anat-go="pasillo1" data-anat-sfx="puerta" aria-label="Entrar al Centro de Anatomía">
        <span class="hotspot-tip">Entrar</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:74%;width:21%;height:24%;" data-route="museo" aria-label="Salir al Museo">
        <span class="hotspot-tip">SALIDA → Museo</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'pasillo1') {
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:8%;width:35%;height:84%;" data-anat-go="consulta" data-anat-sfx="puerta" aria-label="Entrar a Consulta">
        <span class="hotspot-tip">CONSULTA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:53%;top:19%;width:17%;height:48%;" data-anat-go="biblioteca" data-anat-sfx="puerta" aria-label="Entrar a Biblioteca">
        <span class="hotspot-tip">BIBLIOTECA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:71%;top:12%;width:28%;height:64%;" data-anat-go="pasillo2" data-anat-sfx="ascensor" aria-label="Subir por el ascensor al Piso 2">
        <span class="hotspot-tip">Ascensor → Piso 2</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:66%;top:3%;width:22%;height:14%;" data-anat-go="fachada" data-anat-sfx="puerta" aria-label="Salida a la Fachada">
        <span class="hotspot-tip">SALIDA</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'pasillo2') {
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:1%;top:11%;width:21%;height:76%;" data-anat-go="scanner" data-anat-sfx="puerta" aria-label="Entrar a Scanner (Colgado)">
        <span class="hotspot-tip">SCANNER</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:22%;top:22%;width:16%;height:48%;" data-anat-go="rayosx" data-anat-sfx="luz" aria-label="Entrar a Rayos X">
        <span class="hotspot-tip">RAYOS X</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:44%;top:17%;width:22%;height:57%;" data-anat-go="sala1" data-anat-sfx="puerta" aria-label="Entrar a Sala 1 (Memoria)">
        <span class="hotspot-tip">SALA 1</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:72%;top:8%;width:26%;height:68%;" data-anat-go="pasillo1" data-anat-sfx="ascensor" aria-label="Bajar por el ascensor al Piso 1">
        <span class="hotspot-tip">Ascensor → Piso 1</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'consulta') {
    const videos = state.anatomia.videos || [];
    const cur = videos[state.anatVideoIdx] || videos[0];
    overlay.innerHTML = `
      <div class="consulta-screen">
        ${cur ? `<video id="consulta-video" autoplay muted loop playsinline src="${escapeHtml(cur.ruta)}"></video><span class="consulta-caption">${escapeHtml(cur.titulo)} (${state.anatVideoIdx + 1}/${videos.length})</span>` : ''}
      </div>
      <div class="consulta-btn-row">
        <button type="button" class="consulta-mini-btn" data-consulta-step="-1" title="Animación anterior">◀</button>
        <button type="button" class="consulta-mini-btn" data-consulta-step="1" title="Animación siguiente">▶</button>
        <button type="button" class="consulta-mini-btn" data-consulta-action="picker" title="Elegir entre las 63 animaciones">63</button>
        <button type="button" class="consulta-mini-btn" data-consulta-action="zoom" title="Ampliar animación">⤢</button>
      </div>
      <button type="button" class="hotspot hotspot-active" style="left:47%;top:72%;width:41%;height:22%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín de Sistemas">
        <span class="hotspot-tip">Maletín de Sistemas</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:25%;top:14%;width:19%;height:29%;" data-anat-go="cuerpo" data-anat-sfx="maletin" aria-label="Ver Cuerpo Humano">
        <span class="hotspot-tip">Cuerpo Humano</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:79%;top:10%;width:21%;height:66%;" data-anat-go="pasillo1" data-anat-sfx="puerta" aria-label="Salir al Pasillo Piso 1">
        <span class="hotspot-tip">SALIDA</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'biblioteca') {
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:7%;top:45%;width:20%;height:50%;" data-anat-modal="diccionario" aria-label="Abrir Diccionario de 83 términos">
        <span class="hotspot-tip">Diccionario (83)</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:38%;top:55%;width:23%;height:13%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín de Sistemas">
        <span class="hotspot-tip">Maletín de Sistemas</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:73%;top:26%;width:27%;height:25%;" data-anat-modal="actividades" aria-label="Abrir Actividades escolares">
        <span class="hotspot-tip">Actividades</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:73%;top:70%;width:22%;height:22%;" data-anat-go="puzzle" data-anat-sfx="click" aria-label="Jugar Puzzle de Órganos">
        <span class="hotspot-tip">PUZZLE</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:2%;width:7.5%;height:95%;" data-anat-go="pasillo1" data-anat-sfx="puerta" aria-label="Volver al Pasillo Piso 1">
        <span class="hotspot-tip">SALIDA</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'puzzle') {
    const org = state.puzzleOrgan;
    const isWon = state.puzzlePlaced.length === 16 && state.puzzlePlaced.every(Boolean);
    const doneCount = state.puzzlePlaced.filter(Boolean).length;
    const bgCss = (idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      return `background-image:url('${org.ruta}');background-position:${(col * 100) / 3}% ${(row * 100) / 3}%;`;
    };
    overlay.innerHTML = `
      ${!isWon && org ? `
        <div class="puzzle-tray">
          ${state.puzzleTrayOrder.map((pieceIdx) => `
            <button
              type="button"
              class="puzzle-piece-btn ${state.puzzleSelected === pieceIdx ? 'is-selected' : ''} ${state.puzzlePlaced[pieceIdx] ? 'is-used' : ''}"
              style="${bgCss(pieceIdx)}"
              data-puzzle-pick="${pieceIdx}"
              aria-label="Pieza ${pieceIdx + 1}"
            ></button>
          `).join('')}
        </div>
      ` : ''}
      <div class="puzzle-board">
        ${state.puzzleShowGuide && !isWon && org ? `<img class="puzzle-ghost" src="${escapeHtml(org.ruta)}" alt="">` : ''}
        ${[...Array(16).keys()].map((slotIdx) => `
          <button
            type="button"
            class="puzzle-slot ${state.puzzlePlaced[slotIdx] ? 'is-filled' : ''}"
            style="${state.puzzlePlaced[slotIdx] && org ? bgCss(slotIdx) : ''}"
            data-puzzle-slot="${slotIdx}"
            aria-label="Casilla ${slotIdx + 1}"
          ></button>
        `).join('')}
      </div>
      <button type="button" class="hotspot hotspot-active" style="left:4%;top:56%;width:15%;height:20%;" data-anat-go="biblioteca" data-anat-sfx="puerta" aria-label="Salir a Biblioteca">
        <span class="hotspot-tip">SALIDA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:23.5%;top:54%;width:16.5%;height:21%;" data-puzzle-action="new" aria-label="Nuevo Puzzle">
        <span class="hotspot-tip">Nuevo Puzzle</span>
      </button>
      <div class="puzzle-info-box">
        <strong>${org ? escapeHtml(org.nombre) : 'Puzzle'} · ${doneCount}/16</strong>
        <span>${escapeHtml(state.puzzleMsg)}</span>
        <button type="button" class="win95-btn win95-btn-xs" data-puzzle-action="guide">${state.puzzleShowGuide ? 'Ocultar guía' : 'Ver guía'}</button>
      </div>
    `;
    return;
  }

  if (state.anatScene === 'scanner') {
    const org = state.scannerOrgan;
    const word = state.scannerWord || '';
    const uniqueLetters = [...new Set([...word].filter((c) => c !== ' '))];
    const hitCount = uniqueLetters.filter((c) => state.scannerGuessed.includes(c)).length;
    const openTiles = state.scannerSolved
      ? 9
      : Math.min(9, Math.round((hitCount / Math.max(1, uniqueLetters.length)) * 7) + (3 - state.scannerPistas) * 2);
    const displayWord = [...word]
      .map((ch) => (ch === ' ' ? '  ' : (state.scannerSolved || state.scannerGuessed.includes(ch) ? ch : '_')))
      .join(' ');
    const usedSet = new Set(state.scannerGuessed);

    overlay.innerHTML = `
      <div class="scanner-screen">
        ${org ? `<img src="${escapeHtml(org.ruta)}" alt="Órgano oculto">` : ''}
        <div class="scanner-curtain">
          ${[...Array(9).keys()].map((i) => `<div class="scanner-tile ${i < openTiles ? 'is-open' : ''}"></div>`).join('')}
        </div>
      </div>
      <button type="button" class="scanner-pistas-btn" data-scanner-action="pista" ${state.scannerPistas <= 0 || state.scannerSolved ? 'disabled' : ''}>
        🔍 ${state.scannerPistas}/3
      </button>
      <div class="scanner-counter-box" style="left:59%;top:30%;width:15.8%;height:10.8%;">🕯️ ${state.scannerVidas}/5</div>
      <div class="scanner-counter-box" style="left:60.6%;top:50.2%;width:13.8%;height:9.6%;">${state.scannerPuntaje}</div>
      <div class="scanner-msg-banner">${escapeHtml(state.scannerMsg)}</div>
      <div class="scanner-word-bar">${escapeHtml(displayWord)}</div>
      <div class="scanner-kbd">
        ${SCANNER_ALPHABET.map((l) => {
          const used = usedSet.has(l);
          const cls = used ? (word.includes(l) ? 'is-hit' : 'is-miss') : '';
          return `<button type="button" class="scanner-key ${cls}" data-scanner-key="${l}" ${used || state.scannerSolved ? 'disabled' : ''} aria-label="Letra ${l}"></button>`;
        }).join('')}
      </div>
      <button type="button" class="hotspot hotspot-active" style="left:60.5%;top:86.2%;width:14.2%;height:10.5%;" data-scanner-action="new" aria-label="Nuevo juego">
        <span class="hotspot-tip">Nuevo</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:56.8%;top:0%;width:19.5%;height:6.8%;" data-anat-go="pasillo2" data-anat-sfx="puerta" aria-label="Salir al Pasillo Piso 2">
        <span class="hotspot-tip">SALIDA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:78.5%;top:80.5%;width:21.5%;height:19.5%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín de Sistemas">
        <span class="hotspot-tip">Maletín</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'sala1') {
    overlay.innerHTML = `
      <button type="button" class="sala1-mode-btn ${state.memoriaMode === 'foto-foto' ? 'is-active' : ''}" style="left:58%;top:3%;width:34%;height:10%;" data-sala1-mode="foto-foto" aria-label="Modo Foto-Foto"></button>
      <button type="button" class="sala1-mode-btn ${state.memoriaMode === 'foto-texto' ? 'is-active' : ''}" style="left:58%;top:13.5%;width:34%;height:10%;" data-sala1-mode="foto-texto" aria-label="Modo Foto-Texto"></button>
      <button type="button" class="sala1-mode-btn ${state.memoriaMode === 'texto-texto' ? 'is-active' : ''}" style="left:58%;top:24%;width:34%;height:10%;" data-sala1-mode="texto-texto" aria-label="Modo Texto-Texto"></button>
      ${[1, 2, 3, 4, 5].map((lvl, idx) => `
        <button
          type="button"
          class="hotspot hotspot-active"
          style="left:${9 + idx * 10.6}%;top:58%;width:10%;height:29%;"
          data-sala1-start="${lvl}"
          aria-label="Jugar Memoria Nivel ${lvl}"
        >
          <span class="hotspot-tip">Nivel ${lvl}</span>
        </button>
      `).join('')}
      <button type="button" class="hotspot hotspot-active" style="left:73%;top:44%;width:20%;height:11.5%;" data-anat-go="pasillo2" data-anat-sfx="puerta" aria-label="Salir al Pasillo Piso 2">
        <span class="hotspot-tip">SALIDA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:74%;top:75%;width:19%;height:13%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín">
        <span class="hotspot-tip">Maletín</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'memoria') {
    const cards = state.memoriaCards;
    const matchedPairs = cards.filter((c) => c.matched).length / 2;
    const totalPairs = cards.length / 2;
    const allWon = totalPairs > 0 && matchedPairs === totalPairs;
    const gridClass = cards.length <= 8 ? 'memoria-board cols-4-rows-2' : 'memoria-board';

    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:2%;top:2.5%;width:18%;height:10.5%;" data-anat-go="sala1" data-anat-sfx="puerta" aria-label="Salir a Sala 1">
        <span class="hotspot-tip">SALIDA</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:54.5%;top:2.5%;width:14%;height:10.5%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín">
        <span class="hotspot-tip">Maletín</span>
      </button>
      <div class="memoria-clock">${matchedPairs}/${totalPairs}</div>
      <div class="${gridClass}">
        ${cards.map((card, idx) => {
          const isOpen = card.matched || state.memoriaFlipped.includes(idx);
          return `
            <button
              type="button"
              class="mem-card ${isOpen ? 'is-open' : ''} ${card.matched ? 'is-matched' : ''}"
              data-mem-flip="${idx}"
              ${card.matched ? 'disabled' : ''}
              aria-label="Carta ${idx + 1}"
            >
              ${isOpen
                ? (card.kind === 'photo'
                    ? `<img src="${escapeHtml(card.ruta)}" alt="${escapeHtml(card.label)}">`
                    : `<span class="mem-txt">${escapeHtml(card.label)}</span>`)
                : `<span class="mem-back">?</span>`
              }
            </button>
          `;
        }).join('')}
      </div>
      ${allWon ? `
        <div class="memoria-win-banner">
          <strong>¡Felicitaciones! Completaste Memoria (${state.memoriaMoves} intentos)</strong>
          <div style="margin-top:6px;display:flex;justify-content:center;gap:6px">
            <button type="button" class="win95-btn win95-btn-xs" data-mem-restart="1">Jugar otra vez</button>
            <button type="button" class="win95-btn win95-btn-xs" data-anat-go="sala1" data-anat-sfx="puerta">Salir a Sala 1</button>
          </div>
        </div>
      ` : ''}
    `;
    return;
  }

  if (state.anatScene === 'rayosx') {
    const org = state.anatRayosxOrgan;
    overlay.innerHTML = `
      <div class="rayosx-screen">
        ${org ? `<img src="${escapeHtml(org.ruta)}" alt="${escapeHtml(org.nombre)}"><div class="rayosx-organ-name">${escapeHtml(org.nombre)}</div>` : ''}
        <div class="rayosx-feedback">${escapeHtml(state.anatRayosxMsg)}</div>
      </div>
      <button type="button" class="hotspot hotspot-active" style="left:2.5%;top:2%;width:16.5%;height:32%;" data-rayosx-answer="Urinario" aria-label="Responder Sistema Urinario"></button>
      <button type="button" class="hotspot hotspot-active" style="left:2.5%;top:35.5%;width:16.5%;height:33%;" data-rayosx-answer="Circulatorio" aria-label="Responder Sistema Circulatorio"></button>
      <button type="button" class="hotspot hotspot-active" style="left:64%;top:2%;width:16.5%;height:32%;" data-rayosx-answer="Digestivo" aria-label="Responder Sistema Digestivo"></button>
      <button type="button" class="hotspot hotspot-active" style="left:64%;top:35.5%;width:16.5%;height:33%;" data-rayosx-answer="Respiratorio" aria-label="Responder Sistema Respiratorio"></button>
      <div class="rayosx-lcd" style="left:31.5%;top:71.2%;width:9%;height:7%;">${state.anatRayosxVidas}</div>
      <div class="rayosx-lcd" style="left:50.8%;top:71.2%;width:9.5%;height:7%;">${state.anatRayosxPuntaje}</div>
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:71%;width:25.5%;height:16%;" data-anat-go="mapa" data-anat-sfx="maletin" aria-label="Abrir Maletín de Sistemas">
        <span class="hotspot-tip">Maletín</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:66%;top:74%;width:19%;height:11.5%;" data-anat-go="pasillo2" data-anat-sfx="puerta" aria-label="Salir al Pasillo Piso 2">
        <span class="hotspot-tip">SALIDA</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'mapa') {
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:27%;top:6.5%;width:66%;height:9.5%;" data-anat-go="circulatorio" data-anat-sfx="click" aria-label="Sistema Circulatorio">
        <span class="hotspot-tip">Circulatorio</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:27%;top:16.5%;width:66%;height:12.5%;" data-anat-go="urinario" data-anat-sfx="click" aria-label="Sistema Urinario">
        <span class="hotspot-tip">Urinario</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:27%;top:29.5%;width:66%;height:23%;" data-anat-go="digestivo" data-anat-sfx="click" aria-label="Sistema Digestivo">
        <span class="hotspot-tip">Digestivo</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:27%;top:53%;width:66%;height:19.5%;" data-anat-go="respiratorio" data-anat-sfx="click" aria-label="Sistema Respiratorio">
        <span class="hotspot-tip">Respiratorio</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:6%;top:5%;width:20%;height:18%;" data-anat-go="cuerpo" data-anat-sfx="click" aria-label="Ver Cuerpo Humano">
        <span class="hotspot-tip">Cuerpo Humano</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:43%;top:92%;width:14%;height:8%;" data-anat-go="${escapeHtml(state.anatReturnScene)}" data-anat-sfx="maletin" aria-label="Cerrar Maletín">
        <span class="hotspot-tip">Cerrar</span>
      </button>
    `;
    return;
  }

  if (state.anatScene === 'cuerpo') {
    const fotos = state.anatomia.ui?.fotos || [];
    const sysCards = [
      { key: 'circulatorio', nombre: 'Circulatorio', foto: fotos.find((f) => f.id === 'circula') },
      { key: 'digestivo', nombre: 'Digestivo', foto: fotos.find((f) => f.id === 'digesti') },
      { key: 'respiratorio', nombre: 'Respiratorio', foto: fotos.find((f) => f.id === 'respira') },
      { key: 'urinario', nombre: 'Urinario', foto: fotos.find((f) => f.id === 'urinario') }
    ];
    overlay.innerHTML = `
      <div class="cuerpo-grid">
        ${sysCards.map((sc) => `
          <button type="button" class="cuerpo-card-btn" data-anat-go="${sc.key}" data-anat-sfx="click">
            ${sc.foto ? `<img src="${escapeHtml(sc.foto.ruta)}" alt="${escapeHtml(sc.nombre)}">` : ''}
            <span>${escapeHtml(sc.nombre)}</span>
          </button>
        `).join('')}
      </div>
      <div class="maletin-btn-row" style="left:7%;width:40%;">
        <button type="button" class="maletin-slot-btn" data-anat-go="mapa" data-anat-sfx="click">Mapa</button>
        <button type="button" class="maletin-slot-btn is-active" data-anat-go="cuerpo">Cuerpo</button>
        <button type="button" class="maletin-slot-btn" data-anat-modal="diccionario">Dic.</button>
        <button type="button" class="maletin-slot-btn" data-anat-go="${escapeHtml(state.anatReturnScene)}" data-anat-sfx="maletin">Salir</button>
      </div>
      <button type="button" class="hotspot hotspot-active" style="left:43%;top:92%;width:14%;height:8%;" data-anat-go="${escapeHtml(state.anatReturnScene)}" data-anat-sfx="maletin" aria-label="Cerrar Maletín">
        <span class="hotspot-tip">Cerrar</span>
      </button>
    `;
    return;
  }

  // Pantallas de cada uno de los 4 sistemas (c0149, c0901, c1297, c1705)
  const sistema = meta.sistema;
  const sysFotos = (state.anatomia.ui?.fotos || []).filter((f) => f.sistema === sistema);
  const selected = sysFotos.find((f) => f.id === state.anatMaletinOrganId) || sysFotos[0] || null;
  if (selected) state.anatMaletinOrganId = selected.id;
  const relVideo = selected ? findOrganVideo(selected.nombre, sistema) : null;
  const defText = selected ? findOrganDefinition(selected.nombre) : '';

  overlay.innerHTML = `
    <div class="maletin-left-pane">
      ${state.anatMaletinMode === 'video' && relVideo
        ? `<video controls autoplay loop playsinline src="${escapeHtml(relVideo.ruta)}"></video><div class="maletin-left-caption">🎬 ${escapeHtml(relVideo.titulo)}</div>`
        : (selected ? `<img src="${escapeHtml(selected.ruta)}" alt="${escapeHtml(selected.nombre)}"><div class="maletin-left-caption">${escapeHtml(selected.nombre)}</div>` : '')
      }
    </div>
    <div class="maletin-right-pane">
      <div class="maletin-organ-chips">
        ${sysFotos.map((f) => `
          <button type="button" class="maletin-chip ${selected && selected.id === f.id ? 'is-active' : ''}" data-maletin-organ="${escapeHtml(f.id)}">
            ${escapeHtml(f.nombre)}
          </button>
        `).join('')}
      </div>
      <div class="maletin-def-box">${escapeHtml(defText)}</div>
    </div>
    <div class="maletin-btn-row" style="left:7%;width:40.4%;">
      <button type="button" class="maletin-slot-btn" data-anat-go="mapa" data-anat-sfx="click">Mapa</button>
      <button type="button" class="maletin-slot-btn" data-anat-go="cuerpo" data-anat-sfx="click">Cuerpo</button>
      <button type="button" class="maletin-slot-btn ${state.anatMaletinMode === 'foto' ? 'is-active' : ''}" data-maletin-mode="foto">Foto</button>
      <button type="button" class="maletin-slot-btn ${state.anatMaletinMode === 'video' ? 'is-active' : ''}" data-maletin-mode="video">Video</button>
    </div>
    <div class="maletin-btn-row" style="left:51.8%;width:40.4%;">
      <button type="button" class="maletin-slot-btn ${state.anatScene === 'digestivo' ? 'is-active' : ''}" data-anat-go="digestivo" data-anat-sfx="click">Dig.</button>
      <button type="button" class="maletin-slot-btn ${state.anatScene === 'urinario' ? 'is-active' : ''}" data-anat-go="urinario" data-anat-sfx="click">Uri.</button>
      <button type="button" class="maletin-slot-btn ${state.anatScene === 'respiratorio' ? 'is-active' : ''}" data-anat-go="respiratorio" data-anat-sfx="click">Res.</button>
      <button type="button" class="maletin-slot-btn ${state.anatScene === 'circulatorio' ? 'is-active' : ''}" data-anat-go="circulatorio" data-anat-sfx="click">Cir.</button>
    </div>
    <button type="button" class="hotspot hotspot-active" style="left:43%;top:92%;width:14%;height:8%;" data-anat-go="${escapeHtml(state.anatReturnScene)}" data-anat-sfx="maletin" aria-label="Cerrar Maletín">
      <span class="hotspot-tip">Cerrar</span>
    </button>
  `;
}

/* === VISOR POINT-AND-CLICK DE LOS 6 CUENTOS (#cuento) === */
function getActiveCuento() {
  const list = state.cuentosData?.cuentos || [];
  return list.find((c) => c.id === state.cuentoActivoId) || list[0] || null;
}

function openCuentoReader(cuentoId) {
  const list = state.cuentosData?.cuentos || [];
  const found = list.find((c) => c.id === cuentoId);
  if (!found || !found.pantallas || found.pantallas.length === 0) {
    const meta = CUENTOS_CATALOGO.find((x) => x.id === cuentoId);
    if (meta) openCuentoModal(meta);
    return;
  }
  state.cuentoActivoId = found.id;
  state.cuentoPageIdx = 0;
  state.cuentoAudioIdx = 0;
  state.cuentoShowText = found.textos && found.textos.length > 0 && found.pantallas.length <= 10;
  setRoute('cuento', true);
  if (found.audios && found.audios.length > 0) {
    playAudioUrl(found.audios[0].ruta, `cuento_${found.id}_0`);
  }
}

function renderCuentoReader() {
  const c = getActiveCuento();
  if (!c) return;
  const pages = c.pantallas || [];
  const page = pages[state.cuentoPageIdx] || pages[0];
  const imgEl = document.getElementById('cuento-page-img');
  const statusEl = document.getElementById('cuento-status');
  const txtEl = document.getElementById('cuento-text-overlay');
  const audBtn = document.getElementById('btn-cuento-audio');
  const txtBtn = document.getElementById('btn-cuento-text');

  if (page && imgEl) {
    imgEl.src = page.ruta;
    imgEl.alt = `${c.titulo} — Página ${state.cuentoPageIdx + 1}`;
  }
  if (statusEl) {
    statusEl.textContent = `${c.titulo} · Pág. ${state.cuentoPageIdx + 1}/${pages.length}`;
  }

  const textos = c.textos || [];
  if (txtEl && txtBtn) {
    txtBtn.disabled = textos.length === 0;
    if (state.cuentoShowText && textos.length > 0) {
      const tIdx = Math.min(state.cuentoPageIdx, textos.length - 1);
      txtEl.textContent = textos[tIdx].texto;
      txtEl.hidden = false;
      txtBtn.textContent = 'Ocultar texto';
    } else {
      txtEl.hidden = true;
      txtBtn.textContent = textos.length > 0 ? 'Ver texto' : 'Sin texto';
    }
  }

  if (audBtn) {
    const audCount = (c.audios || []).length;
    audBtn.disabled = audCount === 0;
    audBtn.textContent = audCount > 0 ? `🔊 Audio (${audCount})` : '🔇 Sin audio';
  }
}

function stepCuentoPage(delta) {
  const c = getActiveCuento();
  if (!c || !c.pantallas?.length) return;
  stopAllMedia();
  const len = c.pantallas.length;
  state.cuentoPageIdx = (state.cuentoPageIdx + delta + len) % len;
  renderCuentoReader();
  const clickAud = (c.audios || []).find((a) => /hoja|click/i.test(a.ruta)) || (c.audios || [])[0];
  if (clickAud) playAudioUrl(clickAud.ruta, `cuento_turn_${c.id}`);
}

function playNextCuentoAudio() {
  const c = getActiveCuento();
  const audios = c?.audios || [];
  if (audios.length === 0) return;
  const aud = audios[state.cuentoAudioIdx % audios.length];
  state.cuentoAudioIdx = (state.cuentoAudioIdx + 1) % audios.length;
  playAudioUrl(aud.ruta, `cuento_aud_${c.id}_${aud.ruta}`);
}

/* === TALLER DE CREAR CARA Y DIBUJADOR (DIBUJA.DIR 512x384) === */
const FACE_STAMPS = [
  { id: 'face_eyes1', nombre: 'Ojos', emoji: '👀', kind: 'face' },
  { id: 'face_eyes2', nombre: 'Lentes', emoji: '👓', kind: 'face' },
  { id: 'face_nose', nombre: 'Nariz', emoji: '👃', kind: 'face' },
  { id: 'face_smile', nombre: 'Sonrisa', emoji: '👄', kind: 'face' },
  { id: 'face_mustache', nombre: 'Bigote', emoji: '🥸', kind: 'face' },
  { id: 'face_hair1', nombre: 'Pelo rizado', emoji: '🦱', kind: 'face' },
  { id: 'face_hair2', nombre: 'Sombrero', emoji: '🎩', kind: 'face' },
  { id: 'face_ear', nombre: 'Orejas', emoji: '👂', kind: 'face' }
];

const stampImgCache = new Map();
const dibujoDrawState = { active: false, startX: 0, startY: 0, snapshot: null };

function getAllDibujoStamps() {
  const dirStamps = (state.anatomia?.ui?.stamps || []).map((s) => ({ ...s, kind: 'img' }));
  return [...FACE_STAMPS, ...dirStamps];
}

function pushDibujoUndo() {
  const canvas = document.getElementById('dibujo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  state.dibujoUndoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  if (state.dibujoUndoStack.length > 15) state.dibujoUndoStack.shift();
}

function drawFaceTemplate() {
  const canvas = document.getElementById('dibujo-canvas');
  if (!canvas) return;
  pushDibujoUndo();
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2 + 8;
  // Cuello y hombros
  ctx.fillStyle = '#ffe0bd';
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(cx - 24, cy + 72, 48, 42);
  ctx.fill();
  ctx.stroke();
  // Orejas base
  ctx.beginPath();
  ctx.ellipse(cx - 76, cy + 4, 14, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 76, cy + 4, 14, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Rostro ovalado
  ctx.beginPath();
  ctx.ellipse(cx, cy, 74, 92, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  playAnatSfx('click');
}

function initDibujoCanvasIfNeeded() {
  const canvas = document.getElementById('dibujo-canvas');
  if (!canvas || state.dibujoInitialized) return;
  state.dibujoInitialized = true;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawFaceTemplate();
  state.dibujoUndoStack = [];
  bindDibujoCanvasEvents(canvas);
}

function drawFacePartOnCanvas(ctx, stampId, x, y, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stampId === 'face_eyes1') {
    [-26, 26].forEach((dx) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(x + dx, y, 13, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x + dx, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // Ceja
      ctx.beginPath();
      ctx.moveTo(x + dx - 14, y - 16);
      ctx.quadraticCurveTo(x + dx, y - 22, x + dx + 14, y - 15);
      ctx.stroke();
    });
  } else if (stampId === 'face_eyes2') {
    ctx.strokeRect(x - 42, y - 12, 34, 24);
    ctx.strokeRect(x + 8, y - 12, 34, 24);
    ctx.beginPath();
    ctx.moveTo(x - 8, y);
    ctx.lineTo(x + 8, y);
    ctx.stroke();
  } else if (stampId === 'face_nose') {
    ctx.beginPath();
    ctx.moveTo(x, y - 16);
    ctx.lineTo(x - 9, y + 10);
    ctx.quadraticCurveTo(x, y + 16, x + 9, y + 10);
    ctx.stroke();
  } else if (stampId === 'face_smile') {
    ctx.beginPath();
    ctx.arc(x, y - 6, 26, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (stampId === 'face_mustache') {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 14, y - 14, x - 34, y - 2, x - 36, y + 8);
    ctx.bezierCurveTo(x - 20, y + 10, x - 8, y + 6, x, y + 2);
    ctx.bezierCurveTo(x + 8, y + 6, x + 20, y + 10, x + 36, y + 8);
    ctx.bezierCurveTo(x + 34, y - 2, x + 14, y - 14, x, y);
    ctx.fill();
  } else if (stampId === 'face_hair1') {
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(x + i * 20, y + Math.abs(i) * 5, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (stampId === 'face_hair2') {
    ctx.fillRect(x - 56, y + 4, 112, 10);
    ctx.fillRect(x - 38, y - 42, 76, 48);
  } else if (stampId === 'face_ear') {
    ctx.beginPath();
    ctx.arc(x, y, 14, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
  }
  ctx.restore();
}

function stampOnCanvas(canvas, x, y) {
  const ctx = canvas.getContext('2d');
  const stamps = getAllDibujoStamps();
  const s = stamps.find((item) => item.id === state.dibujoSelectedStampId) || stamps[0];
  if (!s) return;
  pushDibujoUndo();
  if (s.kind === 'face') {
    drawFacePartOnCanvas(ctx, s.id, x, y, state.dibujoColor);
    playAnatSfx('click');
    return;
  }
  let img = stampImgCache.get(s.ruta);
  const drawIt = (loadedImg) => {
    const w = 110;
    const h = Math.round((loadedImg.height / Math.max(1, loadedImg.width)) * w);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(loadedImg, x - w / 2, y - h / 2, w, h);
    ctx.restore();
    playAnatSfx('click');
  };
  if (img && img.complete) {
    drawIt(img);
  } else {
    img = new Image();
    img.onload = () => drawIt(img);
    img.src = s.ruta;
    stampImgCache.set(s.ruta, img);
  }
}

function getCanvasCoords(canvas, evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((evt.clientX - rect.left) / rect.width) * canvas.width,
    y: ((evt.clientY - rect.top) / rect.height) * canvas.height
  };
}

function bindDibujoCanvasEvents(canvas) {
  const ctx = canvas.getContext('2d');

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCanvasCoords(canvas, e);

    if (state.dibujoTool === 'stamp') {
      stampOnCanvas(canvas, x, y);
      return;
    }
    if (state.dibujoTool === 'face') {
      drawFaceTemplate();
      return;
    }

    pushDibujoUndo();
    dibujoDrawState.active = true;
    dibujoDrawState.startX = x;
    dibujoDrawState.startY = y;
    dibujoDrawState.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);

    if (['pencil', 'brush', 'eraser'].includes(state.dibujoTool)) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = state.dibujoTool === 'eraser' ? '#ffffff' : state.dibujoColor;
      ctx.lineWidth = state.dibujoTool === 'pencil' ? 2.5 : state.dibujoTool === 'brush' ? 9 : 16;
      ctx.lineTo(x + 0.1, y + 0.1);
      ctx.stroke();
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dibujoDrawState.active) return;
    e.preventDefault();
    const { x, y } = getCanvasCoords(canvas, e);

    if (['pencil', 'brush', 'eraser'].includes(state.dibujoTool)) {
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (dibujoDrawState.snapshot) {
      ctx.putImageData(dibujoDrawState.snapshot, 0, 0);
      ctx.strokeStyle = state.dibujoColor;
      ctx.lineWidth = 3;
      if (state.dibujoTool === 'line') {
        ctx.beginPath();
        ctx.moveTo(dibujoDrawState.startX, dibujoDrawState.startY);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (state.dibujoTool === 'rect') {
        ctx.strokeRect(
          dibujoDrawState.startX,
          dibujoDrawState.startY,
          x - dibujoDrawState.startX,
          y - dibujoDrawState.startY
        );
      } else if (state.dibujoTool === 'oval') {
        const cx = (dibujoDrawState.startX + x) / 2;
        const cy = (dibujoDrawState.startY + y) / 2;
        const rx = Math.abs(x - dibujoDrawState.startX) / 2;
        const ry = Math.abs(y - dibujoDrawState.startY) / 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  });

  const endDraw = () => {
    dibujoDrawState.active = false;
    dibujoDrawState.snapshot = null;
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
}

function renderDibujoTray() {
  const tray = document.getElementById('dibujo-tray');
  const label = document.getElementById('dibujo-tool-label');
  const preview = document.getElementById('dibujo-stamp-preview');
  if (!tray) return;

  const toolNames = {
    face: 'Cara',
    eraser: 'Goma',
    rect: 'Cuadro',
    oval: 'Óvalo',
    brush: 'Brocha',
    line: 'Línea',
    stamp: 'Sello',
    pencil: 'Lápiz'
  };
  if (label) label.textContent = toolNames[state.dibujoTool] || 'Sello';

  document.querySelectorAll('[data-dtool]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.dtool === state.dibujoTool);
  });
  document.querySelectorAll('[data-dcolor]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.dcolor === state.dibujoColor);
  });

  const allStamps = getAllDibujoStamps();
  const totalPages = Math.max(1, Math.ceil(allStamps.length / 4));
  state.dibujoStampPage = ((state.dibujoStampPage % totalPages) + totalPages) % totalPages;
  const slice = allStamps.slice(state.dibujoStampPage * 4, state.dibujoStampPage * 4 + 4);

  const selected = allStamps.find((s) => s.id === state.dibujoSelectedStampId);
  if (preview && selected) {
    preview.textContent = selected.emoji || '🖼️';
  }

  tray.innerHTML = slice
    .map(
      (s) => `
      <button type="button" class="dibujo-stamp-btn ${s.id === state.dibujoSelectedStampId ? 'is-active' : ''}" data-dstamp="${escapeHtml(s.id)}">
        ${s.kind === 'img'
          ? `<img src="${escapeHtml(s.ruta)}" alt="${escapeHtml(s.nombre)}">`
          : `<span class="stamp-emoji">${s.emoji}</span>`
        }
        <small>${escapeHtml(s.nombre)}</small>
      </button>
    `
    )
    .join('');
}

/* === EL CORREO (#correo) Y CENTRO CULTURAL (#cultural) === */
function loadCorreoSent() {
  try {
    const raw = localStorage.getItem(STORAGE_CORREO_SENT);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCorreoSent(list) {
  try {
    localStorage.setItem(STORAGE_CORREO_SENT, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

function loadGaleriaDibujos() {
  try {
    const raw = localStorage.getItem(STORAGE_GALERIA);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDibujoToGaleria(dataUrl) {
  const list = loadGaleriaDibujos();
  const item = {
    id: `dib_${Date.now()}`,
    fecha: new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    dataUrl
  };
  list.unshift(item);
  try {
    localStorage.setItem(STORAGE_GALERIA, JSON.stringify(list.slice(0, 12)));
    return true;
  } catch {
    return false;
  }
}

function deleteDibujoFromGaleria(id) {
  const next = loadGaleriaDibujos().filter((d) => d.id !== id);
  try {
    localStorage.setItem(STORAGE_GALERIA, JSON.stringify(next));
  } catch {
    // ignore
  }
}

function renderCorreoScene() {
  const imgEl = document.getElementById('correo-scene-img');
  const overlay = document.getElementById('correo-overlay');
  const statusEl = document.getElementById('correo-status');
  const inboxBtn = document.getElementById('btn-correo-inbox');
  const sentBtn = document.getElementById('btn-correo-sent');
  if (!imgEl || !overlay) return;

  const sent = loadCorreoSent();
  if (inboxBtn) inboxBtn.textContent = `Entrada (${CORREO_INBOX_INICIAL.length})`;
  if (sentBtn) sentBtn.textContent = `Enviados (${sent.length})`;

  if (state.correoView === 'hall') {
    imgEl.src = 'assets/plaza_ui/exe_recursos/plaza_exe_ne_r24_512x384.png';
    imgEl.alt = 'Interior del Correo de La Plaza';
    statusEl.textContent = 'Correo · Casillas';
    overlay.innerHTML = `
      <button type="button" class="hotspot hotspot-active" style="left:1%;top:18%;width:32%;height:69%;" data-correo-view="inbox" aria-label="Abrir Bandeja de Entrada">
        <span class="hotspot-tip">Bandeja de Entrada (${CORREO_INBOX_INICIAL.length})</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:33%;top:34%;width:18%;height:48%;" data-correo-view="compose" aria-label="Redactar postal o carta">
        <span class="hotspot-tip">✉ Redactar Carta</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:69%;top:18%;width:30%;height:69%;" data-correo-view="sent" aria-label="Abrir Enviados">
        <span class="hotspot-tip">Enviados (${sent.length})</span>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:51%;top:22%;width:16%;height:42%;" data-route="plaza" aria-label="Salir a La Plaza">
        <span class="hotspot-tip">SALIDA → La Plaza</span>
      </button>
      <button type="button" class="native-icon-btn" style="right:10px;bottom:10px;" data-route="plaza" title="Volver a La Plaza" aria-label="Volver a La Plaza">
        <img src="assets/plaza_ui/exe_recursos/plaza_exe_ne_r12_36x36.png" alt="Volver a La Plaza" width="36" height="36">
      </button>
    `;
    return;
  }

  // Subvistas sobre la hoja original de cartas (r28)
  imgEl.src = 'assets/plaza_ui/exe_recursos/plaza_exe_ne_r28_512x384.png';
  imgEl.alt = 'Hoja de Correo de La Plaza';

  if (state.correoView === 'read') {
    const source = state.correoSelectedBox === 'sent' ? sent : CORREO_INBOX_INICIAL;
    const msg = source.find((m) => m.id === state.correoSelectedId) || source[0];
    if (!msg) {
      state.correoView = state.correoSelectedBox;
      renderCorreoScene();
      return;
    }
    statusEl.textContent = `Correo · ${msg.asunto}`;
    overlay.innerHTML = `
      <div class="correo-header-bar">
        <span>${state.correoSelectedBox === 'sent' ? 'Carta enviada' : 'Carta recibida'}</span>
        <span>${escapeHtml(msg.fecha)}</span>
      </div>
      <div class="correo-sheet">
        <div class="correo-letter-card">
          <div class="correo-letter-top">
            <div>
              <div><strong>De:</strong> ${escapeHtml(msg.de || 'Tú (La Plaza)')}</div>
              <div><strong>Para:</strong> ${escapeHtml(msg.para || 'Comunidad de La Plaza')}</div>
              <div><strong>Asunto:</strong> ${escapeHtml(msg.asunto)}</div>
            </div>
            <div class="correo-big-stamp" aria-hidden="true">${escapeHtml(msg.estampilla || '💌')}</div>
          </div>
          <div style="white-space:pre-line">${escapeHtml(msg.cuerpo)}</div>
          <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="win95-btn win95-btn-xs" data-correo-view="${escapeHtml(state.correoSelectedBox)}">← Volver al listado</button>
            ${state.correoSelectedBox === 'sent'
              ? `<button type="button" class="win95-btn win95-btn-xs" data-correo-delete="${escapeHtml(msg.id)}">🗑 Borrar</button>`
              : `<button type="button" class="win95-btn win95-btn-xs" data-correo-view="compose">✉ Responder</button>`
            }
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (state.correoView === 'compose') {
    statusEl.textContent = 'Correo · Redactar Postal';
    overlay.innerHTML = `
      <div class="correo-header-bar">
        <span>Nueva Postal / Carta local</span>
        <span>Estampilla: ${escapeHtml(state.correoStamp)}</span>
      </div>
      <div class="correo-sheet">
        <form id="correo-compose-form" class="correo-form">
          <label class="correo-form-row">
            <span>Para:</span>
            <input type="text" id="correo-to" required maxlength="60" placeholder="Ej: Mi curso, Familia, Kiosco…">
          </label>
          <label class="correo-form-row">
            <span>Asunto:</span>
            <input type="text" id="correo-subject" required maxlength="80" placeholder="Ej: Saludos desde La Plaza">
          </label>
          <div class="correo-form-row">
            <span>Sello:</span>
            <div class="correo-stamps-bar">
              ${CORREO_STAMPS.map((st) => `
                <button type="button" class="correo-stamp-opt ${st === state.correoStamp ? 'is-active' : ''}" data-correo-stamp="${st}">${st}</button>
              `).join('')}
            </div>
          </div>
          <textarea id="correo-body" required maxlength="800" placeholder="Escribe aquí tu carta o postal…"></textarea>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end">
            <button type="button" class="win95-btn win95-btn-xs" data-correo-view="hall">Cancelar</button>
            <button type="submit" class="win95-btn win95-btn-xs" style="background:#f0c238">📮 Guardar en Enviados</button>
          </div>
        </form>
      </div>
    `;
    const form = document.getElementById('correo-compose-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const para = document.getElementById('correo-to').value.trim();
      const asunto = document.getElementById('correo-subject').value.trim();
      const cuerpo = document.getElementById('correo-body').value.trim();
      if (!para || !asunto || !cuerpo) return;
      const list = loadCorreoSent();
      const newMail = {
        id: `sent_${Date.now()}`,
        de: 'Tú (La Plaza)',
        para,
        asunto,
        cuerpo,
        estampilla: state.correoStamp,
        fecha: new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })
      };
      list.unshift(newMail);
      saveCorreoSent(list);
      playAnatSfx('click');
      showToast('Postal guardada en Enviados');
      state.correoView = 'sent';
      renderCorreoScene();
    });
    return;
  }

  // Listado de Entrada o Enviados
  const isSent = state.correoView === 'sent';
  const list = isSent ? sent : CORREO_INBOX_INICIAL;
  statusEl.textContent = isSent ? `Correo · Enviados (${list.length})` : `Correo · Entrada (${list.length})`;
  overlay.innerHTML = `
    <div class="correo-header-bar">
      <span>${isSent ? 'Bandeja de Enviados' : 'Bandeja de Entrada'}</span>
      <span>${list.length} mensaje(s)</span>
    </div>
    <div class="correo-sheet">
      ${list.length === 0
        ? `<div class="correo-letter-card"><p style="margin:0 0 8px">Aún no has guardado ninguna carta en Enviados.</p><button type="button" class="win95-btn win95-btn-xs" data-correo-view="compose">✉ Redactar primera postal</button></div>`
        : list.map((m) => `
            <button type="button" class="correo-mail-row" data-correo-open="${escapeHtml(m.id)}" data-correo-box="${isSent ? 'sent' : 'inbox'}">
              <span class="correo-mail-stamp">${escapeHtml(m.estampilla || '💌')}</span>
              <span class="correo-mail-meta">
                <strong>${escapeHtml(m.asunto)}</strong>
                <small>${isSent ? `Para: ${escapeHtml(m.para)}` : `De: ${escapeHtml(m.de)}`}</small>
              </span>
              <small>${escapeHtml(m.fecha)}</small>
            </button>
          `).join('')
      }
    </div>
  `;
}

function renderCulturalScene() {
  const imgEl = document.getElementById('cultural-scene-img');
  const overlay = document.getElementById('cultural-overlay');
  const statusEl = document.getElementById('cultural-status');
  if (!imgEl || !overlay) return;

  if (state.cultRoom === 'patio') {
    const dibCount = loadGaleriaDibujos().length;
    imgEl.src = 'assets/plaza_ui/exe_recursos/plaza_exe_ne_r6_512x384.png';
    imgEl.alt = 'Patio del Centro Cultural de La Plaza';
    statusEl.textContent = 'Centro Cultural · Patio';
    overlay.innerHTML = `
      <button type="button" class="cult-sign-btn" style="left:12%;top:15%;width:19%;height:20%;" data-cult-room="historia">
        <strong>Historia de La Plaza</strong>
        <small>1996–1997</small>
      </button>
      <button type="button" class="cult-sign-btn" style="left:47%;top:15%;width:19%;height:20%;" data-cult-room="galeria">
        <strong>Galería de Dibujos</strong>
        <small>${dibCount} creación(es)</small>
      </button>
      <button type="button" class="cult-sign-btn" style="left:81%;top:15%;width:18%;height:20%;" data-cult-room="saberes">
        <strong>Saberes y Curiosidades</strong>
        <small>6 fichas</small>
      </button>
      <button type="button" class="cult-sign-btn" style="left:49%;top:53%;width:18%;height:20%;" data-cult-room="efemerides">
        <strong>Efemérides y Agenda</strong>
        <small>Calendario Chile</small>
      </button>
      <button type="button" class="hotspot hotspot-active" style="left:0%;top:52%;width:9%;height:38%;" data-route="plaza" aria-label="Salir a La Plaza">
        <span class="hotspot-tip">SALIDA</span>
      </button>
      <button type="button" class="native-icon-btn" style="right:10px;bottom:10px;" data-route="plaza" title="Volver a La Plaza" aria-label="Volver a La Plaza">
        <img src="assets/plaza_ui/exe_recursos/plaza_exe_ne_r12_36x36.png" alt="Volver a La Plaza" width="36" height="36">
      </button>
    `;
    return;
  }

  // 4 salas sobre la pizarra original del Centro Cultural (r3)
  imgEl.src = 'assets/plaza_ui/exe_recursos/plaza_exe_ne_r3_512x384.png';
  imgEl.alt = 'Sala de Exposiciones del Centro Cultural';

  let title = '';
  let bodyHtml = '';

  if (state.cultRoom === 'historia') {
    title = 'Historia de La Plaza (1996–1997)';
    statusEl.textContent = 'Centro Cultural · Historia';
    bodyHtml = `
      <div class="cult-card" style="margin-bottom:6px">
        <strong>Red Enlaces — Ministerio de Educación de Chile</strong>
        <p><strong>La Plaza 2.2</strong> fue diseñada por el Instituto de Informática Educativa de la Universidad de La Frontera (Temuco) como interfaz escolar amigable para introducir la informática y las telecomunicaciones en escuelas y liceos de todo Chile.</p>
      </div>
      <div class="cult-grid-2">
        <div class="cult-card"><strong>Motor preservado</strong><p>Recursos nativos Win16 NE de <code>PLAZA.EXE</code> y proyectores <strong>Macromedia Director 4.0</strong> convertidos a formatos web modernos.</p></div>
        <div class="cult-card"><strong>6 Cuentos del Kiosco</strong><p>Cuentos ilustrados del CIE (PUC) con 66 pantallas, 138 textos originales y sus efectos de sonido.</p></div>
        <div class="cult-card"><strong>Centro de Anatomía</strong><p>Edificio de 2 pisos con 63 animaciones, 83 términos anatómicos y 4 minijuegos (Rayos X, Scanner, Puzzle y Memoria).</p></div>
        <div class="cult-card"><strong>Pueblo de la Prevención y Dibujo</strong><p>11 historias de seguridad (ACHS/UFRO), 126 láminas Color/B&amp;N, 78 audios, glosario de 49 términos y taller de dibujo.</p></div>
      </div>
    `;
  } else if (state.cultRoom === 'galeria') {
    const drawings = loadGaleriaDibujos();
    title = `Galería de Dibujos · Mis Creaciones (${drawings.length})`;
    statusEl.textContent = 'Centro Cultural · Galería';
    if (drawings.length === 0) {
      bodyHtml = `
        <div class="cult-card" style="text-align:center;padding:14px">
          <strong>Tu galería todavía está vacía</strong>
          <p style="margin:6px 0 10px">Crea una cara o un dibujo con los sellos originales en el Taller de Dibujo y pulsa <strong>★ Galería</strong> o <strong>Guardar</strong> para exponerlo aquí.</p>
          <button type="button" class="win95-btn win95-btn-xs" data-route="dibujo" style="background:#f0c238">🎨 Ir a Crear Cara / Dibujo</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center">
          <span>Haz clic en un dibujo para ampliarlo:</span>
          <button type="button" class="win95-btn win95-btn-xs" data-route="dibujo">🎨 Crear nuevo</button>
        </div>
        <div class="cult-gallery-grid">
          ${drawings.map((d, idx) => `
            <div class="cult-draw-card">
              <img src="${d.dataUrl}" alt="Mi creación ${idx + 1}" data-img-src="${d.dataUrl}" data-img-name="Mi Creación #${idx + 1} (${escapeHtml(d.fecha)})">
              <div class="cult-draw-card-foot">
                <span>${escapeHtml(d.fecha)}</span>
                <button type="button" class="win95-btn win95-btn-xs" data-cult-del-draw="${escapeHtml(d.id)}" title="Borrar dibujo">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  } else if (state.cultRoom === 'saberes') {
    title = 'Rincón de Saberes y Curiosidades';
    statusEl.textContent = 'Centro Cultural · Saberes';
    bodyHtml = `
      <div class="cult-grid-2">
        ${CULTURAL_SABERES.map((s) => `
          <article class="cult-card">
            <strong>${escapeHtml(s.titulo)}</strong>
            <p>${escapeHtml(s.texto)}</p>
          </article>
        `).join('')}
      </div>
    `;
  } else {
    title = 'Efemérides y Agenda Cultural de Chile';
    statusEl.textContent = 'Centro Cultural · Agenda';
    bodyHtml = CULTURAL_EFEMERIDES.map((ef) => `
      <div class="cult-agenda-row">
        <span class="cult-agenda-date">${escapeHtml(ef.fecha)}</span>
        <div><strong>${escapeHtml(ef.evento)}:</strong> ${escapeHtml(ef.detalle)}</div>
      </div>
    `).join('');
  }

  overlay.innerHTML = `
    <div class="cult-board-title">${escapeHtml(title)}</div>
    <div class="cult-board">${bodyHtml}</div>
    <button type="button" class="win95-btn win95-btn-xs pueblo-exit-btn" data-cult-room="patio">← Patio</button>
  `;
}

/* Eventos */
function bindEvents() {
  document.getElementById('btn-open-credits').addEventListener('click', openCreditsModal);
  document.getElementById('btn-plaza-credits').addEventListener('click', openCreditsModal);
  const cultCreditsBtn = document.getElementById('btn-cultural-credits');
  if (cultCreditsBtn) {
    cultCreditsBtn.addEventListener('click', () => {
      playAnatSfx('click');
      openCreditsModal();
    });
  }

  dialog.addEventListener('close', () => {
    stopAllMedia();
  });

  window.addEventListener('pagehide', stopAllMedia);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAllMedia();
  });

  const sfxBtn = document.getElementById('btn-anat-sfx');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      state.anatSfxEnabled = !state.anatSfxEnabled;
      if (!state.anatSfxEnabled) stopSfx();
      sfxBtn.textContent = state.anatSfxEnabled ? '🔊 SFX' : '🔇 SFX';
      sfxBtn.setAttribute('aria-pressed', String(state.anatSfxEnabled));
    });
  }

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '');
    if (VALID_ROUTES.includes(h) && h !== state.route) {
      setRoute(h, false);
    }
  });

  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-path]');
    if (copyBtn) {
      const ruta = copyBtn.dataset.copyPath;
      copyText(ruta)
        .then(() => {
          const prev = copyBtn.textContent;
          copyBtn.textContent = '¡Copiada!';
          setTimeout(() => { copyBtn.textContent = prev; }, 1600);
        })
        .catch(() => showToast(`Ruta: ${ruta}`));
      return;
    }

    const routeBtn = e.target.closest('[data-route]');
    if (routeBtn) {
      e.preventDefault();
      if (routeBtn.dataset.route === 'dibujo') {
        state.dibujoReturnRoute = state.route === 'anatomia' ? 'anatomia' : 'museo';
      }
      if (routeBtn.dataset.route === 'anatomia') {
        state.anatScene = 'fachada';
      }
      if (routeBtn.dataset.route === 'pueblo') {
        state.puebloView = 'pueblo';
      }
      if (routeBtn.dataset.route === 'correo') {
        state.correoView = 'hall';
      }
      if (routeBtn.dataset.route === 'cultural') {
        state.cultRoom = 'patio';
      }
      setRoute(routeBtn.dataset.route, true);
      return;
    }

    const correoViewBtn = e.target.closest('[data-correo-view]');
    if (correoViewBtn) {
      e.preventDefault();
      playAnatSfx('click');
      state.correoView = correoViewBtn.dataset.correoView;
      renderCorreoScene();
      return;
    }

    const correoOpenBtn = e.target.closest('[data-correo-open]');
    if (correoOpenBtn) {
      playAnatSfx('click');
      state.correoSelectedId = correoOpenBtn.dataset.correoOpen;
      state.correoSelectedBox = correoOpenBtn.dataset.correoBox || 'inbox';
      state.correoView = 'read';
      renderCorreoScene();
      return;
    }

    const correoStampBtn = e.target.closest('[data-correo-stamp]');
    if (correoStampBtn) {
      playAnatSfx('click');
      state.correoStamp = correoStampBtn.dataset.correoStamp;
      document.querySelectorAll('.correo-stamp-opt').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.correoStamp === state.correoStamp);
      });
      const hdr = document.querySelector('#correo-overlay .correo-header-bar span:last-child');
      if (hdr) hdr.textContent = `Estampilla: ${state.correoStamp}`;
      return;
    }

    const correoDelBtn = e.target.closest('[data-correo-delete]');
    if (correoDelBtn) {
      const id = correoDelBtn.dataset.correoDelete;
      saveCorreoSent(loadCorreoSent().filter((m) => m.id !== id));
      playAnatSfx('click');
      showToast('Carta borrada de Enviados');
      state.correoView = 'sent';
      renderCorreoScene();
      return;
    }

    const cultRoomBtn = e.target.closest('[data-cult-room]');
    if (cultRoomBtn) {
      e.preventDefault();
      playAnatSfx('click');
      state.cultRoom = cultRoomBtn.dataset.cultRoom;
      renderCulturalScene();
      return;
    }

    const cultDelDraw = e.target.closest('[data-cult-del-draw]');
    if (cultDelDraw) {
      deleteDibujoFromGaleria(cultDelDraw.dataset.cultDelDraw);
      playAnatSfx('click');
      renderCulturalScene();
      return;
    }

    const dTool = e.target.closest('[data-dtool]');
    if (dTool) {
      state.dibujoTool = dTool.dataset.dtool;
      if (state.dibujoTool === 'face') drawFaceTemplate();
      else playAnatSfx('click');
      renderDibujoTray();
      return;
    }

    const dColor = e.target.closest('[data-dcolor]');
    if (dColor) {
      state.dibujoColor = dColor.dataset.dcolor;
      playAnatSfx('click');
      renderDibujoTray();
      return;
    }

    const dStamp = e.target.closest('[data-dstamp]');
    if (dStamp) {
      state.dibujoSelectedStampId = dStamp.dataset.dstamp;
      state.dibujoTool = 'stamp';
      playAnatSfx('click');
      renderDibujoTray();
      return;
    }

    const anatGo = e.target.closest('[data-anat-go]');
    if (anatGo) {
      e.preventDefault();
      goAnatScene(anatGo.dataset.anatGo, anatGo.dataset.anatSfx || null);
      return;
    }

    const anatInfo = e.target.closest('[data-anat-info]');
    if (anatInfo) {
      showToast(anatInfo.dataset.anatInfo);
      return;
    }

    const anatModal = e.target.closest('[data-anat-modal]');
    if (anatModal) {
      if (anatModal.dataset.anatModal === 'diccionario') openAnatDicModal();
      else if (anatModal.dataset.anatModal === 'actividades') openAnatActividadesModal();
      return;
    }

    const consultaStep = e.target.closest('[data-consulta-step]');
    if (consultaStep) {
      const videos = state.anatomia?.videos || [];
      if (videos.length) {
        const delta = Number(consultaStep.dataset.consultaStep);
        state.anatVideoIdx = (state.anatVideoIdx + delta + videos.length) % videos.length;
        playAnatSfx('click');
        renderAnatScene();
      }
      return;
    }

    const consultaAct = e.target.closest('[data-consulta-action]');
    if (consultaAct) {
      if (consultaAct.dataset.consultaAction === 'picker') openConsultaVideoPicker();
      else if (consultaAct.dataset.consultaAction === 'zoom') openConsultaVideoZoom();
      return;
    }

    const pickVid = e.target.closest('[data-pick-consulta-vid]');
    if (pickVid) {
      state.anatVideoIdx = Number(pickVid.dataset.pickConsultaVid);
      dialog.close();
      playAnatSfx('click');
      renderAnatScene();
      return;
    }

    const rayosxAns = e.target.closest('[data-rayosx-answer]');
    if (rayosxAns) {
      answerRayosx(rayosxAns.dataset.rayosxAnswer);
      return;
    }

    const puzPick = e.target.closest('[data-puzzle-pick]');
    if (puzPick) {
      const idx = Number(puzPick.dataset.puzzlePick);
      state.puzzleSelected = state.puzzleSelected === idx ? null : idx;
      playAnatSfx('click');
      renderAnatScene();
      return;
    }

    const puzSlot = e.target.closest('[data-puzzle-slot]');
    if (puzSlot) {
      handlePuzzleSlotClick(Number(puzSlot.dataset.puzzleSlot));
      return;
    }

    const puzAct = e.target.closest('[data-puzzle-action]');
    if (puzAct) {
      if (puzAct.dataset.puzzleAction === 'new') {
        initPuzzleGame(true);
      } else if (puzAct.dataset.puzzleAction === 'guide') {
        state.puzzleShowGuide = !state.puzzleShowGuide;
        playAnatSfx('click');
      }
      renderAnatScene();
      return;
    }

    const scanKey = e.target.closest('[data-scanner-key]');
    if (scanKey) {
      guessScannerLetter(scanKey.dataset.scannerKey);
      return;
    }

    const scanAct = e.target.closest('[data-scanner-action]');
    if (scanAct) {
      if (scanAct.dataset.scannerAction === 'pista') useScannerPista();
      else if (scanAct.dataset.scannerAction === 'new') {
        initScannerGame(true);
        renderAnatScene();
      }
      return;
    }

    const salaMode = e.target.closest('[data-sala1-mode]');
    if (salaMode) {
      state.memoriaMode = salaMode.dataset.sala1Mode;
      playAnatSfx('click');
      renderAnatScene();
      return;
    }

    const salaStart = e.target.closest('[data-sala1-start]');
    if (salaStart) {
      state.memoriaLevel = Number(salaStart.dataset.sala1Start);
      initMemoriaGame(false);
      goAnatScene('memoria', 'carta');
      return;
    }

    const memFlip = e.target.closest('[data-mem-flip]');
    if (memFlip) {
      flipMemoriaCard(Number(memFlip.dataset.memFlip));
      return;
    }

    const memRestart = e.target.closest('[data-mem-restart]');
    if (memRestart) {
      initMemoriaGame(true);
      renderAnatScene();
      return;
    }

    const maletinOrg = e.target.closest('[data-maletin-organ]');
    if (maletinOrg) {
      state.anatMaletinOrganId = maletinOrg.dataset.maletinOrgan;
      playAnatSfx('click');
      renderAnatScene();
      return;
    }

    const maletinMode = e.target.closest('[data-maletin-mode]');
    if (maletinMode) {
      state.anatMaletinMode = maletinMode.dataset.maletinMode;
      playAnatSfx('click');
      renderAnatScene();
      return;
    }

    const anatLetterBtn = e.target.closest('[data-anat-letter]');
    if (anatLetterBtn) {
      state.anatDicLetra = anatLetterBtn.dataset.anatLetter;
      renderAnatDicModalBody();
      return;
    }

    const puebloViewBtn = e.target.closest('[data-pueblo-view]');
    if (puebloViewBtn) {
      e.preventDefault();
      goPuebloView(puebloViewBtn.dataset.puebloView);
      return;
    }

    const puebloStoryBtn = e.target.closest('[data-pueblo-story]');
    if (puebloStoryBtn) {
      e.preventDefault();
      goPuebloView('historia', puebloStoryBtn.dataset.puebloStory, 0);
      return;
    }

    const puebloMtab = e.target.closest('[data-pueblo-mtab]');
    if (puebloMtab) {
      stopAllMedia();
      state.puebloMediaTab = puebloMtab.dataset.puebloMtab;
      renderPuebloMediaModalBody();
      return;
    }

    const puebloPlayAud = e.target.closest('[data-pueblo-play-aud]');
    if (puebloPlayAud) {
      playAudioUrl(puebloPlayAud.dataset.puebloPlayAud);
      return;
    }

    if (e.target.closest('[data-pueblo-stop-aud]')) {
      stopAllMedia();
      return;
    }

    const puebloAct = e.target.closest('[data-pueblo-action]');
    if (puebloAct) {
      e.preventDefault();
      const act = puebloAct.dataset.puebloAction;
      if (act === 'ubicacion') {
        goPuebloView(state.puebloView === 'ubicacion' ? 'pueblo' : 'ubicacion');
      } else if (act === 'riesgos') {
        state.puebloBnMode = !state.puebloBnMode;
        renderPuebloScene();
      } else if (act === 'glosario') {
        openPuebloDicModal();
      } else if (act === 'medios') {
        openPuebloMediaModal('videos');
      } else if (act === 'prev') {
        stepPuebloScene(-1);
      } else if (act === 'next') {
        stepPuebloScene(1);
      } else if (act === 'audio') {
        if (state.puebloView === 'historia') {
          const story = getPuebloStory(state.puebloStoryId);
          const sc = story?.escenas?.[state.puebloStepIdx];
          if (sc?.audio) playAudioUrl(sc.audio, `pueblo_rep_${story.id}_${sc.paso}`);
        } else {
          const fon = (state.media?.audios || []).find((a) => /^FON/i.test(a.nombre));
          if (fon) playAudioUrl(fon.ruta, 'pueblo_fon');
        }
      } else if (act === 'salida') {
        if (state.puebloView === 'historia') {
          const story = getPuebloStory(state.puebloStoryId);
          goPuebloView(story?.ambiente === 'calle' ? 'pueblo' : (story?.ambiente || 'pueblo'));
        } else if (state.puebloView !== 'pueblo') {
          goPuebloView('pueblo');
        } else {
          setRoute('museo', true);
        }
      }
      return;
    }

    const letterBtn = e.target.closest('[data-letter]');
    if (letterBtn) {
      state.dicLetra = letterBtn.dataset.letter;
      renderPuebloDicModalBody();
      return;
    }

    const imgBtn = e.target.closest('[data-img-src]');
    if (imgBtn) {
      openDialog(
        imgBtn.dataset.imgName,
        `<img src="${escapeHtml(imgBtn.dataset.imgSrc)}" alt="${escapeHtml(imgBtn.dataset.imgName)}">`
      );
      return;
    }

    const cuentoBtn = e.target.closest('[data-cuento-id]');
    if (cuentoBtn) {
      openCuentoReader(cuentoBtn.dataset.cuentoId);
    }
  });

  // Controles del Taller de Dibujo / Caras
  document.getElementById('btn-dibujo-facebase').addEventListener('click', drawFaceTemplate);
  document.getElementById('btn-dibujo-prevset').addEventListener('click', () => {
    state.dibujoStampPage--;
    playAnatSfx('click');
    renderDibujoTray();
  });
  document.getElementById('btn-dibujo-nextset').addEventListener('click', () => {
    state.dibujoStampPage++;
    playAnatSfx('click');
    renderDibujoTray();
  });
  document.getElementById('btn-dibujo-undo').addEventListener('click', () => {
    const canvas = document.getElementById('dibujo-canvas');
    if (canvas && state.dibujoUndoStack.length > 0) {
      const prev = state.dibujoUndoStack.pop();
      canvas.getContext('2d').putImageData(prev, 0, 0);
      playAnatSfx('click');
    }
  });
  document.getElementById('btn-dibujo-clear').addEventListener('click', () => {
    const canvas = document.getElementById('dibujo-canvas');
    if (canvas) {
      pushDibujoUndo();
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      playAnatSfx('click');
    }
  });
  document.getElementById('btn-dibujo-gallery').addEventListener('click', () => {
    const canvas = document.getElementById('dibujo-canvas');
    if (!canvas) return;
    const ok = saveDibujoToGaleria(canvas.toDataURL('image/png'));
    playAnatSfx('click');
    showToast(ok ? 'Guardado en la Galería del Centro Cultural' : 'No se pudo guardar en Galería');
  });
  document.getElementById('btn-dibujo-save').addEventListener('click', () => {
    const canvas = document.getElementById('dibujo-canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    saveDibujoToGaleria(dataUrl);
    const a = document.createElement('a');
    a.download = 'mi_dibujo_la_plaza.png';
    a.href = dataUrl;
    a.click();
    showToast('Dibujo guardado (PNG y Galería)');
  });
  document.getElementById('btn-dibujo-exit').addEventListener('click', () => {
    setRoute(state.dibujoReturnRoute || 'museo', true);
  });

  // Controles del Visor de Cuentos
  document.getElementById('btn-cuento-prev').addEventListener('click', () => stepCuentoPage(-1));
  document.getElementById('btn-cuento-next').addEventListener('click', () => stepCuentoPage(1));
  document.getElementById('btn-cuento-zone-prev').addEventListener('click', () => stepCuentoPage(-1));
  document.getElementById('btn-cuento-zone-next').addEventListener('click', () => stepCuentoPage(1));
  document.getElementById('btn-cuento-audio').addEventListener('click', playNextCuentoAudio);
  document.getElementById('btn-cuento-text').addEventListener('click', () => {
    state.cuentoShowText = !state.cuentoShowText;
    renderCuentoReader();
  });

  // Pausar otros audios cuando se reproduce uno nuevo
  document.addEventListener(
    'play',
    (e) => {
      if (e.target.tagName === 'AUDIO') {
        document.querySelectorAll('audio').forEach((other) => {
          if (other !== e.target && !other.paused) other.pause();
        });
      }
    },
    true
  );
}

async function init() {
  bindEvents();

  const initialHash = location.hash.replace('#', '');
  if (VALID_ROUTES.includes(initialHash)) {
    setRoute(initialHash);
  }

  try {
    const [dicRes, mediaRes, anatRes, cuentosRes] = await Promise.all([
      fetch('data/diccionario.json'),
      fetch('data/pueblo_media.json'),
      fetch('data/anatomia.json'),
      fetch('data/cuentos.json')
    ]);

    if (!dicRes.ok || !mediaRes.ok) {
      throw new Error('No se pudieron cargar los datos JSON locales.');
    }

    state.diccionario = await dicRes.json();
    state.media = await mediaRes.json();
    if (anatRes.ok) {
      state.anatomia = await anatRes.json();
    }
    if (cuentosRes.ok) {
      state.cuentosData = await cuentosRes.json();
    }

    // Colocar el mapa real de El Pueblo de la Prevención (pimc1.png) en el pedestal del Museo
    const puebloThumbSrc = state.media.ui?.pueblo || state.media.imagenes.find((i) => i.variante === 'color')?.ruta;
    if (puebloThumbSrc) {
      const thumb = document.getElementById('pedestal-pueblo-thumb');
      thumb.src = puebloThumbSrc;
      thumb.alt = 'Pueblo de la Prevención';
      thumb.hidden = false;
      const fallback = thumb.nextElementSibling;
      if (fallback) fallback.hidden = true;
    }

    renderPuebloScene();

    if (state.anatomia) {
      pickNextRayosxOrgan();
      renderAnatScene();
    }
  } catch (err) {
    showToast('Error cargando los datos locales JSON.');
    console.error(err);
  }
}

init();
