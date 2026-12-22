import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const mediosDir = path.resolve(__dirname, '..', '..', '..', 'Pueblo de la Prevención', 'MEDIOS');
const pendPath = path.resolve(__dirname, '..', 'pic_pendientes.txt');
const outImgDir = path.resolve(__dirname, '..', 'salida', 'pueblo_prevencion', 'imagenes');

fs.mkdirSync(outImgDir, { recursive: true });

/* === Pure Node PNG Encoder === */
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

function unpackPackBitsRow(buf, offset, packedLen, rowBytes) {
  const out = Buffer.alloc(rowBytes);
  let si = offset;
  const end = offset + packedLen;
  let di = 0;
  while (si < end && di < rowBytes) {
    const n = buf.readInt8(si++);
    if (n >= 0) {
      const count = n + 1;
      const take = Math.min(count, end - si, rowBytes - di);
      buf.copy(out, di, si, si + take);
      si += count;
      di += take;
    } else if (n !== -128) {
      const count = 1 - n;
      if (si >= end) break;
      const val = buf[si++];
      const fill = Math.min(count, rowBytes - di);
      out.fill(val, di, di + fill);
      di += fill;
    }
  }
  return out;
}

function decodePictV2(buf) {
  if (buf.length < 560) throw new Error('Archivo demasiado pequeño');
  let p = 512;
  const picTop = buf.readInt16BE(p + 2);
  const picLeft = buf.readInt16BE(p + 4);
  const picBot = buf.readInt16BE(p + 6);
  const picRight = buf.readInt16BE(p + 8);
  const picW = picRight - picLeft;
  const picH = picBot - picTop;
  if (picW <= 0 || picH <= 0 || picW > 4096 || picH > 4096) {
    throw new Error(`Dimensiones PICT inválidas: ${picW}x${picH}`);
  }
  p += 10;

  // Header PICT v2: 0011 02ff 0c00 + 24 bytes
  if (buf.readUInt16BE(p) === 0x0011 && buf.readUInt16BE(p + 2) === 0x02ff) {
    p += 4;
    if (buf.readUInt16BE(p) === 0x0c00) p += 26;
  } else {
    throw new Error('No es PICT v2 estándar');
  }

  const canvas = Buffer.alloc(picW * picH * 3, 255);
  let drewSomething = false;

  while (p + 2 <= buf.length) {
    if (p & 1) p++; // PICT v2 opcodes están alineados a 2 bytes
    if (p + 2 > buf.length) break;
    const op = buf.readUInt16BE(p);
    p += 2;

    if (op === 0x00ff) break; // EndOfPicture
    if (op === 0x0000 || op === 0x001e || op === 0x0038) continue; // NOP / DefHilite
    if (op === 0x0001) {
      // Clip region
      const rgnSize = buf.readUInt16BE(p);
      p += rgnSize;
      continue;
    }
    if (op === 0x00a0) {
      p += 2; // ShortComment
      continue;
    }
    if (op === 0x00a1) {
      // LongComment: kind(2), size(2), data(size)
      const len = buf.readUInt16BE(p + 2);
      p += 4 + len;
      continue;
    }
    if (op === 0x0098 || op === 0x0099 || op === 0x0090 || op === 0x0091) {
      const hasRgn = op === 0x0099 || op === 0x0091;
      const isPacked = op === 0x0098 || op === 0x0099;
      const rawRowBytes = buf.readUInt16BE(p);
      const isPixMap = (rawRowBytes & 0x8000) !== 0;
      const rowBytes = rawRowBytes & 0x3fff;
      const bTop = buf.readInt16BE(p + 2);
      const bLeft = buf.readInt16BE(p + 4);
      const bBot = buf.readInt16BE(p + 6);
      const bRight = buf.readInt16BE(p + 8);
      const bw = bRight - bLeft;
      const bh = bBot - bTop;
      p += 10;

      let pixelSize = 1;
      let palette = [[255, 255, 255], [0, 0, 0]];

      if (isPixMap) {
        // Rest of PixMap: pmVersion(2), packType(2), packSize(4), hRes(4), vRes(4),
        // pixelType(2), pixelSize(2), cmpCount(2), cmpSize(2), planeBytes(4), pmTable(4), pmReserved(4) = 36 bytes
        pixelSize = buf.readUInt16BE(p + 18);
        p += 36;

        // ColorTable: ctSeed(4), ctFlags(2), ctSize(2) + (ctSize + 1) * 8 bytes
        const ctFlags = buf.readUInt16BE(p + 4);
        const ctSize = buf.readUInt16BE(p + 6);
        p += 8;
        palette = Array.from({ length: Math.max(256, ctSize + 1) }, () => [0, 0, 0]);
        for (let i = 0; i <= ctSize; i++) {
          const val = buf.readUInt16BE(p);
          const r = buf.readUInt16BE(p + 2) >> 8;
          const g = buf.readUInt16BE(p + 4) >> 8;
          const b = buf.readUInt16BE(p + 6) >> 8;
          p += 8;
          const idx = (ctFlags & 0x8000) ? i : (val & 0xff);
          palette[idx] = [r, g, b];
        }
      }

      // srcRect(8), dstRect(8), mode(2)
      const sTop = buf.readInt16BE(p);
      const sLeft = buf.readInt16BE(p + 2);
      const dTop = buf.readInt16BE(p + 8);
      const dLeft = buf.readInt16BE(p + 10);
      const dBot = buf.readInt16BE(p + 12);
      const dRight = buf.readInt16BE(p + 14);
      p += 18;

      if (hasRgn) {
        const rgnSz = buf.readUInt16BE(p);
        p += rgnSz;
      }

      const dstW = dRight - dLeft;
      const dstH = dBot - dTop;

      for (let row = 0; row < bh; row++) {
        let rowData;
        if (!isPacked || rowBytes < 8) {
          rowData = buf.subarray(p, p + rowBytes);
          p += rowBytes;
        } else {
          const bc = rowBytes > 250 ? buf.readUInt16BE(p) : buf[p];
          p += rowBytes > 250 ? 2 : 1;
          rowData = unpackPackBitsRow(buf, p, bc, rowBytes);
          p += bc;
        }

        const dstY = (dTop - picTop) + (row - (sTop - bTop));
        if (dstY < 0 || dstY >= picH) continue;

        for (let col = 0; col < Math.min(bw, dstW); col++) {
          const srcX = col + (sLeft - bLeft);
          const dstX = (dLeft - picLeft) + col;
          if (srcX < 0 || dstX < 0 || dstX >= picW) continue;

          let c = [255, 255, 255];
          if (pixelSize === 8) {
            c = palette[rowData[srcX] ?? 0] || [0, 0, 0];
          } else if (pixelSize === 4) {
            const by = rowData[srcX >> 1] ?? 0;
            const idx = (srcX & 1) === 0 ? (by >> 4) & 0x0f : by & 0x0f;
            c = palette[idx] || [0, 0, 0];
          } else if (pixelSize === 2) {
            const by = rowData[srcX >> 2] ?? 0;
            const idx = (by >> (6 - (srcX & 3) * 2)) & 0x03;
            c = palette[idx] || [0, 0, 0];
          } else if (pixelSize === 1) {
            const by = rowData[srcX >> 3] ?? 0;
            const bit = (by >> (7 - (srcX & 7))) & 1;
            c = palette[bit] || (bit ? [0, 0, 0] : [255, 255, 255]);
          }
          const di = (dstY * picW + dstX) * 3;
          canvas[di] = c[0];
          canvas[di + 1] = c[1];
          canvas[di + 2] = c[2];
        }
      }
      drewSomething = true;
      continue;
    }

    if (op === 0x009a || op === 0x009b) {
      // DirectBitsRect / DirectBitsRgn (16/32-bit direct RGB)
      const hasRgn = op === 0x009b;
      p += 4; // baseAddr
      const rowBytes = buf.readUInt16BE(p) & 0x3fff;
      const bTop = buf.readInt16BE(p + 2);
      const bLeft = buf.readInt16BE(p + 4);
      const bBot = buf.readInt16BE(p + 6);
      const bRight = buf.readInt16BE(p + 8);
      const bw = bRight - bLeft;
      const bh = bBot - bTop;
      const packType = buf.readUInt16BE(p + 12);
      const pixelSize = buf.readUInt16BE(p + 28);
      const cmpCount = buf.readUInt16BE(p + 30);
      p += 46;
      const dTop = buf.readInt16BE(p + 8);
      const dLeft = buf.readInt16BE(p + 10);
      p += 18;
      if (hasRgn) p += buf.readUInt16BE(p);

      for (let row = 0; row < bh; row++) {
        let rowData;
        if (packType === 1 || rowBytes < 8) {
          rowData = buf.subarray(p, p + rowBytes);
          p += rowBytes;
        } else {
          const bc = rowBytes > 250 ? buf.readUInt16BE(p) : buf[p];
          p += rowBytes > 250 ? 2 : 1;
          const expected = pixelSize === 32 ? bw * cmpCount : rowBytes;
          rowData = unpackPackBitsRow(buf, p, bc, expected);
          p += bc;
        }
        const dstY = (dTop - picTop) + row;
        if (dstY < 0 || dstY >= picH) continue;
        for (let col = 0; col < bw; col++) {
          const dstX = (dLeft - picLeft) + col;
          if (dstX < 0 || dstX >= picW) continue;
          let r = 0, g = 0, b = 0;
          if (pixelSize === 32) {
            const off = cmpCount === 4 ? bw : 0;
            r = rowData[off + col] ?? 0;
            g = rowData[off + bw + col] ?? 0;
            b = rowData[off + bw * 2 + col] ?? 0;
          } else if (pixelSize === 16) {
            const val = rowData.readUInt16BE(col * 2);
            r = ((val >> 10) & 0x1f) * 8;
            g = ((val >> 5) & 0x1f) * 8;
            b = (val & 0x1f) * 8;
          }
          const di = (dstY * picW + dstX) * 3;
          canvas[di] = r; canvas[di + 1] = g; canvas[di + 2] = b;
        }
      }
      drewSomething = true;
      continue;
    }

    // Unknown opcode -> stop if we already drew pixels, else report
    if (drewSomething) break;
    throw new Error(`Opcode PICT no soportado: 0x${op.toString(16).padStart(4, '0')} en offset ${p - 2}`);
  }

  if (!drewSomething) throw new Error('No se encontraron datos de imagen');
  return { width: picW, height: picH, png: encodeRgbPng(picW, picH, canvas) };
}

