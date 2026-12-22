import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_R36 = path.join(ROOT, 'app/assets/plaza_ui/exe_recursos/plaza_exe_ne_r36_480x343.png');
const RES_DIR = path.join(ROOT, 'android/app/src/main/res');
const MASTER_OUT = path.join(ROOT, 'app/assets/plaza_ui/app_icon_512.png');
const FAVICON_OUT = path.join(ROOT, 'app/favicon.png');

// Sample average chalkboard color around the fountain edges (blended tone)
function sampleChalkboardHex() {
  const raw = execFileSync(
    'ffmpeg',
    [
      '-v', 'error',
      '-i', SRC_R36,
      '-vf', 'crop=192:284:18:20,crop=20:140:0:20,scale=1:1:flags=area',
      '-f', 'rawvideo',
      '-pix_fmt', 'rgb24',
      'pipe:1'
    ]
  );
  // Slight balance between dark top-left and mid chalkboard green
  const r = Math.round((raw[0] + 54) / 2);
  const g = Math.round((raw[1] + 84) / 2);
  const b = Math.round((raw[2] + 68) / 2);
  const hex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  return { r, g, b, hex };
}

function runFfmpeg(args) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
}

const bg = sampleChalkboardHex();
console.log(`Chalkboard background sampled: ${bg.hex} (${bg.r}, ${bg.g}, ${bg.b})`);

const tempCrop = path.join(ROOT, 'extraccion/salida/fountain_crop_tmp.png');
fs.mkdirSync(path.dirname(tempCrop), { recursive: true });

// Crop 198x286 at x=16, y=19 and apply a smooth elliptical radial feather so zero rectangular edges show
runFfmpeg([
  '-i', SRC_R36,
  '-vf',
  [
    'crop=198:286:16:19',
    'format=rgba',
    // Elliptical distance d from center: 0 at center, 1 at inscribed ellipse edge; solid inside d<=0.76, smooth fade 0.76..0.99
    "geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip((0.99-hypot((X-W/2)/(W*0.5),(Y-H/2)/(H*0.5)))/0.23,0,1)'"
  ].join(','),
  tempCrop
]);

// Build 512x512 square master (fountain height ~420px centered on chalkboard green)
runFfmpeg([
  '-f', 'lavfi', '-i', `color=c=0x${bg.hex.slice(1)}:s=512x512:d=1`,
  '-i', tempCrop,
  '-filter_complex', '[1:v]scale=-1:428:flags=lanczos[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2:shortest=1',
  '-frames:v', '1',
  MASTER_OUT
]);

// Build web favicon (64x64) with crisp circular badge look or full square
runFfmpeg([
  '-i', MASTER_OUT,
  '-vf', 'scale=64:64:flags=lanczos',
  FAVICON_OUT
]);

// Android mipmap densities
const DENSITIES = [
  { name: 'mipmap-mdpi', launcher: 48, fg: 108 },
  { name: 'mipmap-hdpi', launcher: 72, fg: 162 },
  { name: 'mipmap-xhdpi', launcher: 96, fg: 216 },
  { name: 'mipmap-xxhdpi', launcher: 144, fg: 324 },
  { name: 'mipmap-xxxhdpi', launcher: 192, fg: 432 }
];

for (const d of DENSITIES) {
  const dir = path.join(RES_DIR, d.name);
  fs.mkdirSync(dir, { recursive: true });

  // 1) Legacy square launcher icon (full bleed chalkboard + fountain)
  runFfmpeg([
    '-i', MASTER_OUT,
    '-vf', `scale=${d.launcher}:${d.launcher}:flags=lanczos`,
    path.join(dir, 'ic_launcher.png')
  ]);

  // 2) Legacy round launcher icon (clean anti-aliased circle mask)
  const s = d.launcher;
  const r = (s / 2) - 0.8;
  runFfmpeg([
    '-i', MASTER_OUT,
    '-vf',
    [
      `scale=${s}:${s}:flags=lanczos`,
      'format=rgba',
      `geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(${r}-hypot(X-${s / 2 - 0.5},Y-${s / 2 - 0.5}),0,1)'`
    ].join(','),
    path.join(dir, 'ic_launcher_round.png')
  ]);

  // 3) Adaptive foreground icon (108dp canvas, fountain fitted to 64% height inside safe circle!)
  const fgH = Math.round(d.fg * 0.64);
  runFfmpeg([
    '-f', 'lavfi', '-i', `color=c=0x00000000:s=${d.fg}x${d.fg}:d=1,format=rgba`,
    '-i', tempCrop,
    '-filter_complex', `[1:v]scale=-1:${fgH}:flags=lanczos[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2:shortest=1`,
    '-frames:v', '1',
    path.join(dir, 'ic_launcher_foreground.png')
  ]);
}

// Clean temp file
if (fs.existsSync(tempCrop)) fs.unlinkSync(tempCrop);

// Update Android adaptive background color to match chalkboard green seamlessly
const bgXmlPath = path.join(RES_DIR, 'values/ic_launcher_background.xml');
fs.writeFileSync(
  bgXmlPath,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${bg.hex}</color>\n</resources>\n`,
  'utf8'
);

console.log('Generated app_icon_512.png, favicon.png, 15 mipmap PNGs, and updated ic_launcher_background.xml.');
