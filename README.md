# livistlaradesigner.com

Portafolio de **Lara Torres**, Senior Product Designer especializada en software de salud B2B.
Casos de estudio, forma de trabajo, laboratorio de proyectos y perfil, en español y en inglés.

**Sitio:** [www.livistlaradesigner.com](https://www.livistlaradesigner.com) · **LinkedIn:** [in/livistlara](https://www.linkedin.com/in/livistlara/)

## Stack

- [Astro](https://astro.build) 7 con salida estática.
- [Tailwind CSS](https://tailwindcss.com) 4, junto con tokens propios en `src/styles/global.css`.
- Sin React ni librerías de UI. Las interacciones son TypeScript y CSS propios: roadmap, carpetas de vidrio, comparador, herramientas flotantes y editor del titular.
- Bilingüe con el routing i18n nativo de Astro: español en `/` e inglés en `/en/`.

## Primeros pasos

Requisitos: Node 18 o superior. Para los scripts de contenido, también Python 3 y Google Chrome.

```bash
npm install
npm run dev        # servidor local en http://localhost:4400
npm run build      # genera el sitio estático en dist/
npm run preview    # sirve dist/ para revisarlo antes de publicar
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en el puerto 4400. |
| `npm run build` | Build de producción en `dist/`. |
| `npm run preview` | Sirve el build. |
| `npm run importar` | Regenera los casos de estudio (`src/content/`) a partir de las notas del vault de Obsidian. Ver [Contenido](#contenido). |
| `npm run og` | Genera las imágenes para compartir (1200 × 630) en `public/og/` con Chrome headless. |
| `npm run peeps` | Arma el sprite de personas del hero (`public/peeps/peeps.svg`) a partir de Open Peeps. |

## Estructura

```
src/
├── pages/          Rutas: index, sobre-mi, casos/[slug], en/…, 404 y sitemap.xml
├── vistas/         Cuerpo compartido de cada página (Inicio, SobreMi, Caso), montado por las rutas es/en
├── components/     Componentes Astro (roadmap, timeline, laboratorios, recomendaciones, foto, etc.)
├── layouts/        Base.astro: <head>, SEO, navbar y pie
├── content/        Casos de estudio en markdown (generados por `npm run importar`, no editar a mano)
│   └── en/         Versión en inglés
├── data/           Datos de la home y del perfil, por idioma (etapas, casos, laboratorios, herramientas, SEO…)
├── i18n/           Diccionario de textos de interfaz (ui.ts) y helpers de rutas por idioma
├── lib/            Utilidades compartidas (papel recortado, arte de las carpetas)
├── assets/         Imágenes optimizadas por Astro (capturas de casos, foto de perfil)
└── styles/         global.css: tokens de color, tipografía y patrones comunes
public/             Favicon, robots.txt, imágenes Open Graph y sprite de personas
scripts/            Importador del vault, generador de imágenes OG y utilidades de capturas
```

## Contenido

El texto de los casos de estudio tiene como fuente de verdad un vault de Obsidian, con una nota por caso en español y otra en inglés en `Casos/EN/`. `npm run importar` las convierte en `src/content/`:

- La ficha del caso sale de la sección `## Metadata`.
- Un bloque `**Cifras:**` (o `**Figures:**` en inglés) con líneas `- cifra · descripción` se convierte en las celdas de resultados.
- Lo que esté entre `%% … %%` (comentarios de Obsidian) no se publica.
- Si falta una nota en inglés, el español se genera igual y el script avisa qué falta.

Para cambiar el texto de un caso: editar la nota en el vault y correr `npm run importar`. Los archivos de `src/content/` se sobrescriben en cada importación.

El resto del contenido (home, perfil, roadmap, laboratorios, recomendaciones) vive en `src/data/*.ts`, con una versión por idioma.

## Idiomas

- Los textos de interfaz están en `src/i18n/ui.ts`, con claves iguales en `es` y `en`.
- Los componentes obtienen el idioma con `Astro.currentLocale`, a través de `idiomaDe(Astro)`.
- El selector ES / EN de la navbar lleva a la página equivalente del otro idioma.
- El español del sitio es latino neutro (tú), no rioplatense.

## SEO

- Dominio en `astro.config.mjs` (`site`). Con él se generan canónicas y `hreflang` absolutos.
- Descripciones para buscadores en `src/data/seo.ts`, de 155 caracteres o menos.
- Open Graph y tarjeta de X con imágenes propias por página (`public/og/`). Si cambian los títulos de los casos o la foto, hay que regenerarlas con `npm run og`.
- `/sitemap.xml` desde un endpoint propio, con las versiones de idioma enlazadas. `public/robots.txt` apunta a él.
- Datos estructurados `Person` (JSON-LD) en la home y en Sobre mí.

## Accesibilidad

- Se respeta `prefers-reduced-motion`: las animaciones se apagan o se reducen.
- Hay foco visible, un `h1` por página y etiquetas accesibles en los controles.
- Los modales usan `<dialog>` nativo.
- Las imágenes decorativas llevan `alt` vacío y las de contenido, una descripción.

## Créditos

- Ilustraciones de personas: [Open Peeps](https://www.openpeeps.com), de Pablo Stanley (CC0).
- Logos de herramientas: [Simple Icons](https://simpleicons.org) (CC0).
- Tipografías: Inter, JetBrains Mono y Source Serif 4 (Google Fonts).

© Lara Torres. El contenido de los casos de estudio, las imágenes y la marca personal no se pueden reutilizar sin permiso.