const rawPend = fs.readFileSync(pendPath);
const pendTxt = (rawPend[0] === 0xff && rawPend[1] === 0xfe)
  ? rawPend.subarray(2).toString('utf16le')
  : rawPend.toString('utf8');
const pendientes = pendTxt.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

const okList = [];
const failList = [];

for (const fname of pendientes) {
  const src = path.join(mediosDir, fname);
  if (!fs.existsSync(src)) {
    failList.push({ fname, reason: 'No existe en MEDIOS' });
    continue;
  }
  try {
    const res = decodePictV2(fs.readFileSync(src));
    const outName = fname.replace(/\.pic$/i, '.png').toLowerCase();
    fs.writeFileSync(path.join(outImgDir, outName), res.png);
    okList.push({ fname, outName, dims: `${res.width}x${res.height}` });
  } catch (err) {
    failList.push({ fname, reason: err.message });
  }
}

console.log(`=== DECODIFICADOR PICT v2 NATIVO ===`);
console.log(`Convertidos OK: ${okList.length} / ${pendientes.length}`);
console.log(`Fallidos:       ${failList.length}`);
if (failList.length > 0) {
  for (const f of failList) console.log(`  [FAIL] ${f.fname}: ${f.reason}`);
}
// Actualizar pic_pendientes.txt en UTF-8 limpio (solo los que realmente falten)
fs.writeFileSync(pendPath, failList.map((f) => f.fname).join('\n'), 'utf8');
