// Capturas de la web institucional en producción (Caso 4).
// node scripts/capturar.mjs scripts/tomas/web-bilog.mjs src/assets/casos/web-institucional
const sitio = 'https://bilog.com.ar';

// Oculta lo que flota sobre la página (botón de WhatsApp) y baja hasta la sección pedida.
const preparar = (px = 0) => `
  document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]').forEach((a) => {
    if (getComputedStyle(a).position === 'fixed' || getComputedStyle(a.parentElement).position === 'fixed') a.style.display = 'none';
  });
  window.scrollTo(0, ${px});
  await new Promise((r) => setTimeout(r, 1000));
`;
const toma = (archivo, ruta, px = 0) => ({ archivo, url: `${sitio}${ruta}`, esperaInicial: 3000, js: preparar(px) });

export const tomas = [
  toma('home', '/'),
  toma('home-soluciones', '/', 2860),
  toma('consultorios', '/soluciones/consultorios'),
  toma('universidades', '/soluciones/universidades'),
  toma('planes', '/planes'),
  toma('recursos', '/recursos'),
];
