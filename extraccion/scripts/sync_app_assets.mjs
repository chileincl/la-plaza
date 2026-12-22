import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcBase = path.resolve(__dirname, '..', 'salida', 'pueblo_prevencion');
const dstBase = path.resolve(__dirname, '..', '..', 'app', 'assets', 'pueblo_prevencion');
const manifestPath = path.resolve(__dirname, '..', '..', 'app', 'data', 'pueblo_media.json');
const pendientesPath = path.resolve(__dirname, '..', 'pic_pendientes.txt');

function copyDir(sub, filterFn) {
  const srcDir = path.join(srcBase, sub);
  const dstDir = path.join(dstBase, sub);
  fs.mkdirSync(dstDir, { recursive: true });
  if (!fs.existsSync(srcDir)) return [];

  const files = fs.readdirSync(srcDir)
    .filter((f) => {
      const full = path.join(srcDir, f);
      return fs.statSync(full).isFile() && fs.statSync(full).size > 0 && filterFn(f);
    })
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));

  for (const f of files) {
    fs.copyFileSync(path.join(srcDir, f), path.join(dstDir, f));
  }
  return files;
}

const imagenes = copyDir('imagenes', (f) => f.toLowerCase().endsWith('.png') && !f.toLowerCase().startsWith('test_'));
const audios = copyDir('audio', (f) => f.toLowerCase().endsWith('.mp3'));
const videos = copyDir('video', (f) => f.toLowerCase().endsWith('.mp4'));

// Copiar pantallas clave de ACHS.EXE (Árbol de ubicación, panorámica, marco)
const uiDst = path.join(dstBase, 'ui');
fs.mkdirSync(uiDst, { recursive: true });
const directorPantallas = path.join(srcBase, 'director', 'pantallas');
const uiFiles = {
  arbolUbicacion: 'proto_c0153_595x408.png',
  panoramica: 'proto_c0754_640x480.png',
  marco: 'proto_c0802_613x412.png'
};
const uiPantallas = {};
for (const [k, fname] of Object.entries(uiFiles)) {
  const src = path.join(directorPantallas, fname);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(uiDst, fname));
    uiPantallas[k] = `assets/pueblo_prevencion/ui/${fname}`;
  }
}

