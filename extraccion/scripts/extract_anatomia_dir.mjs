import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const exePath = path.resolve(__dirname, '..', '..', '..', 'Centro Anatomía', 'Anatomia.exe');
const outBase = path.resolve(__dirname, '..', 'salida', 'centro_anatomia', 'ui');
const outDirMovies = path.join(outBase, 'dir');
const outPngBase = path.join(outBase, 'png');
const outPantallas = path.join(outBase, 'pantallas');
const outAudio = path.join(outBase, 'audio');

fs.mkdirSync(outDirMovies, { recursive: true });
fs.mkdirSync(outPngBase, { recursive: true });
fs.mkdirSync(outPantallas, { recursive: true });
fs.mkdirSync(outAudio, { recursive: true });

const win1252 = new TextDecoder('windows-1252');

/* === Paletas estándar Director 4.0 === */
function buildMac8Palette() {
  const pal = [];
  const levels = [0xff, 0xcc, 0x99, 0x66, 0x33, 0x00];
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        if (r === 5 && g === 5 && b === 5) continue; // black goes at 255
        pal.push([levels[r], levels[g], levels[b]]);
      }
    }
  }
  const ramp = [0xee, 0xdd, 0xbb, 0xaa, 0x88, 0x77, 0x55, 0x44, 0x22, 0x11];
  for (const v of ramp) pal.push([v, 0, 0]);
  for (const v of ramp) pal.push([0, v, 0]);
  for (const v of ramp) pal.push([0, 0, v]);
  for (const v of ramp) pal.push([v, v, v]);
  pal.push([0, 0, 0]);
  return pal;
}

function buildWin8Palette() {
  // Director 4.0 "System - Win" (palette ID -101 / 0xFF9B):
  // 0..9 = Win static (with white at 0 / black at 255 in Director's inverted index, or standard Win order)
  // Actually in Director 4, System - Win maps index 0 = white, 255 = black, with 6x6x6 cube in middle!
  const mac = buildMac8Palette();
  const pal = mac.map((c) => [...c]);
  const winLow = [
    [0xff, 0xff, 0xff], [0xff, 0x00, 0x00], [0x00, 0xff, 0x00], [0xff, 0xff, 0x00],
    [0x00, 0x00, 0xff], [0xff, 0x00, 0xff], [0x00, 0xff, 0xff], [0xc0, 0xc0, 0xc0],
    [0x80, 0x80, 0x80], [0x80, 0x00, 0x00]
  ];
  const winHigh = [
    [0x00, 0x80, 0x00], [0x80, 0x80, 0x00], [0x00, 0x00, 0x80], [0x80, 0x00, 0x80],
    [0x00, 0x80, 0x80], [0xa0, 0xa0, 0xa4], [0xc0, 0xdc, 0xc0], [0xa6, 0xca, 0xf0],
    [0xff, 0xfb, 0xf0], [0x00, 0x00, 0x00]
  ];
  for (let i = 0; i < 10; i++) pal[i] = winLow[i];
  for (let i = 0; i < 10; i++) pal[246 + i] = winHigh[i];
  return pal;
}

const MAC8_PAL = buildMac8Palette();
const WIN8_PAL = buildWin8Palette();
const MAC4_PAL = [
  [0xff, 0xff, 0xff], [0xfc, 0xf3, 0x05], [0xff, 0x64, 0x02], [0xdd, 0x08, 0x06],
  [0xf2, 0x08, 0x84], [0x46, 0x00, 0xa5], [0x00, 0x00, 0xd4], [0x02, 0xab, 0xea],
  [0x1f, 0xb7, 0x14], [0x00, 0x64, 0x11], [0x56, 0x2c, 0x05], [0x90, 0x71, 0x3a],
  [0xc0, 0xc0, 0xc0], [0x80, 0x80, 0x80], [0x40, 0x40, 0x40], [0x00, 0x00, 0x00]
];

