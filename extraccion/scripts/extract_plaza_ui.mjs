import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const plazaRoot = path.resolve(__dirname, '..', '..', '..', 'La Plaza');
const outBase = path.resolve(__dirname, '..', '..', 'app', 'assets', 'plaza_ui');
const outExeDir = path.join(outBase, 'exe_recursos');
const outManualDir = path.join(outBase, 'manual_grandes');

fs.mkdirSync(outExeDir, { recursive: true });
fs.mkdirSync(outManualDir, { recursive: true });

const found = [];

function dibToBmpBuffer(dibBuf) {
  if (dibBuf.length < 40) return null;
  const biSize = dibBuf.readUInt32LE(0);
  if (biSize !== 40) return null;
  const width = dibBuf.readInt32LE(4);
  const height = Math.abs(dibBuf.readInt32LE(8));
  const planes = dibBuf.readUInt16LE(12);
  const bpp = dibBuf.readUInt16LE(14);
  const compression = dibBuf.readUInt32LE(16);
  const clrUsed = dibBuf.readUInt32LE(32);

  if (planes !== 1 || ![1, 4, 8, 24].includes(bpp)) return null;
  if (width <= 0 || width > 2048 || height <= 0 || height > 2048) return null;

  let paletteEntries = 0;
  if (bpp <= 8) {
    paletteEntries = clrUsed > 0 ? clrUsed : (1 << bpp);
  }
  const paletteBytes = paletteEntries * 4;
  const pixelOffset = 14 + biSize + paletteBytes;

  let pixelDataSize = dibBuf.readUInt32LE(20);
  if (pixelDataSize === 0 && compression === 0) {
    const rowStride = Math.floor((width * bpp + 31) / 32) * 4;
    pixelDataSize = rowStride * height;
  }

  const totalDibNeeded = biSize + paletteBytes + pixelDataSize;
  const actualDib = dibBuf.subarray(0, Math.min(dibBuf.length, totalDibNeeded));
  const fileSize = 14 + actualDib.length;

  const header = Buffer.alloc(14);
  header.write('BM', 0, 'ascii');
  header.writeUInt32LE(fileSize, 2);
  header.writeUInt32LE(pixelOffset, 10);

  return {
    bmp: Buffer.concat([header, actualDib]),
    width,
    height,
    bpp
  };
}

function tryConvertToPng(bmpPath, pngPath) {
  try {
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', bmpPath, pngPath], {
      stdio: 'pipe'
    });
    return fs.existsSync(pngPath) && fs.statSync(pngPath).size > 0;
  } catch {
    return false;
  }
}

function extractWin16NEResources(filePath, tag) {
  if (!fs.existsSync(filePath)) return;
  const buf = fs.readFileSync(filePath);
  if (buf.length < 64 || buf.toString('ascii', 0, 2) !== 'MZ') return;

  const neOff = buf.readUInt32LE(0x3c);
  if (neOff <= 0 || neOff + 0x40 > buf.length) return;
  if (buf.toString('ascii', neOff, neOff + 2) !== 'NE') return;

  const resTableRel = buf.readUInt16LE(neOff + 0x24);
  const resTableOff = neOff + resTableRel;
  if (resTableRel === 0 || resTableOff + 2 > buf.length) return;

  const alignShift = buf.readUInt16LE(resTableOff);
  let pos = resTableOff + 2;
  let neBmpCount = 0;

  while (pos + 8 <= buf.length) {
    const typeId = buf.readUInt16LE(pos);
    if (typeId === 0) break;
    const count = buf.readUInt16LE(pos + 2);
    pos += 8; // typeId(2), count(2), reserved(4)

    for (let i = 0; i < count && pos + 12 <= buf.length; i++) {
      const rnOffset = buf.readUInt16LE(pos) << alignShift;
      const rnLength = buf.readUInt16LE(pos + 2) << alignShift;
      const rnId = buf.readUInt16LE(pos + 6);
      pos += 12;

      // 0x8002 = RT_BITMAP
      if (typeId === 0x8002 && rnOffset > 0 && rnOffset + rnLength <= buf.length) {
        const raw = buf.subarray(rnOffset, rnOffset + rnLength);
        const res = dibToBmpBuffer(raw);
        if (res) {
          neBmpCount++;
          const idName = (rnId & 0x8000) ? `id${rnId & 0x7fff}` : `r${neBmpCount}`;
          const baseName = `${tag}_ne_${idName}_${res.width}x${res.height}`;
          const bmpPath = path.join(outExeDir, `${baseName}.bmp`);
          const pngPath = path.join(outExeDir, `${baseName}.png`);
          fs.writeFileSync(bmpPath, res.bmp);
          const pngOk = tryConvertToPng(bmpPath, pngPath);
          if (pngOk) fs.unlinkSync(bmpPath);
          found.push({
            origen: `${tag} (NE RT_BITMAP)`,
            archivo: pngOk ? `exe_recursos/${baseName}.png` : `exe_recursos/${baseName}.bmp`,
            ancho: res.width,
            alto: res.height,
            area: res.width * res.height,
            bpp: res.bpp
          });
        }
      }
    }
  }
  console.log(`[NE] ${tag}: ${neBmpCount} bitmaps extraídos de tabla de recursos NE.`);
}

