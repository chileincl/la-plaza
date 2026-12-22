import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, '..', '..', '..', 'Pueblo de la Prevención', 'TEXT_DIC');
const outAppPath = path.resolve(__dirname, '..', '..', 'app', 'data', 'diccionario.json');
const outExtraccionPath = path.resolve(__dirname, '..', 'salida', 'pueblo_prevencion', 'diccionario', 'diccionario.json');

const decoder = new TextDecoder('windows-1252');
const macDecoder = new TextDecoder('macintosh');

function normalizeKey(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function splitCamelTerm(rawTerm) {
  // Ej: "AnhídridoCarbónico" -> "Anhídrido Carbónico", "ArteriaAorta" -> "Arteria Aorta"
  return rawTerm
    .replace(/([a-záéíóúüñ])([A-ZÁÉÍÓÚÜÑ])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

const files = fs.readdirSync(srcDir).filter((f) => f.toLowerCase().endsWith('.txt')).sort();

const entradas = [];
const archivosProcesados = [];
const archivosVacios = [];
let indiceRaw = [];

for (const file of files) {
  const fullPath = path.join(srcDir, file);
  const buf = fs.readFileSync(fullPath);

  if (buf.length === 0) {
    archivosVacios.push(file);
    continue;
  }

  const text = decoder.decode(buf).replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  if (file.toUpperCase() === 'DIC_IND.TXT') {
    const macText = macDecoder.decode(buf).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    indiceRaw = macText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    archivosProcesados.push({ archivo: file, tipo: 'indice', entradas: indiceRaw.length });
    continue;
  }

  const matchLetra = file.toUpperCase().match(/^DIC_TAB([A-Z])\.TXT$/);
  const letra = matchLetra ? matchLetra[1] : file.charAt(0).toUpperCase();

  // Cada entrada comienza con "@Termino: Definición"
  const bloques = text.split(/(?:^|\n)@/).map((b) => b.trim()).filter(Boolean);
  let count = 0;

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
    count++;
  }

  archivosProcesados.push({ archivo: file, tipo: 'tabla', letra, entradas: count });
}

entradas.sort((a, b) => a.termino.localeCompare(b.termino, 'es'));

const letrasDisponibles = [...new Set(entradas.map((e) => e.letra))].sort();

const output = {
  fuente: 'Pueblo de la Prevención (TEXT_DIC)',
  codificacionOrigen: 'windows-1252',
  totalArchivosTxt: files.length,
  archivosConDatos: archivosProcesados.length,
  archivosVacios,
  totalEntradas: entradas.length,
  letrasDisponibles,
  indiceOriginal: indiceRaw,
  entradas
};

for (const dest of [outAppPath, outExtraccionPath]) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(output, null, 2), 'utf8');
}

console.log(`OK: ${entradas.length} entradas convertidas desde ${files.length} archivos .txt (${archivosVacios.length} vacios).`);
console.log(`Letras con entradas (${letrasDisponibles.length}): ${letrasDisponibles.join(', ')}`);
console.log(`Guardado en:\n - ${outAppPath}\n - ${outExtraccionPath}`);
