import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcRoot = path.resolve(__dirname, '..', '..', '..', 'Centro Anatomía');
const outExtraccion = path.resolve(__dirname, '..', 'salida', 'centro_anatomia');
const outVideoExtraccion = path.join(outExtraccion, 'video');
const outAppVideo = path.resolve(__dirname, '..', '..', 'app', 'assets', 'centro_anatomia', 'video');
const outAppUi = path.resolve(__dirname, '..', '..', 'app', 'assets', 'centro_anatomia', 'ui');
const srcUiBase = path.join(outExtraccion, 'ui');
const outAppJson = path.resolve(__dirname, '..', '..', 'app', 'data', 'anatomia.json');
const outExtraccionJson = path.join(outExtraccion, 'anatomia.json');

fs.mkdirSync(outVideoExtraccion, { recursive: true });
fs.mkdirSync(outAppVideo, { recursive: true });
fs.mkdirSync(path.join(outAppUi, 'pantallas'), { recursive: true });
fs.mkdirSync(path.join(outAppUi, 'fotos'), { recursive: true });
fs.mkdirSync(path.join(outAppUi, 'stamps'), { recursive: true });
fs.mkdirSync(path.join(outAppUi, 'audio'), { recursive: true });
fs.mkdirSync(path.dirname(outAppJson), { recursive: true });

const win1252 = new TextDecoder('windows-1252');
const macRoman = new TextDecoder('macintosh');

