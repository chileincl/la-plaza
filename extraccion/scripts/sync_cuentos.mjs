import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcRoot = path.resolve(__dirname, '..', 'salida', 'cuentos');
const dstRoot = path.resolve(__dirname, '..', '..', 'app', 'assets', 'cuentos');
const outGlobalJson = path.resolve(__dirname, '..', '..', 'app', 'data', 'cuentos.json');

fs.mkdirSync(dstRoot, { recursive: true });
fs.mkdirSync(path.dirname(outGlobalJson), { recursive: true });

const resumenPath = path.join(srcRoot, 'resumen_cuentos.json');
if (!fs.existsSync(resumenPath)) {
  console.log('No existe resumen_cuentos.json todavía. Ejecuta primero extract_cuentos.mjs');
  process.exit(0);
}

const resumen = JSON.parse(fs.readFileSync(resumenPath, 'utf8'));
const cuentosCatalogo = [];

for (const c of resumen) {
  const srcCuento = path.join(srcRoot, c.id);
  const dstCuento = path.join(dstRoot, c.id);
  const dstPantallas = path.join(dstCuento, 'pantallas');
  const dstAudios = path.join(dstCuento, 'audio');
  fs.mkdirSync(dstPantallas, { recursive: true });
  fs.mkdirSync(dstAudios, { recursive: true });

  const pantallasOut = [];
  for (const p of c.pantallas || []) {
    const srcFile = path.join(srcCuento, p.archivo);
    if (!fs.existsSync(srcFile)) continue;
    const fname = path.basename(p.archivo);
    fs.copyFileSync(srcFile, path.join(dstPantallas, fname));
    pantallasOut.push({
      memberNum: p.memberNum,
      nombre: p.nombre || null,
      ancho: p.ancho,
      alto: p.alto,
      ruta: `assets/cuentos/${c.id}/pantallas/${fname}`
    });
  }

  const audiosOut = [];
  for (const a of c.audios || []) {
    const srcFile = path.join(srcCuento, a.archivo);
    if (!fs.existsSync(srcFile)) continue;
    const fname = path.basename(a.archivo);
    fs.copyFileSync(srcFile, path.join(dstAudios, fname));
    audiosOut.push({
      memberNum: a.memberNum,
      nombre: a.nombre || null,
      ruta: `assets/cuentos/${c.id}/audio/${fname}`
    });
  }

  const manifest = {
    id: c.id,
    codigo: c.exe,
    titulo: c.titulo,
    color: c.color,
    colorHex: c.colorHex,
    totalPantallas: pantallasOut.length,
    totalAudios: audiosOut.length,
    totalTextos: (c.textos || []).length,
    pantallas: pantallasOut,
    audios: audiosOut,
    textos: c.textos || [],
    imagenes: pantallasOut.map((p) => p.ruta)
  };

  fs.writeFileSync(path.join(dstCuento, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  cuentosCatalogo.push(manifest);
  console.log(`Cuento sincronizado (${c.id}): ${pantallasOut.length} pantallas, ${audiosOut.length} audios, ${manifest.totalTextos} textos`);
}

fs.writeFileSync(
  outGlobalJson,
  JSON.stringify({ generado: new Date().toISOString(), totalCuentos: cuentosCatalogo.length, cuentos: cuentosCatalogo }, null, 2),
  'utf8'
);
console.log(`Catálogo global guardado en ${outGlobalJson}`);
