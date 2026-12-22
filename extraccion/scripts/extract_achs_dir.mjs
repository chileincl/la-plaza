import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const exePath = path.resolve(__dirname, '..', '..', '..', 'Pueblo de la Prevención', 'ACHS.EXE');
const outBase = path.resolve(__dirname, '..', 'salida', 'pueblo_prevencion', 'director');
const outDir = path.join(outBase, 'dir');
const outPantallas = path.join(outBase, 'pantallas');
const outSprites = path.join(outBase, 'sprites');

for (const d of [outDir, outPantallas, outSprites]) fs.mkdirSync(d, { recursive: true });

const win1252 = new TextDecoder('windows-1252');

function buildMac8Palette() {
  const pal = [];
  const levels = [0xff, 0xcc, 0x99, 0x66, 0x33, 0x00];
  for (let r = 0; r < 6; r++)
    for (let g = 0; g < 6; g++)
      for (let b = 0; b < 6; b++) {
        if (r === 5 && g === 5 && b === 5) continue;
        pal.push([levels[r], levels[g], levels[b]]);
      }
  const ramp = [0xee, 0xdd, 0xbb, 0xaa, 0x88, 0x77, 0x55, 0x44, 0x22, 0x11];
  for (const v of ramp) pal.push([v, 0, 0]);
  for (const v of ramp) pal.push([0, v, 0]);
  for (const v of ramp) pal.push([0, 0, v]);
  for (const v of ramp) pal.push([v, v, v]);
  pal.push([0, 0, 0]);
  return pal;
}
const MAC8_PAL = buildMac8Palette();
const MAC4_PAL = [
  [0xff, 0xff, 0xff], [0xfc, 0xf3, 0x05], [0xff, 0x64, 0x02], [0xdd, 0x08, 0x06],
  [0xf2, 0x08, 0x84], [0x46, 0x00, 0xa5], [0x00, 0x00, 0xd4], [0x02, 0xab, 0xea],
  [0x1f, 0xb7, 0x14], [0x00, 0x64, 0x11], [0x56, 0x2c, 0x05], [0x90, 0x71, 0x3a],
  [0xc0, 0xc0, 0xc0], [0x80, 0x80, 0x80], [0x40, 0x40, 0x40], [0x00, 0x00, 0x00]
];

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
  const lenBuf = Buffer.alloc(4); lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4); crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}
function encodeRgbPng(width, height, rgbBuf) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 2;
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgbBuf.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw, { level: 6 })), pngChunk('IEND', Buffer.alloc(0))]);
}
function unpackBits(src, expectedLen) {
  if (src.length === expectedLen) return src;
  const out = Buffer.alloc(expectedLen);
  let si = 0, di = 0;
  while (si < src.length && di < expectedLen) {
    const n = src.readInt8(si++);
    if (n >= 0) {
      const count = n + 1;
      const take = Math.min(count, src.length - si, expectedLen - di);
      src.copy(out, di, si, si + take);
      si += count; di += take;
    } else if (n !== -128) {
      const count = 1 - n;
      if (si >= src.length) break;
      const val = src[si++];
      const fill = Math.min(count, expectedLen - di);
      out.fill(val, di, di + fill); di += fill;
    }
  }
  return out;
}
function parseCastName(castInfoBuf) {
  if (!castInfoBuf || castInfoBuf.length < 24) return '';
  const dataOff = castInfoBuf.readUInt32BE(0);
  if (dataOff >= castInfoBuf.length || dataOff < 16 || dataOff + 2 > castInfoBuf.length) return '';
  const listCount = castInfoBuf.readUInt16BE(dataOff);
  if (listCount < 2 || listCount > 64) return '';
  const offsetsStart = dataOff + 2;
  const itemsStart = offsetsStart + (listCount + 1) * 4;
  if (itemsStart > castInfoBuf.length) return '';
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
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 32);
}

const buf = fs.readFileSync(exePath);
function readMmap(baseOff) {
  const mmapOff = buf.readUInt32LE(baseOff + 24);
  const hdrSz = buf.readUInt16LE(mmapOff + 8);
  const entrySz = buf.readUInt16LE(mmapOff + 10);
  const used = buf.readUInt32LE(mmapOff + 16);
  const entries = [];
  for (let i = 0; i < used; i++) {
    const eo = mmapOff + 8 + hdrSz + i * entrySz;
    entries.push({ id: i, tag: buf.subarray(eo, eo + 4).toString('ascii'), size: buf.readUInt32LE(eo + 4), offset: buf.readUInt32LE(eo + 8) });
  }
  return entries;
}

const lppaEntries = readMmap(0xa76fd);
const dictE = lppaEntries.find((e) => e.tag === 'tciD');
const dictStr = dictE ? buf.subarray(dictE.offset + 8, dictE.offset + 8 + dictE.size).toString('latin1') : '';
const paths = dictStr.match(/[A-Z]:\\[^\x00]+\.DIR/gi) || [];
const files = lppaEntries.filter((e) => e.tag === 'eliF');

const pantallas = [];
const textos = [];

