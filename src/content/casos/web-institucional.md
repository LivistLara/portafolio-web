---
titulo: "Del diseño a producción: el proyecto en el que dejé de entregar pantallas y empecé a entregar código"
bajada: "Durante años, mi trabajo terminaba en un handoff. En el rediseño de la web institucional de Bilog, por primera vez, terminó en producción. Esta es la historia de mi salto al vibe coding: cómo diseñé, construí y llevé a un sitio real la nueva cara de la marca, con la IA como equipo de desarrollo."
ficha: [{"etiqueta": "Rol", "valor": "Diseñadora UX/UI senior, con mis inicios como frontend junior. Diseño e implementación de punta a punta"}, {"etiqueta": "Alcance", "valor": "Research visual, dirección de marca, sistema de diseño, tokens, UI library, brandbook, voz y tono, prototipado, implementación en código, contenido editorial y documentación"}, {"etiqueta": "Producto", "valor": "Web institucional de Bilog, software odontológico B2B"}, {"etiqueta": "Tipo", "valor": "Rediseño completo, del prototipo HTML al codebase en producción"}, {"etiqueta": "Stack", "valor": "Astro 5, Tailwind v4, shadcn, Aceternity UI y componentes React"}, {"etiqueta": "Herramientas", "valor": "Claude en terminal con agentes y skills propios (entre ellos UI UX Pro Max), Higgsfield (vía MCP) para imágenes con IA, 21st.dev, herramientas de comentario sobre el código, Obsidian como segundo cerebro, Playwright y Git"}, {"etiqueta": "Período", "valor": "Aprox. 3 meses, entre junio y septiembre de 2026"}, {"etiqueta": "Equipo", "valor": "Trabajo individual. El contenido de las páginas fue provisto por el equipo de producto"}, {"etiqueta": "Estado", "valor": "En producción, con iteración activa"}]
pendientes: ["Capturas: moodboard, antes y después, styleguide, UI library, brandbook, imágenes IA con su referencia", "Link al sitio en vivo", "Versión EN (lectura técnica y simple)"]
---

## El resultado, primero
<div class="metricas-caso" role="list">
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">4</p><p class="metrica-texto">audiencias con voz de marca propia y su página de soluciones</p></div>
  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">12</p><p class="metrica-texto">artículos escritos para la sección de recursos</p></div>
</div>

- **Un sitio en producción**, no un prototipo: home, cuatro páginas de soluciones por audiencia (consultorios, clínicas, universidades y auditoría odontológica), landings de módulos, captación, solicitud de demo y blog.
- **Un sistema de diseño que se ejecuta**, con tokens primitivos, una UI library construida con atomic design y un styleguide vivo dentro del propio sitio.
- **Un brandbook pensado para escalar** más allá de la web, hacia el propio producto.
- **Una voz de marca sistematizada** para cuatro audiencias distintas.
- **Fotografía generada con IA** bajo criterio de marca.
- **Una sección de recursos** con research de competidores y artículos propios, pensada para fidelizar.
- **Accesibilidad auditada**, también con skills de IA propios.
- **Más engagement**, con una mejora notable en el acceso al blog y a los recursos que ayudan a los usuarios a familiarizarse con el producto.

La web anterior no contaba con una medición clara, así que no hay una línea base para comparar en números. Lo que sí se observa desde el lanzamiento es un mayor compromiso de los usuarios con el sitio y su contenido.

## Contexto: una web que hablaba de funciones
Bilog tiene veinte años de trayectoria y lo usan más de 1.500 clínicas y consultorios en Argentina. Pero su web contaba otra historia: una lista de funcionalidades, una estética de software heredado y páginas que, con el tiempo, habían quedado desactualizadas o directamente rotas.

El brief proponía un giro claro, resumido en una frase que guió todo el proyecto: *"No estamos diseñando una web para mostrar funcionalidades. Estamos diseñando una web para generar confianza, explicar valor y convertir visitas en demos."* Cada sección tenía que plantear un problema real del odontólogo y mostrar la prueba de que Bilog lo resuelve.

El desafío de diseño era grande. Pero el verdadero salto estaba en otro lado: esta vez, el diseño no iba a terminar en un archivo para que otro lo construyera.