// Leer pendientes en UTF-8 o UTF-16LE
let pendientes = [];
if (fs.existsSync(pendientesPath)) {
  const raw = fs.readFileSync(pendientesPath);
  const txt = (raw[0] === 0xff && raw[1] === 0xfe) ? raw.subarray(2).toString('utf16le') : raw.toString('utf8');
  pendientes = txt.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

const imgSet = new Set(imagenes.map((f) => f.toLowerCase()));
const audSet = new Set(audios.map((f) => f.toLowerCase()));

const HISTORIAS_META = [
  { id: 'PH1', ambiente: 'escuela', titulo: 'Broma de la silla en la sala', descripcion: 'Cuidado al hacer bromas con las sillas en la sala de clases.' },
  { id: 'PH2', ambiente: 'escuela', titulo: 'Escaleras peligrosas', descripcion: 'Bajar corriendo por las escaleras de la escuela provoca caídas graves.' },
  { id: 'PH3', ambiente: 'escuela', titulo: 'Juegos riesgosos en el patio', descripcion: 'Lanzar piedras u objetos en el recreo puede herir a un compañero.' },
  { id: 'PH4', ambiente: 'hogar', titulo: 'Brasero y silla en el hogar', descripcion: 'Columpiarse en la silla cerca del brasero y ollas calientes.' },
  { id: 'PH5', ambiente: 'hogar', titulo: 'Electricidad y agua en el baño', descripcion: 'Nunca usar artefactos eléctricos con las manos mojadas.' },
  { id: 'PH6', ambiente: 'hogar', titulo: 'Cuidados al salir de casa', descripcion: 'Prevención de accidentes en la puerta y patio del hogar.' },
  { id: 'PH7', ambiente: 'calle', titulo: 'Peligros en la vereda', descripcion: 'Jugar cerca de postes, cables y tránsito en la calle.' },
  { id: 'PH8', ambiente: 'calle', titulo: 'Bicicleta y alcantarilla', descripcion: 'No llevar pasajeros en el manubrio y cuidar las alcantarillas sin tapa.' },
  { id: 'PH9', ambiente: 'calle', titulo: 'Bajando del bus escolar', descripcion: 'Cruzar la calle con precaución al bajar del transporte escolar.' },
  { id: 'PH10', ambiente: 'calle', titulo: 'Volantín en los cables', descripcion: 'Nunca rescatar un volantín enredado en cables eléctricos.' },
  { id: 'PH11', ambiente: 'escuela', titulo: 'Baño escolar con piso mojado', descripcion: 'Cuidado con lavamanos rotos y pisos resbalosos.' }
];

const historias = HISTORIAS_META.map((meta) => {
  const num = meta.id.replace('PH', '');
  const escenas = [];
  for (let e = 0; e <= 10; e++) {
    const colorFile = `ph${num}e${e}.png`;
    if (!imgSet.has(colorFile)) continue;
    const bnFile = `ph${num}e${e}bn.png`;
    const audFile = `h${num}e${e}.mp3`;
    escenas.push({
      paso: e,
      color: `assets/pueblo_prevencion/imagenes/${colorFile}`,
      bn: imgSet.has(bnFile) ? `assets/pueblo_prevencion/imagenes/${bnFile}` : null,
      audio: audSet.has(audFile) ? `assets/pueblo_prevencion/audio/${audFile}` : null
    });
  }
  return { ...meta, escenas };
});

const manifest = {
  generado: new Date().toISOString(),
  resumen: {
    imagenesDisponibles: imagenes.length,
    imagenesPendientes: pendientes.length,
    imagenesTotalOriginal: imagenes.length + pendientes.length,
    audiosDisponibles: audios.length,
    videosDisponibles: videos.length,
    historiasDisponibles: historias.length
  },
  ui: {
    pueblo: imgSet.has('pimc1.png') ? 'assets/pueblo_prevencion/imagenes/pimc1.png' : null,
    puebloBn: imgSet.has('pimc1bn.png') ? 'assets/pueblo_prevencion/imagenes/pimc1bn.png' : null,
    escuela: imgSet.has('pimc2.png') ? 'assets/pueblo_prevencion/imagenes/pimc2.png' : null,
    escuelaBn: imgSet.has('pimc2bn.png') ? 'assets/pueblo_prevencion/imagenes/pimc2bn.png' : null,
    hogar: imgSet.has('pimc3.png') ? 'assets/pueblo_prevencion/imagenes/pimc3.png' : null,
    hogarBn: imgSet.has('pimc3bn.png') ? 'assets/pueblo_prevencion/imagenes/pimc3bn.png' : null,
    ...uiPantallas
  },
  historias,
  imagenes: imagenes.map((file) => {
    const base = file.replace(/\.png$/i, '');
    const esBN = /bn$/i.test(base);
    const grupoMatch = base.match(/^(ph\d+|pimc\d*)/i);
    return {
      archivo: file,
      ruta: `assets/pueblo_prevencion/imagenes/${file}`,
      nombre: base.toUpperCase(),
      grupo: grupoMatch ? grupoMatch[1].toUpperCase() : 'OTROS',
      variante: esBN ? 'bn' : 'color'
    };
  }),
  audios: audios.map((file) => ({
    archivo: file,
    ruta: `assets/pueblo_prevencion/audio/${file}`,
    nombre: file.replace(/\.mp3$/i, '').toUpperCase()
  })),
  videos: videos.map((file) => ({
    archivo: file,
    ruta: `assets/pueblo_prevencion/video/${file}`,
    nombre: file.replace(/\.mp4$/i, '').toUpperCase()
  })),
  imagenesPendientes: pendientes
};

fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

console.log(`Sincronizado en huego/app/assets/pueblo_prevencion:`);
console.log(` - Imagenes PNG: ${imagenes.length} (pendientes: ${pendientes.length})`);
console.log(` - Audios MP3:   ${audios.length}`);
console.log(` - Videos MP4:   ${videos.length}`);
console.log(` - Historias:    ${historias.length} (${historias.reduce((s, h) => s + h.escenas.length, 0)} escenas enlazadas)`);
console.log(`Manifiesto: ${manifestPath}`);