files.forEach((fe, idx) => {
  const rawName = (paths[idx] || `ACHS_${idx}.DIR`).split('\\').pop();
  const key = rawName.replace(/\.dir$/i, '').toLowerCase();
  const entries = readMmap(fe.offset);
  const byId = new Map(entries.map((e) => [e.id, e]));
  const keyE = entries.find((e) => e.tag === '*YEK');
  const castToBitd = new Map();
  const castToStxt = new Map();
  if (keyE) {
    const kb = buf.subarray(keyE.offset + 8, keyE.offset + 8 + keyE.size);
    const khdr = kb.readUInt16LE(0), kentsz = kb.readUInt16LE(2), kused = kb.readUInt32LE(8);
    for (let i = 0; i < kused; i++) {
      const o = khdr + i * kentsz;
      if (o + 12 > kb.length) break;
      const secId = kb.readUInt32LE(o), castId = kb.readUInt32LE(o + 4), fcc = kb.subarray(o + 8, o + 12).toString('ascii');
      if (fcc === 'DTIB') castToBitd.set(castId, secId);
      else if (fcc === 'TXTS') castToStxt.set(castId, secId);
    }
  }
  let pCount = 0;
  for (const ce of entries) {
    if (ce.tag !== 'tSAC' || ce.size < 8) continue;
    const cb = buf.subarray(ce.offset + 8, ce.offset + 8 + ce.size);
    const dsz = cb.readUInt16BE(0), isz = cb.readUInt32BE(2);
    if (6 + dsz > cb.length) continue;
    const cdata = cb.subarray(6, 6 + dsz);
    const cinfo = isz > 0 && 6 + dsz + isz <= cb.length ? cb.subarray(6 + dsz, 6 + dsz + isz) : null;
    const ctype = cdata[0];
    const cname = parseCastName(cinfo);
    const nsuf = cname ? `_${safeSlug(cname)}` : '';

    if (ctype === 1 && cdata.length >= 22) {
      const bitd = byId.get(castToBitd.get(ce.id));
      if (!bitd || bitd.size === 0) continue;
      const rawPitch = cdata.readUInt16BE(2);
      const rowBytes = rawPitch & 0x3fff;
      const w = cdata.readInt16BE(10) - cdata.readInt16BE(6);
      const h = cdata.readInt16BE(8) - cdata.readInt16BE(4);
      if (w <= 0 || h <= 0 || w > 2048 || h > 2048 || rowBytes === 0) continue;
      let bpp = cdata.length >= 26 ? (cdata.readUInt16BE(24) || 1) : ((rawPitch & 0x8000) ? Math.round((rowBytes * 8) / w) : 1);
      const pixels = unpackBits(buf.subarray(bitd.offset + 8, bitd.offset + 8 + bitd.size), rowBytes * h);
      const rgb = Buffer.alloc(w * h * 3);
      for (let y = 0; y < h; y++) {
        const ro = y * rowBytes;
        for (let x = 0; x < w; x++) {
          let r = 255, g = 255, b = 255;
          if (bpp === 8) { const c = MAC8_PAL[pixels[ro + x] ?? 0] || [0,0,0]; r=c[0]; g=c[1]; b=c[2]; }
          else if (bpp === 4) { const by = pixels[ro+(x>>1)]??0; const c = MAC4_PAL[(x&1)?(by&15):(by>>4)&15]||[0,0,0]; r=c[0]; g=c[1]; b=c[2]; }
          else if (bpp === 1) { const v = ((pixels[ro+(x>>3)]??0) >> (7-(x&7))) & 1 ? 0 : 255; r=v; g=v; b=v; }
          else if (bpp === 16) { const p = ro+x*2; if (p+1<pixels.length){ const val=pixels.readUInt16BE(p); r=((val>>10)&31)*8; g=((val>>5)&31)*8; b=(val&31)*8; } }
          const di = (y * w + x) * 3;
          rgb[di]=r; rgb[di+1]=g; rgb[di+2]=b;
        }
      }
      const png = encodeRgbPng(w, h, rgb);
      const fname = `${key}_c${String(ce.id).padStart(4, '0')}${nsuf}_${w}x${h}.png`;
      fs.writeFileSync(path.join(outSprites, fname), png);
      if (w >= 300 && h >= 200) {
        fs.writeFileSync(path.join(outPantallas, fname), png);
        pantallas.push({ pelicula: rawName, nombre: cname || null, archivo: `pantallas/${fname}`, ancho: w, alto: h });
        pCount++;
      }
    }
    if (ctype === 3) {
      const stxt = byId.get(castToStxt.get(ce.id));
      if (stxt && stxt.size > 12) {
        const sb = buf.subarray(stxt.offset + 8, stxt.offset + 8 + stxt.size);
        const hl = sb.readUInt32BE(0), tl = sb.readUInt32BE(4);
        if (hl + tl <= sb.length && tl > 0) {
          const t = win1252.decode(sb.subarray(hl, hl + tl)).replace(/\r/g, '\n').trim();
          if (t.length > 0) textos.push({ pelicula: rawName, castId: ce.id, nombre: cname || null, texto: t });
        }
      }
    }
  }
  console.log(`[${idx+1}/${files.length}] ${rawName.padEnd(16)} -> Pantallas>=300x200: ${pCount}`);
});

fs.writeFileSync(path.join(outBase, 'achs_catalogo.json'), JSON.stringify({ pantallas, textos }, null, 2), 'utf8');
console.log(`Total pantallas ACHS.EXE: ${pantallas.length} | Textos STXT: ${textos.length}`);
