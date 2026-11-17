// Capturas del prototipo del Llamador (Caso 3).
// node scripts/capturar.mjs scripts/tomas/llamador.mjs src/assets/casos/llamador-de-pacientes
import { pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const proto = pathToFileURL(
  `${homedir()}/Library/Mobile Documents/com~apple~CloudDocs/Documents/Llamador/llamador-bilog-prototipo-v2 (1).html`,
).href;

// Saca del cuadro lo que es andamiaje del prototipo: onboarding, botones de demo y atajos.
const limpiar = `
  closeM('m-onboarding');
  document.querySelectorAll('button').forEach((b) => {
    if (/Demo ·|Volver a Configuración/.test(b.textContent)) b.style.display = 'none';
  });
  const atajos = document.querySelector('[onclick^="demoDni"]')?.parentElement.parentElement;
  if (atajos) atajos.style.display = 'none';
`;
const pausa = (ms) => `await new Promise((r) => setTimeout(r, ${ms}));`;
const toma = (archivo, js, extra = {}) => ({ archivo, url: proto, js: `${js} ${pausa(200)} ${limpiar}`, ...extra });
const totem = (paso) => ({ ancho: 1000, alto: 1000, recorte: { selector: `#totem-${paso}`, margen: 56 } });

export const tomas = [
  toma('totem-dni', "go('totem');", totem(1)),
  toma('totem-servicios', "go('totem'); demoDni('12345678');", totem(2)),
  toma('totem-confirmacion', `go('totem'); demoDni('12345678'); ${pausa(300)} document.querySelector('#totem-cats button').click();`, totem(3)),
  toma('tv-sala', `go('tv'); simulateTvLlamado(); ${pausa(4500)}`, { ancho: 1440, alto: 810 }),
  toma('operador', `go('llamador'); togglePuesto(); ${pausa(4500)}`),
  { archivo: 'configuracion-inicial', url: proto, js: "go('config');" },
  toma('configuracion-puestos', "go('config'); ctab('puestos');"),
  toma('configuracion-dispositivos', "go('config'); ctab('dispositivos');"),
  toma('agenda-profesional', "go('agenda');"),
];
