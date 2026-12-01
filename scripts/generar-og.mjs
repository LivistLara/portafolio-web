// Genera las imágenes para compartir (Open Graph, 1200 × 630) en public/og/, con Chrome headless.
// Uso: npm run og   (requiere Google Chrome instalado; no agrega dependencias)
// Se corre a mano cuando cambian los títulos de los casos o la foto; las imágenes se commitean.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { destacados } from '../src/data/casos.ts';

const RAIZ = resolve(import.meta.dirname, '..');
const SALIDA = join(RAIZ, 'public/og');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(CHROME)) throw new Error(`No encontré Chrome en ${CHROME}`);
mkdirSync(SALIDA, { recursive: true });

const FOTO = join(RAIZ, 'src/assets/perfil/lara.png');
const logo = readFileSync(join(RAIZ, 'src/components/Logo.astro'), 'utf8')
  .match(/<svg[\s\S]*?<\/svg>/)[0]
  .replace(/class:list=\{[^}]*\}/, 'class="logo"');

const piezas = [
  {
    archivo: 'inicio-es',
    rotulo: 'Senior Product Designer · Salud B2B',
    titulo: 'Diseño productos de salud <em>que la gente realmente usa.</em>',
    foto: true,
  },
  {
    archivo: 'inicio-en',
    rotulo: 'Senior Product Designer · B2B Healthcare',
    titulo: 'I design healthcare products <em>people actually use.</em>',
    foto: true,
  },
  { archivo: 'sobre-mi-es', rotulo: 'Sobre mí', titulo: 'De la medicina al diseño de producto, <em>y del diseño a construir con IA.</em>', foto: true },
  { archivo: 'sobre-mi-en', rotulo: 'About me', titulo: 'From medicine to product design, <em>and from design to building with AI.</em>', foto: true },
  ...['es', 'en'].flatMap((idioma) =>
    destacados[idioma].map((c) => ({
      archivo: `${c.slug}-${idioma}`,
      rotulo: `${idioma === 'en' ? 'Case study' : 'Caso de estudio'} · ${c.contexto}`,
      titulo: c.gancho,
      metrica: c.metricas[0] ? `<b>${c.metricas[0].dato}</b> ${c.metricas[0].detalle}` : '',
      foto: false,
    })),
  ),
];

const html = (p) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;800&family=JetBrains+Mono:wght@500&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, sans-serif; color: #121212;
    background:
      radial-gradient(60% 70% at 0% 0%, rgb(118 82 238 / 0.14), transparent 70%),
      radial-gradient(55% 65% at 100% 100%, rgb(255 107 74 / 0.16), transparent 70%),
      linear-gradient(rgb(18 18 18 / 0.05) 1px, transparent 1px) 0 0 / 80px 80px,
      linear-gradient(90deg, rgb(18 18 18 / 0.05) 1px, transparent 1px) 0 0 / 80px 80px,
      #faf8f4; }
  .marco { position: absolute; inset: 56px; border: 1px solid rgb(18 18 18 / 0.14); }
  .marco i { position: absolute; width: 17px; height: 17px; }
  .marco i::before, .marco i::after { content: ''; position: absolute; background: rgb(18 18 18 / 0.5); }
  .marco i::before { left: 8px; top: 0; width: 1px; height: 17px; } .marco i::after { top: 8px; left: 0; height: 1px; width: 17px; }
  .marco i:nth-child(1) { left: -9px; top: -9px } .marco i:nth-child(2) { right: -9px; top: -9px }
  .marco i:nth-child(3) { left: -9px; bottom: -9px } .marco i:nth-child(4) { right: -9px; bottom: -9px }
  .logo { position: absolute; left: 104px; top: 100px; height: 44px; width: auto; color: #ff6a45; }
  .logo .logo-punto { fill: #5753dd; }
  .texto { position: absolute; left: 104px; top: 190px; width: ${p.foto ? 640 : 960}px; }
  .rotulo { display: inline-block; font: 500 17px 'JetBrains Mono', monospace; letter-spacing: 0.14em; text-transform: uppercase;
    color: #4c1fe6; margin-bottom: 26px; }
  h1 { font-weight: 800; font-size: ${p.foto ? 62 : 76}px; line-height: 1.0; letter-spacing: -0.05em; }
  h1 em { font-style: normal; color: #4c1fe6; }
  .metrica { margin-top: 30px; font-size: 26px; color: rgb(18 18 18 / 0.6); }
  .metrica b { color: #121212; background: rgb(76 31 230 / 0.14); padding: 0 8px; border-radius: 6px; font-weight: 600; }
  .dominio { position: absolute; left: 104px; bottom: 92px; font: 500 17px 'JetBrains Mono', monospace; letter-spacing: 0.08em; color: rgb(18 18 18 / 0.55); }
  .foto { position: absolute; right: 120px; top: 108px; width: 300px; height: 375px; rotate: -3deg;
    box-shadow: 0 2px 3px rgb(40 20 90 / 0.14), 0 26px 44px -22px rgb(40 20 90 / 0.5); }
  .foto img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; filter: grayscale(1) contrast(1.06); display: block; }
  .cinta { position: absolute; width: 130px; height: 34px; background: rgb(76 31 230 / 0.38); rotate: -38deg; }
  .cinta.a { left: -46px; top: 4px; } .cinta.b { right: -46px; bottom: 4px; }
</style></head><body>
  <div class="marco"><i></i><i></i><i></i><i></i></div>
  ${logo}
  <div class="texto"><span class="rotulo">${p.rotulo}</span><h1>${p.titulo}</h1>${p.metrica ? `<p class="metrica">${p.metrica}</p>` : ''}</div>
  <p class="dominio">livistlaradesigner.com</p>
  ${p.foto ? `<div class="foto"><img src="file://${FOTO}"><span class="cinta a"></span><span class="cinta b"></span></div>` : ''}
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
for (const p of piezas) {
  const fuente = join(tmp, `${p.archivo}.html`);
  writeFileSync(fuente, html(p));
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--virtual-time-budget=4000',
    '--window-size=1200,630',
    `--screenshot=${join(SALIDA, `${p.archivo}.png`)}`,
    `file://${fuente}`,
  ], { stdio: 'ignore' });
  console.log(`og/${p.archivo}.png`);
}

// Retrato para los datos estructurados (Person.image): la foto a color, liviana.
execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '800', FOTO, '--out', join(SALIDA, 'retrato.jpg')], {
  stdio: 'ignore',
});
console.log('og/retrato.jpg');