function normalizeKey(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function splitCamelTerm(rawTerm) {
  return rawTerm
    .replace(/([a-záéíóúüñ])([A-ZÁÉÍÓÚÜÑ])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifySystem(name) {
  const u = name.toUpperCase();
  if (/CORAZ|CIRCUL|ARTER|VENA|SANGR|CAPILAR|AORTA/.test(u)) return 'Circulatorio';
  if (/ALVEOL|BRONQU|PULM|TRAQU|LARIN|NARIZ|RESPIR|DIAFRAG|FOSAS/.test(u)) return 'Respiratorio';
  if (/BOCA|DIENT|LENGU|PALAD|SALIV|FARING|ESOFAG|ESTOM|DIGEST|DELGAD|GRUES|HIGAD|PANCRE|INTEST|RECTO|ANO/.test(u)) return 'Digestivo';
  if (/RINO|NEFRO|VEJIG|URET|URIN|EXCRET|ORIN/.test(u)) return 'Urinario';
  return 'General';
}

function prettyVideoTitle(baseName) {
  const clean = baseName.replace(/1$/, ' (var. 2)').replace(/_/g, ' ');
  return clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
}

/* 1. Parsear TEXT_DIC */
const dicDir = path.join(srcRoot, 'TEXT_DIC');
const dicFiles = fs.existsSync(dicDir)
  ? fs.readdirSync(dicDir).filter((f) => f.toLowerCase().endsWith('.txt')).sort()
  : [];

const entradas = [];
let indiceOriginal = [];

for (const file of dicFiles) {
  const buf = fs.readFileSync(path.join(dicDir, file));
  if (buf.length === 0) continue;

  if (file.toUpperCase() === 'DIC_IND.TXT') {
    indiceOriginal = macRoman
      .decode(buf)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    continue;
  }

  const text = win1252.decode(buf).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const matchLetra = file.toUpperCase().match(/^DIC_TAB([A-Z])\.TXT$/);
  const letra = matchLetra ? matchLetra[1] : file.charAt(0).toUpperCase();

  const bloques = text.split(/(?:^|\n)@/).map((b) => b.trim()).filter(Boolean);
  for (const bloque of bloques) {
    const cleanBloque = bloque.startsWith('@') ? bloque.slice(1) : bloque;
    const colonIdx = cleanBloque.indexOf(':');
    if (colonIdx === -1) continue;

    const terminoOriginal = cleanBloque.slice(0, colonIdx).trim();
    const definicion = cleanBloque.slice(colonIdx + 1).replace(/\s+/g, ' ').trim();
    if (!terminoOriginal || !definicion) continue;

    const termino = splitCamelTerm(terminoOriginal);
    entradas.push({
      id: `${letra.toLowerCase()}_${normalizeKey(terminoOriginal).replace(/[^a-z0-9]+/g, '_')}`,
      letra,
      termino,
      terminoOriginal,
      definicion,
      archivoOrigen: file
    });
  }
}

entradas.sort((a, b) => a.termino.localeCompare(b.termino, 'es'));
const letrasDisponibles = [...new Set(entradas.map((e) => e.letra))].sort();

/* 2. Leer Leeme.txt */
const leemePath = path.join(srcRoot, 'Leeme.txt');
const leemeTexto = fs.existsSync(leemePath)
  ? win1252.decode(fs.readFileSync(leemePath)).replace(/\r\n/g, '\n').trim()
  : '';

/* 3. Extraer texto legible desde ACTIVIDA.DOC (Word para Mac — codificación MacRoman) */
const docPath = path.join(srcRoot, 'ACTIVIDA.DOC');
let actividadesParrafos = [];
if (fs.existsSync(docPath)) {
  const docBuf = fs.readFileSync(docPath);
  const raw = macRoman.decode(docBuf);
  const chunks = raw
    .split(/[\x00-\x08\x0B\x0C\x0E-\x1F]+/)
    .map((s) => s.replace(/\r/g, '\n').trim())
    .filter((s) => s.length >= 25 && /[a-záéíóúñ]{3,}/i.test(s));

  const vistos = new Set();
  for (const chunk of chunks) {
    // Filtrar cadenas internas de Word (fuentes, OLE, rutas, encabezados de plantilla)
    if (/(Times New Roman|Arial|Courier|Symbol|Wingdings|Normal|Word\.Document|Microsoft Word|Root Entry|WordDocument|CompObj|SummaryInformation)/i.test(chunk)) {
      continue;
    }
    const lineas = chunk
      .split('\n')
      .map((l) => l.replace(/\s+/g, ' ').trim())
      .filter((l) => l.length >= 18 && !/^[^a-zA-ZÁÉÍÓÚáéíóúÑñ]+$/.test(l));
    for (const l of lineas) {
      if (!vistos.has(l)) {
        vistos.add(l);
        actividadesParrafos.push(l);
      }
    }
  }
}

/* 4. Convertir 63 .MOV -> .MP4 (H.264 + AAC si tiene audio) y sincronizar a huego/app */
const animDir = path.join(srcRoot, 'ANIM_MOV');
const movFiles = fs.existsSync(animDir)
  ? fs.readdirSync(animDir).filter((f) => f.toLowerCase().endsWith('.mov')).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
  : [];

const videos = [];
const videosFallidos = [];
let recienConvertidos = 0;

for (const movFile of movFiles) {
  const baseName = movFile.replace(/\.mov$/i, '');
  const mp4Name = `${baseName.toLowerCase()}.mp4`;
  const srcMov = path.join(animDir, movFile);
  const cachedMp4 = path.join(outVideoExtraccion, mp4Name);
  const dstAppMp4 = path.join(outAppVideo, mp4Name);

  let ok = fs.existsSync(cachedMp4) && fs.statSync(cachedMp4).size > 0;
  if (!ok) {
    try {
      execFileSync(
        'ffmpeg',
        [
          '-hide_banner',
          '-loglevel', 'error',
          '-y',
          '-i', srcMov,
          '-c:v', 'libx264',
          '-pix_fmt', 'yuv420p',
          '-profile:v', 'baseline',
          '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
          '-c:a', 'aac',
          '-b:a', '96k',
          '-movflags', '+faststart',
          cachedMp4
        ],
        { stdio: 'pipe' }
      );
      ok = fs.existsSync(cachedMp4) && fs.statSync(cachedMp4).size > 0;
      if (ok) recienConvertidos++;
    } catch {
      videosFallidos.push(movFile);
      ok = false;
    }
  }

  if (ok) {
    fs.copyFileSync(cachedMp4, dstAppMp4);
    videos.push({
      id: baseName.toLowerCase(),
      archivo: mp4Name,
      archivoOriginal: movFile,
      titulo: prettyVideoTitle(baseName),
      sistema: classifySystem(baseName),
      ruta: `assets/centro_anatomia/video/${mp4Name}`
    });
  }
}

/* 5. Sincronizar pantallas 512x384, fotos de órganos (204x196) y audios SFX desde extraccion/salida/centro_anatomia/ui/ */
const pantallasClave = {
  fachada: 'portada_c0179_512x384.png',
  pasillo1: 'ent_soft_c0013_512x384.png',
  pasillo1Cerrado: 'ent_soft_c0583_513x385.png',
  pasillo2: 'ent_soft_c0592_512x385.png',
  consulta: 'ent_soft_c0491_512x384.png',
  biblioteca: 'ent_soft_c0175_512x384.png',
  rayosx: 'rayosx_c0232_512x384.png',
  rayosxApagado: 'rayosx_c0017_512x384.png',
  mapa: 'contenid_c1959_512x384.png',
  digestivo: 'contenid_c0149_512x384.png',
  urinario: 'contenid_c0901_512x384.png',
  respiratorio: 'contenid_c1297_512x384.png',
  circulatorio: 'contenid_c1705_512x384.png',
  cuerpo: 'contenid_c1034_512x384.png',
  puzzle: 'puzzle_c0020_512x384.png',
  puzzleWin: 'puzzle_c0037_512x384.png',
  scanner: 'colgado_c0200_512x384.png',
  sala1: 'memoria_c0279_512x384.png',
  memoria: 'memoria_c0303_512x384.png',
  dibuja: 'dibuja_c2016_512x384.png'
};

const uiPantallas = {};
for (const [key, fname] of Object.entries(pantallasClave)) {
  const srcP = path.join(srcUiBase, 'pantallas', fname);
  if (fs.existsSync(srcP)) {
    fs.copyFileSync(srcP, path.join(outAppUi, 'pantallas', fname));
    uiPantallas[key] = `assets/centro_anatomia/ui/pantallas/${fname}`;
  }
}

const sfxClave = {
  puerta: 'ent_soft_c0434_puerta.mp3',
  ascensor: 'ent_soft_c0344_ascensor.mp3',
  maletin: 'ent_soft_c0159_powerbook.mp3',
  click: 'ent_soft_c0169_click.mp3',
  luz: 'rayosx_c0341_luz.mp3',
  felicita: 'rayosx_c0125_felicita.mp3',
  error: 'rayosx_c0106_error.mp3',
  pajaros: 'portada_c0123_pajaros.mp3',
  abrir: 'portada_c0216_abrir.mp3',
  puzzleBien: 'puzzle_c0110_bien.mp3',
  puzzleMuyBien: 'puzzle_c0193_muybien.mp3',
  puzzleBoing: 'puzzle_c0172_boing.mp3',
  puzzleFelicita: 'puzzle_c0980_felicita.mp3',
  tecla: 'colgado_c0871_tecla.mp3',
  colgadoError: 'colgado_c0971_error.mp3',
  colgadoFelicita: 'colgado_c0764_felicita.mp3',
  carta: 'memoria_c0671_Carta.mp3',
  cartaMatch: 'memoria_c0792_carta2.mp3',
  memoriaFelicita: 'memoria_c0839_felicita.mp3'
};

const uiAudios = {};
for (const [key, fname] of Object.entries(sfxClave)) {
  const srcA = path.join(srcUiBase, 'audio', fname);
  if (fs.existsSync(srcA)) {
    fs.copyFileSync(srcA, path.join(outAppUi, 'audio', fname));
    uiAudios[key] = `assets/centro_anatomia/ui/audio/${fname}`;
  }
}

const uiFotos = [];
const srcContenidPng = path.join(srcUiBase, 'png', 'contenid');
if (fs.existsSync(srcContenidPng)) {
  const fotoFiles = fs.readdirSync(srcContenidPng)
    .filter((f) => /foto/i.test(f) && /_204x196\.png$/i.test(f))
    .sort();
  for (const f of fotoFiles) {
    fs.copyFileSync(path.join(srcContenidPng, f), path.join(outAppUi, 'fotos', f));
    const m = f.match(/foto([A-Za-z0-9_]+)_204x196\.png$/i);
    const rawOrgan = m ? m[1] : f;
    const cleanName = rawOrgan
      .replace(/^Ri_ones$/i, 'Riñones')
      .replace(/^Digesti$/i, 'Sistema Digestivo')
      .replace(/^Circula$/i, 'Sistema Circulatorio')
      .replace(/^Respira$/i, 'Sistema Respiratorio')
      .replace(/^Urinario$/i, 'Sistema Urinario')
      .replace(/^Delgado$/i, 'Intestino Delgado')
      .replace(/^Grueso$/i, 'Intestino Grueso')
      .replace(/^Glandulas$/i, 'Glándulas Salivales')
      .replace(/^UretraMas$/i, 'Uretra Masculina')
      .replace(/^UretraFem$/i, 'Uretra Femenina')
      .replace(/^Estomago$/i, 'Estómago')
      .replace(/^Corazon$/i, 'Corazón')
      .replace(/^Higado$/i, 'Hígado')
      .replace(/^Pancreas$/i, 'Páncreas')
      .replace(/^Esofago$/i, 'Esófago')
      .replace(/^Traquea$/i, 'Tráquea')
      .replace(/^Nefron$/i, 'Nefrón')
      .replace(/^Ureteres$/i, 'Uréteres')
      .replace(/^Alveolo$/i, 'Alvéolo');
    const esSistema = /Digesti|Circula|Respira|Urinario/i.test(rawOrgan);
    uiFotos.push({
      id: normalizeKey(rawOrgan),
      archivo: f,
      nombre: cleanName,
      sistema: classifySystem(rawOrgan),
      esSistema,
      ruta: `assets/centro_anatomia/ui/fotos/${f}`
    });
  }
}

/* Sincronizar estampas de dibujo desde ui/png/dibuja/ */
const uiStamps = [];
const srcDibujaPng = path.join(srcUiBase, 'png', 'dibuja');
if (fs.existsSync(srcDibujaPng)) {
  const stampFiles = fs.readdirSync(srcDibujaPng)
    .filter((f) => /Sprite\d+Nivel\d+_204x196\.png$/i.test(f))
    .sort()
    .slice(0, 12);
  stampFiles.forEach((f, idx) => {
    fs.copyFileSync(path.join(srcDibujaPng, f), path.join(outAppUi, 'stamps', f));
    uiStamps.push({
      id: `dibuja_stamp_${idx + 1}`,
      nombre: `Lámina ${idx + 1}`,
      ruta: `assets/centro_anatomia/ui/stamps/${f}`
    });
  });
}

const sistemas = [
  { nombre: 'Sistema Circulatorio', organos: 'Corazón, venas, arterias, sangre.' },
  { nombre: 'Sistema Urinario', organos: 'Riñones, vejiga, uretra, nefrón, uréteres.' },
  { nombre: 'Sistema Digestivo', organos: 'Boca, faringe, esófago, estómago, intestino delgado, intestino grueso, dientes, lengua, paladar, glándulas salivales, hígado, páncreas.' },
  { nombre: 'Sistema Respiratorio', organos: 'Nariz, laringe, tráquea, bronquios, pulmones, alvéolos.' }
];

const output = {
  fuente: 'Centro de Anatomía v2.1 (UFRO / Lazos)',
  generado: new Date().toISOString(),
  resumen: {
    videosDisponibles: videos.length,
    videosTotalOriginal: movFiles.length,
    videosFallidos: videosFallidos.length,
    entradasDiccionario: entradas.length,
    letrasDiccionario: letrasDisponibles.length,
    parrafosActividades: actividadesParrafos.length,
    pantallasUi: Object.keys(uiPantallas).length,
    fotosOrganos: uiFotos.length,
    audiosUi: Object.keys(uiAudios).length
  },
  ui: {
    pantallas: uiPantallas,
    audios: uiAudios,
    fotos: uiFotos,
    stamps: uiStamps
  },
  sistemas,
  leeme: leemeTexto,
  actividades: actividadesParrafos,
  diccionario: {
    letrasDisponibles,
    indiceOriginal,
    entradas
  },
  videos,
  videosFallidos
};

fs.writeFileSync(outAppJson, JSON.stringify(output, null, 2), 'utf8');
fs.writeFileSync(outExtraccionJson, JSON.stringify(output, null, 2), 'utf8');

console.log(`Centro Anatomía sincronizado:`);
console.log(` - Videos MP4:   ${videos.length}/${movFiles.length} (recién convertidos: ${recienConvertidos}, fallidos: ${videosFallidos.length})`);
console.log(` - Pantallas UI: ${Object.keys(uiPantallas).length} | Fotos órganos: ${uiFotos.length} | SFX: ${Object.keys(uiAudios).length}`);
console.log(` - Diccionario:  ${entradas.length} términos (${letrasDisponibles.length} letras)`);
console.log(` - Actividades:  ${actividadesParrafos.length} párrafos extraídos de ACTIVIDA.DOC`);
console.log(` - JSON:         ${outAppJson}`);