/* === Codificador PNG puro en Node (sin spawns de ffmpeg) === */
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodeRgbPng(width, height, rgbBuf) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgbBuf.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

/* === Decodificador PackBits RLE (Director BITD) === */
function unpackBits(src, expectedLen) {
  if (src.length === expectedLen) return src;
  const out = Buffer.alloc(expectedLen);
  let si = 0;
  let di = 0;
  while (si < src.length && di < expectedLen) {
    const n = src.readInt8(si++);
    if (n >= 0) {
      const count = n + 1;
      const take = Math.min(count, src.length - si, expectedLen - di);
      src.copy(out, di, si, si + take);
      si += count;
      di += take;
    } else if (n !== -128) {
      const count = 1 - n;
      if (si >= src.length) break;
      const val = src[si++];
      const fill = Math.min(count, expectedLen - di);
      out.fill(val, di, di + fill);
      di += fill;
    }
  }
  return out;
}

/* === Decodificador Mac 'snd ' (Format 1/2) -> WAV === */
function macSndToWav(sndBuf) {
  if (sndBuf.length < 20) return null;
  const format = sndBuf.readUInt16BE(0);
  let off = 2;
  if (format === 1) {
    const numTypes = sndBuf.readUInt16BE(off);
    off += 2 + numTypes * 6;
  } else if (format === 2) {
    off += 2; // refCount
  } else {
    return null;
  }
  if (off + 2 > sndBuf.length) return null;
  const numCmds = sndBuf.readUInt16BE(off);
  off += 2;

  let headerOff = -1;
  for (let i = 0; i < numCmds && off + 8 <= sndBuf.length; i++) {
    const cmd = sndBuf.readUInt16BE(off) & 0x7fff;
    const param2 = sndBuf.readUInt32BE(off + 4);
    off += 8;
    if (cmd === 80 || cmd === 81) { // soundCmd / bufferCmd
      headerOff = param2;
      break;
    }
  }
  if (headerOff < 0 || headerOff + 22 > sndBuf.length) return null;

  const samplePtr = sndBuf.readUInt32BE(headerOff);
  const lengthOrChannels = sndBuf.readUInt32BE(headerOff + 4);
  const sampleRateFixed = sndBuf.readUInt32BE(headerOff + 8);
  const sampleRate = Math.max(4000, Math.min(48000, Math.round(sampleRateFixed / 65536)));
  const encode = sndBuf[headerOff + 20];

  let pcmData = null;
  let channels = 1;
  let bitsPerSample = 8;

  if (encode === 0x00) {
    // Standard SoundHeader (8-bit unsigned PCM)
    const dataStart = headerOff + 22 + samplePtr;
    const dataLen = Math.min(lengthOrChannels, sndBuf.length - dataStart);
    if (dataLen <= 0) return null;
    pcmData = sndBuf.subarray(dataStart, dataStart + dataLen);
  } else if (encode === 0xff && headerOff + 64 <= sndBuf.length) {
    // Extended SoundHeader
    channels = Math.max(1, Math.min(2, lengthOrChannels));
    const numFrames = sndBuf.readUInt32BE(headerOff + 22);
    bitsPerSample = sndBuf.readUInt16BE(headerOff + 48) || 8;
    const dataStart = headerOff + 64 + samplePtr;
    const byteLen = Math.min(numFrames * channels * (bitsPerSample / 8), sndBuf.length - dataStart);
    if (byteLen <= 0) return null;
    pcmData = Buffer.from(sndBuf.subarray(dataStart, dataStart + byteLen));
    if (bitsPerSample === 16) {
      // Big-endian signed 16-bit -> Little-endian signed 16-bit
      for (let i = 0; i + 1 < pcmData.length; i += 2) {
        const tmp = pcmData[i];
        pcmData[i] = pcmData[i + 1];
        pcmData[i + 1] = tmp;
      }
    }
  } else {
    return null;
  }

  const blockAlign = channels * (bitsPerSample / 8);
  const byteRate = sampleRate * blockAlign;
  const wav = Buffer.alloc(44 + pcmData.length);
  wav.write('RIFF', 0, 'ascii');
  wav.writeUInt32LE(36 + pcmData.length, 4);
  wav.write('WAVE', 8, 'ascii');
  wav.write('fmt ', 12, 'ascii');
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(channels, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(byteRate, 28);
  wav.writeUInt16LE(blockAlign, 32);
  wav.writeUInt16LE(bitsPerSample, 34);
  wav.write('data', 36, 'ascii');
  wav.writeUInt32LE(pcmData.length, 40);
  pcmData.copy(wav, 44);
  return wav;
}

/* === Parsear castInfo para extraer el nombre del Cast Member === */
function parseCastName(castInfoBuf) {
  if (!castInfoBuf || castInfoBuf.length < 24) return '';
  const dataOff = castInfoBuf.readUInt32BE(0);
  if (dataOff >= castInfoBuf.length || dataOff < 16) return '';
  if (dataOff + 2 > castInfoBuf.length) return '';
  const listCount = castInfoBuf.readUInt16BE(dataOff);
  if (listCount < 2 || listCount > 64) return '';
  const offsetsStart = dataOff + 2;
  const itemsStart = offsetsStart + (listCount + 1) * 4;
  if (itemsStart > castInfoBuf.length) return '';
  // Item index 1 is usually cast member name (Pascal string: 1-byte length + chars)
  const off1 = castInfoBuf.readUInt32BE(offsetsStart + 4);
  const off2 = castInfoBuf.readUInt32BE(offsetsStart + 8);
  if (off2 <= off1 || itemsStart + off2 > castInfoBuf.length) return '';
  const item = castInfoBuf.subarray(itemsStart + off1, itemsStart + off2);
  if (item.length < 2) return '';
  const strLen = item[0];
  if (strLen === 0 || 1 + strLen > item.length) return '';
  return win1252.decode(item.subarray(1, 1 + strLen)).trim();
}

function safeSlug(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
}

/* === Lectura de mmap Director 4.0 XFIR === */
const buf = fs.readFileSync(exePath);

function readMmap(baseOff) {
  const mmapOff = buf.readUInt32LE(baseOff + 24);
  const hdrSz = buf.readUInt16LE(mmapOff + 8);
  const entrySz = buf.readUInt16LE(mmapOff + 10);
  const used = buf.readUInt32LE(mmapOff + 16);
  const entries = [];
  for (let i = 0; i < used; i++) {
    const eo = mmapOff + 8 + hdrSz + i * entrySz;
    entries.push({
      id: i,
      tag: buf.subarray(eo, eo + 4).toString('ascii'),
      size: buf.readUInt32LE(eo + 4),
      offset: buf.readUInt32LE(eo + 8),
      flags: buf.readUInt16LE(eo + 12)
    });
  }
  return { mmapOff, hdrSz, entrySz, used, entries };
}

function saveStandaloneDir(baseOff, totalPayloadSize, outPath) {
  const movieBuf = Buffer.from(buf.subarray(baseOff, baseOff + totalPayloadSize + 8));
  // Rebase imap -> mmap offset
  const absMmapOff = movieBuf.readUInt32LE(24);
  const relMmapOff = absMmapOff - baseOff;
  if (relMmapOff > 0 && relMmapOff + 32 < movieBuf.length) {
    movieBuf.writeUInt32LE(relMmapOff, 24);
    const hdrSz = movieBuf.readUInt16LE(relMmapOff + 8);
    const entrySz = movieBuf.readUInt16LE(relMmapOff + 10);
    const used = movieBuf.readUInt32LE(relMmapOff + 16);
    for (let i = 0; i < used; i++) {
      const eo = relMmapOff + 8 + hdrSz + i * entrySz;
      const tag = movieBuf.subarray(eo, eo + 4).toString('ascii');
      const absOff = movieBuf.readUInt32LE(eo + 8);
      if (tag !== 'eerf' && tag !== 'knuj' && absOff >= baseOff) {
        movieBuf.writeUInt32LE(absOff - baseOff, eo + 8);
      }
    }
  }
  fs.writeFileSync(outPath, movieBuf);
}

/* === Main extraction === */
const lppaOff = buf.indexOf('XFIR');
// Locate LPPA specifically
let lppaBase = -1;
let scan = 0;
while ((scan = buf.indexOf('XFIR', scan)) !== -1) {
  if (buf.subarray(scan + 8, scan + 12).toString('ascii') === 'LPPA') {
    lppaBase = scan;
    break;
  }
  scan += 4;
}
if (lppaBase === -1) throw new Error('No se encontró contenedor XFIR LPPA en Anatomia.exe');

const lppaMmap = readMmap(lppaBase);
const dictEntry = lppaMmap.entries.find((e) => e.tag === 'tciD');
const dictStr = dictEntry
  ? buf.subarray(dictEntry.offset + 8, dictEntry.offset + 8 + dictEntry.size).toString('latin1')
  : '';
const moviePaths = dictStr.match(/[A-Z]:\\[^\x00]+\.DIR/gi) || [];
const fileEntries = lppaMmap.entries.filter((e) => e.tag === 'eliF');

const catalogo = {
  fuente: 'Centro Anatomía/Anatomia.exe (Director 4.0 XFIR)',
  totalPeliculasDir: fileEntries.length,
  peliculas: [],
  pantallasGrandes: [],
  audios: []
};

const clutIdsSeen = new Set();

for (let mIdx = 0; mIdx < fileEntries.length; mIdx++) {
  const fe = fileEntries[mIdx];
  const rawName = (moviePaths[mIdx] || `MOVIE_${mIdx}.DIR`).split('\\').pop();
  const movieKey = rawName.replace(/\.dir$/i, '').toLowerCase();

  // 1. Guardar .dir independiente
  const dirOutPath = path.join(outDirMovies, rawName);
  saveStandaloneDir(fe.offset, fe.size, dirOutPath);

  const mvMmap = readMmap(fe.offset);
  const byId = new Map(mvMmap.entries.map((e) => [e.id, e]));

  // 2. Leer *YEK (KEY*) para asociar castId -> DTIB / dns / TXTS
  const keyEntry = mvMmap.entries.find((e) => e.tag === '*YEK');
  const castToBitd = new Map();
  const castToSnd = new Map();
  if (keyEntry) {
    const kb = buf.subarray(keyEntry.offset + 8, keyEntry.offset + 8 + keyEntry.size);
    const khdr = kb.readUInt16LE(0);
    const kentsz = kb.readUInt16LE(2);
    const kused = kb.readUInt32LE(8);
    for (let i = 0; i < kused; i++) {
      const o = khdr + i * kentsz;
      if (o + 12 > kb.length) break;
      const sectionId = kb.readUInt32LE(o);
      const castId = kb.readUInt32LE(o + 4);
      const fourcc = kb.subarray(o + 8, o + 12).toString('ascii');
      if (fourcc === 'DTIB') castToBitd.set(castId, sectionId);
      else if (fourcc === ' dns') castToSnd.set(castId, sectionId);
    }
  }

  const moviePngDir = path.join(outPngBase, movieKey);
  fs.mkdirSync(moviePngDir, { recursive: true });

  let pngCount = 0;
  let bigCount = 0;
  let sndCount = 0;

  // 3. Iterar todos los tSAC (CASt)
  for (const ce of mvMmap.entries) {
    if (ce.tag !== 'tSAC' || ce.size < 8) continue;
    const cb = buf.subarray(ce.offset + 8, ce.offset + 8 + ce.size);
    const castDataSize = cb.readUInt16BE(0);
    const castInfoSize = cb.readUInt32BE(2);
    if (6 + castDataSize > cb.length) continue;

    const castData = cb.subarray(6, 6 + castDataSize);
    const castInfo = castInfoSize > 0 && 6 + castDataSize + castInfoSize <= cb.length
      ? cb.subarray(6 + castDataSize, 6 + castDataSize + castInfoSize)
      : null;

    const castType = castData[0];
    const castName = parseCastName(castInfo);
    const nameSuffix = castName ? `_${safeSlug(castName)}` : '';

    // Tipo 1 = Bitmap
    if (castType === 1 && castData.length >= 22) {
      const bitdId = castToBitd.get(ce.id);
      const bitdEntry = bitdId !== undefined ? byId.get(bitdId) : null;
      if (!bitdEntry || bitdEntry.size === 0) continue;

      const rawPitch = castData.readUInt16BE(2);
      const rowBytes = rawPitch & 0x3fff;
      const top = castData.readInt16BE(4);
      const left = castData.readInt16BE(6);
      const bottom = castData.readInt16BE(8);
      const right = castData.readInt16BE(10);
      const width = right - left;
      const height = bottom - top;
      if (width <= 0 || height <= 0 || width > 2048 || height > 2048 || rowBytes === 0) continue;

      let bitDepth = 1;
      let clutId = 0;
      if (castData.length >= 26) {
        bitDepth = castData.readUInt16BE(24) || 1;
      } else if (rawPitch & 0x8000) {
        // Infer bitDepth from rowBytes / width
        const bppEst = Math.round((rowBytes * 8) / width);
        bitDepth = bppEst >= 8 ? 8 : bppEst >= 4 ? 4 : bppEst >= 2 ? 2 : 1;
      }
      if (castData.length >= 28) {
        clutId = castData.readInt16BE(26);
      }
      clutIdsSeen.add(`${bitDepth}bpp:clut${clutId}`);

      const bitdBuf = buf.subarray(bitdEntry.offset + 8, bitdEntry.offset + 8 + bitdEntry.size);
      const pixels = unpackBits(bitdBuf, rowBytes * height);

      const pal = (clutId === -101 || clutId === -102) ? WIN8_PAL : MAC8_PAL;
      const rgb = Buffer.alloc(width * height * 3);

      for (let y = 0; y < height; y++) {
        const rowOff = y * rowBytes;
        for (let x = 0; x < width; x++) {
          let r = 255, g = 255, b = 255;
          if (bitDepth === 8) {
            const idx = pixels[rowOff + x] ?? 0;
            const c = pal[idx] || [0, 0, 0];
            r = c[0]; g = c[1]; b = c[2];
          } else if (bitDepth === 4) {
            const byte = pixels[rowOff + (x >> 1)] ?? 0;
            const idx = (x & 1) === 0 ? (byte >> 4) & 0x0f : byte & 0x0f;
            const c = MAC4_PAL[idx] || [0, 0, 0];
            r = c[0]; g = c[1]; b = c[2];
          } else if (bitDepth === 2) {
            const byte = pixels[rowOff + (x >> 2)] ?? 0;
            const shift = 6 - (x & 3) * 2;
            const idx = (byte >> shift) & 0x03;
            const v = [255, 170, 85, 0][idx];
            r = v; g = v; b = v;
          } else if (bitDepth === 1) {
            const byte = pixels[rowOff + (x >> 3)] ?? 0;
            const bit = (byte >> (7 - (x & 7))) & 1;
            const v = bit ? 0 : 255;
            r = v; g = v; b = v;
          } else if (bitDepth === 16) {
            const p = rowOff + x * 2;
            if (p + 1 < pixels.length) {
              const val = pixels.readUInt16BE(p);
              r = ((val >> 10) & 0x1f) * 8;
              g = ((val >> 5) & 0x1f) * 8;
              b = (val & 0x1f) * 8;
            }
          } else if (bitDepth === 24 || bitDepth === 32) {
            // Director 4 24/32-bit stores planar R, G, B per scanline
            const planes = bitDepth === 32 ? 4 : 3;
            const planeW = Math.floor(rowBytes / planes);
            const base = rowOff + (planes === 4 ? planeW : 0);
            r = pixels[base + x] ?? 0;
            g = pixels[base + planeW + x] ?? 0;
            b = pixels[base + planeW * 2 + x] ?? 0;
          }
          const di = (y * width + x) * 3;
          rgb[di] = r;
          rgb[di + 1] = g;
          rgb[di + 2] = b;
        }
      }

      const pngBuf = encodeRgbPng(width, height, rgb);
      const fileName = `c${String(ce.id).padStart(4, '0')}${nameSuffix}_${width}x${height}.png`;
      fs.writeFileSync(path.join(moviePngDir, fileName), pngBuf);
      pngCount++;

      // Copiar pantallas grandes (>= 320x200) a pantallas/ para inspección rápida
      if (width >= 320 && height >= 200) {
        const bigName = `${movieKey}_${fileName}`;
        fs.writeFileSync(path.join(outPantallas, bigName), pngBuf);
        bigCount++;
        catalogo.pantallasGrandes.push({
          pelicula: rawName,
          castId: ce.id,
          nombre: castName || null,
          archivo: `pantallas/${bigName}`,
          ancho: width,
          alto: height,
          bitDepth,
          clutId
        });
      }
    }

    // Tipo 6 = Sound
    if (castType === 6) {
      const sndId = castToSnd.get(ce.id);
      const sndEntry = sndId !== undefined ? byId.get(sndId) : null;
      if (!sndEntry || sndEntry.size === 0) continue;
      const sndBuf = buf.subarray(sndEntry.offset + 8, sndEntry.offset + 8 + sndEntry.size);
      const wav = macSndToWav(sndBuf);
      if (wav) {
        const base = `${movieKey}_c${String(ce.id).padStart(4, '0')}${nameSuffix}`;
        const wavPath = path.join(outAudio, `${base}.wav`);
        const mp3Path = path.join(outAudio, `${base}.mp3`);
        fs.writeFileSync(wavPath, wav);
        try {
          execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', wavPath, '-c:a', 'libmp3lame', '-q:a', '4', mp3Path], { stdio: 'pipe' });
          if (fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 0) {
            fs.unlinkSync(wavPath);
            catalogo.audios.push({ pelicula: rawName, castId: ce.id, nombre: castName || null, archivo: `audio/${base}.mp3` });
          } else {
            catalogo.audios.push({ pelicula: rawName, castId: ce.id, nombre: castName || null, archivo: `audio/${base}.wav` });
          }
        } catch {
          catalogo.audios.push({ pelicula: rawName, castId: ce.id, nombre: castName || null, archivo: `audio/${base}.wav` });
        }
        sndCount++;
      }
    }
  }

  catalogo.peliculas.push({
    pelicula: rawName,
    tamanoBytes: fe.size,
    pngExtraidos: pngCount,
    pantallasGrandes: bigCount,
    audiosExtraidos: sndCount
  });
  console.log(`[${String(mIdx + 1).padStart(2)}/17] ${rawName.padEnd(15)} -> PNGs: ${String(pngCount).padStart(4)} (grandes: ${String(bigCount).padStart(2)}) | Audios: ${sndCount}`);
}

catalogo.clutIdsVistos = [...clutIdsSeen];
fs.writeFileSync(path.join(outBase, 'catalogo_ui.json'), JSON.stringify(catalogo, null, 2), 'utf8');

console.log('\n=== RESUMEN FINAL ===');
console.log('Peliculas .DIR:', catalogo.peliculas.length);
console.log('Pantallas grandes (>=320x200):', catalogo.pantallasGrandes.length);
console.log('Audios extraidos:', catalogo.audios.length);
console.log('CLUT/BPP vistos:', [...clutIdsSeen].join(', '));
