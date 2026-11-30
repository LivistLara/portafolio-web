// Arma el sprite de personas de la multitud del hero: public/peeps/peeps.svg.
//
// Fuente: Open Peeps, de Pablo Stanley (https://www.openpeeps.com), licencia CC0 (dominio público).
// Descarga 20 ilustraciones de 240 × 324, y las junta como <symbol id="peep-0" … "peep-19">.
//
// Qué hace con cada una:
//  - Saca la declaración XML, los comentarios, <title>, <desc> y todos los id (se repiten entre archivos).
//  - Redondea los números a 1 decimal (el archivo pasa de ~500 KB a una fracción).
//  - Negro → style="fill:var(--peep-trazo)" y blanco → style="fill:var(--peep-relleno)". Tiene que ser
//    `style` y no un atributo de presentación: var() solo funciona en CSS, y las propiedades custom
//    heredan hacia adentro del <use>, así cada persona se pinta con sus propios colores.
//  - Las figuras de BATA (ver más abajo) reciben --peep-ropa en el torso y un estetoscopio oculto.
//  - El contorno (feMorphology + feFlood blanco) se unifica en UN filtro compartido, `peep-halo`. Ojo: un filtro
//    se resuelve en el árbol original, no dentro del <use>, así que su color NO puede ser por persona: sale de
//    --peep-halo, que se define en el contenedor del sprite (MultitudHero lo pone al tono de la loma).
//
// Uso: npm run peeps   (o: node scripts/peeps.mjs). Node ≥ 18, sin dependencias.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1';
const IDS = [
  '381d6479-f5b5-49ca-82f3-474c87c62996',
  '9df39fca-20db-4273-bf7e-488d04a13321',
  '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
  '3ccafa92-f479-4885-a6fb-0af92993b7f6',
  '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
  '3f775475-8920-4f55-b7c1-16bf192a0b1f',
  'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
  '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
  '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
  '6669baf9-e6d8-476b-abd4-e3d52517aee8',
  '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
  '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8',
  'da0b3073-d6fd-46d2-a1f6-747fbfedf2b1',
  'd9738cd5-9685-47c4-9eab-e004c4d83776',
  '706557e0-8408-4b07-bcab-2968cf4c493e',
  '45a054f3-181d-4746-983d-12be5078e2f0',
  '38ab3806-883c-4868-9198-a1db96941d06',
  '6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e',
  'c5d7e55b-3899-4297-8632-a5f6a186ac05',
  '25b3470e-e046-42f5-9b36-591d37e72d28',
];

// Figuras con torso de bata (blazer largo sobre remera): su fondo de torso usa --peep-ropa, que por defecto
// es el relleno de la persona, y el odontólogo lo pone blanco. Cada una trae un estetoscopio oculto
// (se muestra con --peep-esteto: inline). Las coordenadas son del viewBox 240 × 324 de cada símbolo.
const BATA = {
  10: 'M120,158 C108,190 114,226 132,232 C150,226 156,190 144,158 M132,232 m-6,4 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0',
  17: 'M120,158 C108,190 114,226 132,232 C150,226 156,190 144,158 M132,232 m-6,4 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0',
};

const salida = resolve(dirname(fileURLToPath(import.meta.url)), '../public/peeps/peeps.svg');

const redondear = (s) =>
  s.replace(/-?\d+\.\d+/g, (n) => {
    const v = Math.round(parseFloat(n) * 10) / 10;
    return Object.is(v, -0) ? '0' : String(v);
  });

function simplificar(svg, i) {
  // Solo lo que está después de </defs>: el filtro propio se descarta y se usa el compartido.
  let cuerpo = svg.slice(svg.indexOf('</defs>') + '</defs>'.length, svg.lastIndexOf('</svg>'));
  if (i in BATA) {
    cuerpo = cuerpo.replace(/(<g id="body\/[^"]*"[^>]*>\s*<path[^>]*?)fill="#FFFFFF"/, '$1fill="#ROPA"');
  }
  cuerpo = cuerpo
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<desc>[\s\S]*?<\/desc>/g, '')
    .replace(/\sid="[^"]*"/g, '')
    .replace(/filter="url\(#outline\)"/g, 'filter="url(#peep-halo)"')
    // Números solo dentro de d, transform y points (no toca el resto de los atributos).
    .replace(/\s(d|transform|points)="([^"]*)"/g, (_, a, v) => ` ${a}="${redondear(v)}"`)
    .replace(/fill="#000000"/gi, 'style="fill:var(--peep-trazo)"')
    .replace(/fill="#ROPA"/g, 'style="fill:var(--peep-ropa,var(--peep-relleno))"')
    .replace(/fill="#FFFFFF"/gi, 'style="fill:var(--peep-relleno)"')
    // Cualquier otro color suelto (hay un detalle azul en una de las figuras) se lleva al trazo.
    .replace(/fill="#[0-9a-f]{6}"/gi, 'style="fill:var(--peep-trazo)"')
    .replace(/>\s+</g, '><')
    .trim();
  const esteto = i in BATA
    ? `<path d="${BATA[i]}" fill="none" stroke-width="3" stroke-linecap="round" style="stroke:var(--peep-trazo);display:var(--peep-esteto,none)"/>`
    : '';
  return `<symbol id="peep-${i}" viewBox="0 0 240 324">${cuerpo}${esteto}</symbol>`;
}

const simbolos = [];
for (const [i, id] of IDS.entries()) {
  const r = await fetch(`${BASE}/${id}.svg`);
  if (!r.ok) throw new Error(`No se pudo bajar ${id}: ${r.status}`);
  simbolos.push(simplificar(await r.text(), i));
}

const filtro =
  '<filter id="peep-halo" x="-20%" y="-20%" width="140%" height="140%">' +
  '<feMorphology in="SourceAlpha" result="dilated" operator="dilate" radius="3"/>' +
  '<feFlood style="flood-color:var(--peep-halo,#fff)" result="halo"/>' +
  '<feComposite in="halo" in2="dilated" operator="in" result="outline"/>' +
  '<feMerge><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>' +
  '</filter>';

const archivo =
  `<!-- Open Peeps, de Pablo Stanley (https://www.openpeeps.com). Licencia CC0: dominio público.\n` +
  `     Sprite generado con scripts/peeps.mjs (npm run peeps): no se edita a mano.\n` +
  `     Los colores salen de --peep-trazo y --peep-relleno, definidos en cada persona. -->\n` +
  `<svg xmlns="http://www.w3.org/2000/svg"><defs>${filtro}</defs>\n${simbolos.join('\n')}\n</svg>\n`;

mkdirSync(dirname(salida), { recursive: true });
writeFileSync(salida, archivo);
console.log(`peeps.svg: ${(archivo.length / 1024).toFixed(1)} KB`);
