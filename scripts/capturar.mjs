// Saca capturas con Chrome en modo headless, sin dependencias.
// Uso: node scripts/capturar.mjs <tomas.mjs> <carpeta-de-salida> [escala]
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PUERTO = 9333;
const [archivoTomas, salida, escala = '2'] = process.argv.slice(2);
if (!archivoTomas || !salida) {
  console.error('Uso: node scripts/capturar.mjs <tomas.mjs> <carpeta-de-salida> [escala]');
  process.exit(1);
}

const { tomas } = await import(pathToFileURL(resolve(archivoTomas)).href);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const perfil = mkdtempSync(join(tmpdir(), 'capturas-'));
const chrome = spawn(
  CHROME,
  ['--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, '--hide-scrollbars', '--no-first-run', '--mute-audio', 'about:blank'],
  { stdio: 'ignore' },
);

async function abrirPestana() {
  for (let intento = 0; intento < 50; intento++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PUERTO}/json/new?about:blank`, { method: 'PUT' });
      if (r.ok) return await r.json();
    } catch {}
    await espera(200);
  }
  throw new Error('Chrome no respondió');
}

try {
  const pestana = await abrirPestana();
  const ws = new WebSocket(pestana.webSocketDebuggerUrl);
  await new Promise((ok, mal) => {
    ws.onopen = ok;
    ws.onerror = mal;
  });

  let id = 0;
  const pendientes = new Map();
  const eventos = new Map();
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pendientes.has(msg.id)) {
      const { ok, mal } = pendientes.get(msg.id);
      pendientes.delete(msg.id);
      msg.error ? mal(new Error(msg.error.message)) : ok(msg.result);
    } else if (msg.method && eventos.has(msg.method)) {
      eventos.get(msg.method)();
      eventos.delete(msg.method);
    }
  };
  const cdp = (method, params = {}) =>
    new Promise((ok, mal) => {
      pendientes.set(++id, { ok, mal });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evaluar = async (expression) => {
    const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };

  await cdp('Page.enable');
  await cdp('Network.enable');
  await cdp('Network.setBlockedURLs', { urls: ['*react-grab*'] });
  await cdp('Emulation.setEmulatedMedia', {
    features: [
      { name: 'prefers-reduced-motion', value: 'reduce' },
      { name: 'prefers-color-scheme', value: 'light' },
    ],
  });
  mkdirSync(salida, { recursive: true });

  for (const toma of tomas) {
    const { ancho = 1440, alto = 900 } = toma;
    await cdp('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: Number(escala), mobile: false });
    const cargada = new Promise((ok) => eventos.set('Page.loadEventFired', ok));
    await cdp('Page.navigate', { url: toma.url });
    await Promise.race([cargada, espera(20000)]);
    await evaluar('document.fonts.ready.then(() => true)');
    await espera(toma.esperaInicial ?? 1500);
    if (toma.js) await evaluar(`(async () => { ${toma.js} })()`);
    await espera(toma.espera ?? 700);
    // recorte: { selector, margen } encuadra la toma en ese elemento, desde el borde superior.
    let clip;
    if (toma.recorte) {
      const { selector, margen = 48 } = toma.recorte;
      const r = await evaluar(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x, ancho: r.width, fin: r.bottom }; })()`);
      clip = { x: Math.max(0, r.x - margen), y: 0, width: r.ancho + margen * 2, height: Math.min(alto, r.fin + margen), scale: 1 };
    }
    const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, ...(clip && { clip }) });
    writeFileSync(join(salida, `${toma.archivo}.png`), Buffer.from(data, 'base64'));
    console.log(`${toma.archivo}.png  ${ancho}x${alto} @${escala}x`);
  }
  ws.close();
} finally {
  chrome.kill();
  await espera(300);
  rmSync(perfil, { recursive: true, force: true });
}