## Antes de diseñar: mirar afuera
Para construir una línea visual propia, primero armé un **moodboard de referentes**. De cada uno destilé algo puntual: de OcluCRM, cómo un producto vertical puede ser minimalista sin aburrir; de Vercel, la claridad estructural y la tipografía protagonista; de ElevenLabs, la densidad de información con elegancia; de Runway, un hero con movimiento y narrativa. Tan importante como lo que tomé fue lo que descarté: una referencia copiada entera es un clon, mientras que tomar su estructura y dejar su paleta y su tono es una decisión de marca.

En paralelo investigué componentes en **21st.dev** y en librerías de motion, para entender qué patrones de interacción podían sumar al sitio sin volverlo pesado.

## El salto: de entregar pantallas a entregar código
Hasta este proyecto, mi rol terminaba en Figma: diseñaba, documentaba y entregaba. Acá decidí recorrer el camino completo, apoyándome en la IA como equipo de desarrollo.

Me encargué de punta a punta del diseño y de la implementación del portal, con todas sus secciones y vistas. El contenido de las páginas llegó definido por el equipo de producto; todo lo demás, desde la estructura y la interfaz hasta el código, pasó por mis manos. Fue también mi inicio como frontend junior.

**Primero, validar rápido.** Arranqué con un prototipo HTML independiente para mostrarle al cliente la dirección visual sin esperar a un desarrollo. Exploré también una versión en React, pero la prioridad era tener un archivo que se pudiera seguir editando, así que la iteración se concentró en el HTML. Cumplió su objetivo y, una vez validada la dirección, quedó superado.

**Después, construir de verdad.** Migré el diseño al codebase real en Astro, sección por sección y en ramas separadas, trabajando con Claude desde la terminal. Con el tiempo armé un método propio:
- **Yo definía y validaba; la IA ejecutaba.** Corría el sitio en local y revisaba cada cambio. Antes de seguir, cada edición se verificaba sin errores y, en las etapas finales, también en el navegador con Playwright.
- **Comentar sobre el sitio real.** Instalé dentro del propio código herramientas que me permitían señalar y comentar elementos directamente sobre la página corriendo, para pedir cambios puntuales sin ambigüedad. La página de planes, por ejemplo, se reconstruyó en más de 30 rondas de feedback de este tipo.
- **Agentes y skills con roles claros.** Delegué en un agente de frontend las integraciones más pesadas y en un agente de diseño de prototipos la exploración visual, y los corregía a mitad de tarea cuando se desviaban del pedido.
- **Contexto como infraestructura.** Documenté en Obsidian cada decisión, cada componente y cada sesión de trabajo, incluida una especificación técnica escrita para que cualquier agente o desarrollador pudiera implementar los componentes sin ambigüedad.
- **Reglas que protegen el sistema.** Siempre reutilizar el sistema de diseño, documentar en el styleguide todo componente nuevo y nunca instalar las dependencias de un código de referencia pegado, sino adaptar el patrón visual con lo que ya existe.

## De la propuesta al sistema: tokens, UI library y styleguide
No me quedé en una propuesta de design system: lo llevé a una estructura que el código pudiera consumir.

**Tokens primitivos.** Definí los tokens necesarios para la base de la UI (color, tipografía, espaciado, radios, sombras, efectos de vidrio, movimiento, gradientes y modo oscuro), de modo que toda la web compartiera los mismos cimientos y se mantuviera consistente de una página a otra. Adopté la nomenclatura que esperan las primitivas de shadcn, resignando algo de expresividad a cambio de que todo funcione sin capas de traducción.

**Una UI library con atomic design.** Construí la librería de componentes en átomos, moléculas y organismos. Las piezas pequeñas, como botones, cajas de íconos o badges, se combinan en moléculas y estas en organismos como el hero, las cards o el CTA final. Así, un ajuste en una pieza base se propaga a todos sus usos.

**Librerías acopladas con criterio.** Integré **shadcn** como base de componentes accesibles y **Aceternity UI** para los patrones de motion, adaptándolos al sistema propio en lugar de sumar dependencias pesadas.

**Un styleguide que se ejecuta.** La página `/styleguide` del sitio es la fuente de verdad visual: cada componente nuevo se documenta ahí con un ejemplo vivo.

Algunas decisiones que definen el sistema:
- **Vidrio nombrado por lo que hay detrás.** Encontré cinco copias del mismo efecto de vidrio que habían divergido sin que nadie lo decidiera. La causa era el nombre: al llamarlos por componente, nadie veía que eran el mismo material. Los reorganicé en cinco niveles nombrados según qué hay detrás de la superficie.
- **Variantes que se encienden, no componentes duplicados.** Las cinco páginas de audiencia comparten los mismos organismos y cada una activa solo las variantes que necesita.
- **Fuente única para todo dato compartido.** Contacto, links a la app, cifras públicas, íconos y logos viven en un solo lugar.
- **Tema de tres estados** (sistema, claro u oscuro) que reacciona en vivo a la preferencia del dispositivo.

