# Plan Técnico de Extracción — Proyecto "La Plaza" (Offline / HTML5 + Capacitor)

> **Regla de oro:** Todos los archivos originales en `..\` (`archivos plaza`) son de **solo lectura**. Todo el trabajo de extracción, conversión y empaquetado ocurre exclusivamente dentro de `huego\extraccion\`.

---

## 1. Herramientas detectadas en este PC

| Herramienta | Estado | Versión / Ruta | Uso en el proyecto |
| :--- | :--- | :--- | :--- |
| **Node.js + npm** | Disponible | `v26.13.0` / `npm 11.20.0` | Scripts de parseo (TXT→JSON), automatización de extracción, proyecto web (Vite) y Capacitor Android. |
| **FFmpeg + FFprobe** | Disponible | `9.1-full_build` (incluye decodificador `qdraw` Apple QuickDraw) | Conversión `.pic` → `.png`, `.wav` → `.mp3`/`.ogg`, `.mov` → `.mp4` (H.264/AAC). |
| **Git** | Disponible | Instalado (`C:\Program Files\Git\cmd\git.exe`) | Control de versiones del proyecto web/app. |
| **WinGet** | Disponible | Instalado | Instalar herramientas opcionales si hiciera falta (`ImageMagick`, `Python`, etc.). |
| **ImageMagick (`magick`)** | No instalado | — | Respaldo recomendado si algún `.pic` PICT v2 usa compresión no soportada por `ffmpeg qdraw`. (`winget install ImageMagick.ImageMagick`) |
| **Python / 7z / .NET** | No instalados | (`python` es solo alias de Microsoft Store) | No son obligatorios gracias a Node.js + FFmpeg; `ProjectorRays` tiene binario Windows precompilado (`.exe`). |

---

## 2. Plan de extracción por módulo

### A. Pueblo de la Prevención (`..\Pueblo de la Prevención\`)

Recursos externos sueltos + proyector Director 4.0 (`ACHS.EXE`):

1. **126 imágenes `.pic` (Apple QuickDraw PICT v2 en `MEDIOS\`) → `.png`**
   - **Opción 1 (ya instalada — FFmpeg `qdraw`):**
     ```powershell
     $src = "..\Pueblo de la Prevención\MEDIOS"
     $dst = ".\salida\pueblo_prevencion\imagenes"
     Get-ChildItem -LiteralPath $src -Filter "*.pic" | ForEach-Object {
       $out = Join-Path $dst ($_.BaseName + ".png")
       ffmpeg -hide_banner -loglevel error -y -c:v qdraw -i $_.FullName $out
     }
     ```
   - **Opción 2 (respaldo con ImageMagick si algún `.pic` falla por opcodes PICT v2 avanzados):**
     ```powershell
     winget install ImageMagick.ImageMagick
     magick mogrify -path ".\salida\pueblo_prevencion\imagenes" -format png "..\Pueblo de la Prevención\MEDIOS\*.pic"
     ```
   - *Nota:* Muchas imágenes vienen en pares `PHxEy.PIC` (color) y `PHxEyBN.PIC` (blanco y negro / máscara o estado). Mantener los nombres base normalizados en minúsculas.

2. **78 audios `.wav` (`MEDIOS\`) → `.mp3` (y opcional `.ogg`)**
   - Para máxima compatibilidad en WebView Android (Capacitor) y navegadores modernos, **MP3 (128 kbps)** funciona en el 100% de dispositivos sin codecs extra:
     ```powershell
     $src = "..\Pueblo de la Prevención\MEDIOS"
     $dst = ".\salida\pueblo_prevencion\audio"
     Get-ChildItem -LiteralPath $src -Filter "*.wav" | ForEach-Object {
       $out = Join-Path $dst ($_.BaseName.ToLower() + ".mp3")
       ffmpeg -hide_banner -loglevel error -y -i $_.FullName -c:a libmp3lame -q:a 4 $out
     }
     ```
   - *(Opcional `.ogg` Vorbis/Opus si se requiere looping sin gap en efectos cortos: `-c:a libvorbis -q:a 4`.)*

3. **2 videos `.mov` (`MEDIOS\`) → `.mp4` (H.264 + AAC)**
   - Convertir con perfil `baseline`/`main`, `yuv420p` y `+faststart` para reproducción fluida en Android WebView:
     ```powershell
     $src = "..\Pueblo de la Prevención\MEDIOS"
     $dst = ".\salida\pueblo_prevencion\video"
     Get-ChildItem -LiteralPath $src -Filter "*.mov" | ForEach-Object {
       $out = Join-Path $dst ($_.BaseName.ToLower() + ".mp4")
       ffmpeg -hide_banner -loglevel warning -y -i $_.FullName -c:v libx264 -pix_fmt yuv420p -profile:v main -c:a aac -b:a 128k -movflags +faststart $out
     }
     ```

4. **26 archivos `.txt` del diccionario (`TEXT_DIC\DIC_TAB*.TXT` y `DIC_IND.TXT`) → `diccionario.json`**
   - Formato observado en `DIC_TABA.TXT`: entradas separadas por `@Termino: Definición.` en codificación **Windows-1252 / Latin-1** (con saltos `\r\n` o `\r`). Algunos archivos de letras sin entradas (`F`, `J`, `K`, `L`, `Q`, `R`, `U`, `X`, `Y`, `Z`) pesan 0 bytes y deben omitirse.
   - Se parsea directamente con un script Node.js (`scripts/parse_diccionario.mjs`) que genera `salida/pueblo_prevencion/diccionario/diccionario.json` agrupado por letra y como lista buscable.

5. **Lógica y escenas internas de `ACHS.EXE` (Director 4.0 `PJ93`)**
   - Extraer la película interna `.dir` + scripts Lingo con **ProjectorRays** (ver sección B) hacia `salida/pueblo_prevencion/director/` para reconstruir los hotspots, pantallas y eventos del juego.

---

### B. Cuentos (`..\Cuentos\`) — 6 proyectores Macromedia Director 4.0 (`PJ93`)

Todos los cuentos están compilados como proyectores Win16 `NE` autocontenidos (`PJ93` / `XFIR`):

| Carpeta destino en `salida/cuentos/` | Archivo original (`.exe`) | Título |
| :--- | :--- | :--- |
| `el_senor/` | `Cuentos\El senor\PALABRAS.EXE` | *El Señor de Señores* |
| `el_viento_y_el_sol/` | `Cuentos\El viento y el sol\VIENTO.EXE` | *El Viento y el Sol* |
| `los_flamencos/` | `Cuentos\Los flamencos\FLAME.EXE` | *Los Flamencos* |
| `los_monos/` | `Cuentos\Los monos\GORROS.EXE` | *Los Monos* |
| `medio_kilo_de_azucar/` | `Cuentos\Medio kilo de azúcar\GMONO.EXE` | *Medio Kilo de Azúcar* |
| `una_trenza_tan_larga/` | `Cuentos\Una trenza tan larga\TRENZA.EXE` | *Una Trenza Tan Larga* |

#### Herramientas recomendadas para Director 4.0 (`PJ93`)
1. **Extractor de película + descompilador Lingo:** **ProjectorRays** (`projectorrays.exe`, open-source, https://github.com/ProjectorRays/ProjectorRays) o **Shockky / DirOpener**.
   - `ProjectorRays` lee directamente proyectores `PJ93`/`XFIR`, extrae el archivo `.dir` interno y descompila los scripts **Lingo** a texto legible (`.ls`), lo cual permite ver exactamente qué página pasa a cuál, qué sonido suena al hacer clic y qué animaciones se disparan.
2. **Extractor de cast members (bitmaps, paletas, sonidos, textos):** **DirectorCastRipper** o **ScummVM `extract_director`** / **Shockwave/Director Cast Extractor** (o script Node.js sobre los chunks `BITD`, `CLUT`, `snd `, `STXT` del archivo `.dir` extraído).
   - *Tip:* En Director 4.0 los bitmaps suelen usar paletas indexadas de 8 bits (256 colores, chunk `CLUT` o paleta estándar Mac/Win). Extraer respetando la paleta evita colores invertidos.

#### Organización interna recomendada por cada cuento
```text
salida/cuentos/<nombre_cuento>/
├── raw/          # .dir extraído del proyector .exe
├── sprites/      # PNGs de fondos, personajes y botones (ya con paleta aplicada)
├── audio/        # MP3/WAV de narración y efectos
├── textos/       # Textos extraídos (STXT)
├── scripts/      # Lingo descompilado (.ls) para referencia de interactividad
└── manifest.json # Mapa de páginas, hotspots, audios y transiciones para el motor HTML5
```

---

### C. Hub / Menú Visual de "La Plaza" (100% Offline, sin servidor)

**Qué se OMITE por completo:**
- Toda la carpeta `La Plaza\INSTALA\` (excepto si se quisiera revisar algún ícono), `La Plaza\Isdn\`, `SERVIDOR.EXE`, `CLIENTE.EXE`, `CPLAZA.EXE`, `PLAZADLL.DLL`, `UUCP`, `UUCICO*`, `TELEFONO.*`, `PLAZA.INI`, `CONFIGUR.INI`, `TELEFONO.INI` y los correos de listas `listas.plaza.cl`.

**Cómo armar el Hub visual offline en HTML5/CSS/JS:**
1. **Fuente rápida y limpia (`La Plaza\MANUAL\Contenido\IMG*`):**
   - El manual ya incluye **468 imágenes `.gif`** sueltas y listas para web (escenarios de La Plaza, íconos de Kiosco, Museo, botones, flechas y capturas de los ambientes descritos en `III-a.htm` a `III-e.htm`).
   - Copiar únicamente los gráficos útiles (escena principal de La Plaza, íconos de Kiosco y Museo, botones de navegación) a `salida/la_plaza/hub_manual/`.
2. **Fuente nativa opcional (`La Plaza\La Plaza\PLAZA.EXE`):**
   - Es un ejecutable Win16 `NE` (Visual Basic 3.0). Se pueden extraer sus recursos gráficos embebidos (`RT_BITMAP`, `RT_ICON`) con **Resource Hacker** o un pequeño script Node.js lector de tablas de recursos `NE` hacia `salida/la_plaza/sprites_exe/` si se quieren los sprites exactos del ejecutable original sin compresión GIF.
3. **Diseño del Hub unificado en la app web:**
   - Pantalla principal interactiva ("La Plaza") con zonas clicables/táctiles (SVG overlay o botones posicionados responsivos) solo para los módulos locales activos:
     - **Kiosco** → Selector de los 6 cuentos interactivos (`Cuentos`).
     - **Museo** → Acceso a *Pueblo de la Prevención* (y escalable al resto de programas del CD en fases futuras).
     - *(Correo UUCP y Centro Cultural se omiten o se muestran como edificios decorativos/informativos sin red.)*

---

## 3. Orden recomendado de ejecución (Primeros comandos)

1. **Probar FFmpeg `qdraw` con 1 archivo `.pic`** de `Pueblo de la Prevención` para confirmar si decodifica los PICT v2 sin necesidad de instalar ImageMagick.
2. **Convertir en lote los recursos externos de `Pueblo de la Prevención`**: `.pic` → `.png`, `.wav` → `.mp3`, `.mov` → `.mp4`.
3. **Ejecutar el script Node.js para convertir `TEXT_DIC\*.TXT` → `diccionario.json`**.
4. **Inspeccionar/seleccionar los gráficos de `La Plaza\MANUAL\`** para el Hub principal.
5. **Descargar `ProjectorRays` (Windows)** en `huego\extraccion\herramientas\` para descomponer los 6 `.exe` de `Cuentos` y `ACHS.EXE`.