function scanEmbeddedBmpsAndDibs(filePath, tag) {
  if (!fs.existsSync(filePath)) return;
  const buf = fs.readFileSync(filePath);
  let bmCount = 0;

  // 1) Buscar cabeceras "BM" (BITMAPFILEHEADER + BITMAPINFOHEADER) típicas de VB3 / recursos incrustados
  for (let i = 0; i < buf.length - 54; i++) {
    if (buf[i] === 0x42 && buf[i + 1] === 0x4d) { // 'BM'
      const bfSize = buf.readUInt32LE(i + 2);
      const bfReserved = buf.readUInt32LE(i + 6);
      const bfOffBits = buf.readUInt32LE(i + 10);
      const biSize = buf.readUInt32LE(i + 14);
      if (
        bfReserved === 0 &&
        biSize === 40 &&
        bfOffBits >= 54 &&
        bfOffBits < bfSize &&
        bfSize > 100 &&
        i + bfSize <= buf.length
      ) {
        const w = buf.readInt32LE(i + 18);
        const h = Math.abs(buf.readInt32LE(i + 22));
        const planes = buf.readUInt16LE(i + 26);
        const bpp = buf.readUInt16LE(i + 28);
        if (planes === 1 && [1, 4, 8, 24].includes(bpp) && w >= 48 && w <= 1600 && h >= 48 && h <= 1200) {
          bmCount++;
          const baseName = `${tag}_bm_${String(bmCount).padStart(2, '0')}_${w}x${h}`;
          const bmpPath = path.join(outExeDir, `${baseName}.bmp`);
          const pngPath = path.join(outExeDir, `${baseName}.png`);
          fs.writeFileSync(bmpPath, buf.subarray(i, i + bfSize));
          const pngOk = tryConvertToPng(bmpPath, pngPath);
          if (pngOk) fs.unlinkSync(bmpPath);
          found.push({
            origen: `${tag} (BMP embebido @0x${i.toString(16)})`,
            archivo: pngOk ? `exe_recursos/${baseName}.png` : `exe_recursos/${baseName}.bmp`,
            ancho: w,
            alto: h,
            area: w * h,
            bpp
          });
          i += bfSize - 1;
        }
      }
    }
  }
  console.log(`[SCAN BM] ${tag}: ${bmCount} BMPs completos incrustados encontrados.`);
}

function scanManualGifs(dir) {
  if (!fs.existsSync(dir)) return;
  const allGifs = [];
  function walk(d) {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.toLowerCase().endsWith('.gif')) {
        const buf = fs.readFileSync(full);
        if (buf.length >= 10 && buf.toString('ascii', 0, 3) === 'GIF') {
          const w = buf.readUInt16LE(6);
          const h = buf.readUInt16LE(8);
          allGifs.push({ full, rel: path.relative(dir, full), w, h, area: w * h, size: buf.length });
        }
      }
    }
  }
  walk(dir);
  allGifs.sort((a, b) => b.area - a.area);

  // Copiar los gráficos grandes (ancho >= 280 y alto >= 180)
  const grandes = allGifs.filter((g) => g.w >= 280 && g.h >= 180);
  console.log(`[MANUAL] Total GIFs: ${allGifs.length} | Grandes (>=280x180): ${grandes.length}`);

  for (const g of grandes) {
    const safeName = g.rel.replace(/[\\/]/g, '_').replace(/\.gif$/i, '');
    const outName = `${safeName}_${g.w}x${g.h}.png`;
    const dstPng = path.join(outManualDir, outName);
    const pngOk = tryConvertToPng(g.full, dstPng);
    let finalRel = `manual_grandes/${outName}`;
    if (!pngOk) {
      const dstGif = path.join(outManualDir, `${safeName}_${g.w}x${g.h}.gif`);
      fs.copyFileSync(g.full, dstGif);
      finalRel = `manual_grandes/${safeName}_${g.w}x${g.h}.gif`;
    }
    found.push({
      origen: `MANUAL/${g.rel.replace(/\\/g, '/')}`,
      archivo: finalRel,
      ancho: g.w,
      alto: g.h,
      area: g.area,
      bpp: 8
    });
  }
}

// 1. Extraer de PLAZA.EXE, PLAZADLL.DLL, MENSAJE.DLL
extractWin16NEResources(path.join(plazaRoot, 'La Plaza', 'PLAZA.EXE'), 'plaza_exe');
scanEmbeddedBmpsAndDibs(path.join(plazaRoot, 'La Plaza', 'PLAZA.EXE'), 'plaza_exe');

extractWin16NEResources(path.join(plazaRoot, 'La Plaza', 'PLAZADLL.DLL'), 'plazadll');
scanEmbeddedBmpsAndDibs(path.join(plazaRoot, 'La Plaza', 'PLAZADLL.DLL'), 'plazadll');

extractWin16NEResources(path.join(plazaRoot, 'La Plaza', 'MENSAJE.DLL'), 'mensaje');

// 2. Escanear GIFs grandes en MANUAL/
scanManualGifs(path.join(plazaRoot, 'MANUAL'));

// Ordenar por área descendente
found.sort((a, b) => b.area - a.area);

fs.writeFileSync(
  path.join(outBase, 'catalogo_fondos.json'),
  JSON.stringify(found, null, 2),
  'utf8'
);

console.log('\n=== TOP IMÁGENES ENCONTRADAS (ordenadas por tamaño) ===');
for (const item of found.slice(0, 40)) {
  console.log(`${String(item.ancho).padStart(4)}x${String(item.alto).padEnd(4)} | ${item.archivo.padEnd(48)} | ${item.origen}`);
}
console.log(`\nTotal guardadas en ${outBase}: ${found.length}`);