## Una marca que se ve y una marca que habla
**Lo visual.** La dirección se apoyó en cuatro atributos: amigable, minimalista, innovador y centrado en el problema, con la confianza como emoción principal. Algunas decisiones marcaron el carácter: el naranja de las referencias se reemplazó por un violeta como acento innovador, junto al azul histórico de la marca; el hero se construyó primero oscuro y, tras el rechazo del cliente, volvió a tonos claros conservando una aurora animada; y los botones pasaron de forma de píldora a un radio más sobrio, de producto.

**Lo verbal.** El contenido llegó del equipo de producto, y mi trabajo fue sistematizar su voz y su tono para cuatro audiencias (consultorios, clínicas, universidades y auditoría odontológica), de modo que cualquier texto nuevo se escriba en el registro correcto. La base es común: voseo rioplatense, el producto siempre en relación con lo que es del lector ("tu consultorio", "tus pacientes") y el problema nombrado antes que la solución. El verbo de la promesa es casi siempre **ordenar**, no optimizar ni potenciar.

## Un brandbook para escalar
Para que el trabajo no quedara atado a la web, armé un **brandbook** que reúne el objetivo de la marca, la voz y el tono, la línea fotográfica y los tokens primarios del sistema. Documenta no solo los valores, sino el porqué de cada uno y lo que se descartó, que es lo que permite sostener las decisiones en el tiempo.

Su objetivo es la escalabilidad: que la misma identidad pueda replicarse en otras aplicaciones y, sobre todo, en la propia app del producto que la web busca vender, para que la experiencia sea una sola desde la landing hasta el uso diario.

## Imágenes con IA, con criterio de marca
Reemplacé las imágenes provisorias por fotografía generada con IA mediante Higgsfield, conectado vía MCP. Partí de referencias de fotografía clínica dental que definían enfoque, paleta y tratamiento de luz, y las usé como guía de estilo, no como copia.

La decisión clave fue que **el acento de marca gana sobre la referencia**. Tres referencias traían puntos focales cálidos (una corbata roja, una morada, una blusa naranja) y en los tres casos los reemplacé por azul cobalto. El punto focal de color de una foto es una decisión de marca: con tres acentos distintos en una misma página, se habrían visto como fotos de stock sin criterio.

## Contenido que fideliza: la sección de recursos
La web no solo tenía que convertir: también tenía que construir una relación con el odontólogo. Para eso diseñé una sección de recursos editoriales.

Partí de un **research con benchmarking de los blogs de tres competidores**, comparados en quince criterios, desde el modelo de blog y la cantidad de categorías hasta la extensión real de los artículos y la proporción entre contenido de valor y contenido comercial. Con esas conclusiones definí las categorías y una plantilla de artículo, y escribí **12 artículos** sobre problemas reales de gestión: los errores más comunes, qué indicadores mirar, cómo reducir el ausentismo, cómo fidelizar pacientes o cómo ordenar los cobros, entre otros. El objetivo es que el odontólogo encuentre valor antes de pensar en el producto, y que esa confianza favorezca su fidelidad con la marca.

## Accesibilidad desde la base
El sitio se auditó con foco visible universal, secciones nombradas y un solo título principal por página, y respeta sin excepciones la preferencia de reducir movimiento. Para lograrlo, establecí como regla que ninguna animación transporte información: así se puede apagar todo el movimiento sin perder contenido. Además de la revisión manual, sumé chequeos de accesibilidad con **skills propios de IA**, como UI UX Pro Max.

## Lo que me llevo
Este proyecto puso a prueba lo que sabía y me obligó a aprender algo nuevo. Aprendí a trabajar con **Git Flow**: ramas por funcionalidad, cambios integrados de forma ordenada y un historial que cuenta cómo creció el producto. Y, sobre todo, entendí mucho mejor la perspectiva de quien programa: cómo se organiza el código, cómo se acopla al flujo de ramas y por qué una decisión de diseño bien estructurada facilita todo lo que viene después.

El vibe coding no reemplazó mi criterio de diseño: lo llevó hasta producción.
