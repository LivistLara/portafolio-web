# Portafolio web — instrucciones para Claude

Astro. Contenido de origen en `~/Documents/Lara_brain/Portafolio/`. Referencia visual prioritaria: `~/Documents/Design Teardown.md`.

## Reparto de trabajo entre modelos

La sesión principal (Opus) razona, decide en conjunto con la usuaria y revisa. Lo mecánico se delega:

| Tarea | Modelo | Cómo | Esfuerzo |
|---|---|---|---|
| Búsquedas, lectura de archivos, mapear secciones/tokens, encontrar dónde vive algo | **Haiku** | `Agent` tipo `Explore`, `model: haiku` | bajo — pedir respuesta breve con `archivo:línea` |
| Implementar un cambio ya decidido (CSS, componentes Astro, ajustes de copy) | **Sonnet** | `Agent` tipo `general-purpose`, `model: sonnet` | medio; alto solo si toca animación/JS o varios componentes |
| Dirección visual, elegir entre opciones, crítica de diseño, revisar el diff de Sonnet | **Opus** (principal) | inline, con los skills `impeccable` / `frontend-design` | — |

Criterios:
- Un cambio de 1–2 líneas que Opus ya tiene en contexto se hace inline: delegar cuesta más que hacerlo.
- El brief para Sonnet debe ser cerrado: archivos, valores exactos (tokens, px, easing), estados a cubrir y qué **no** tocar. Sin decisiones de diseño abiertas.
- Opus revisa el diff de cada implementación antes de darla por terminada y la valida con la usuaria (build con `npm run build` cuando aplique).
- Las decisiones de diseño se confirman con la usuaria antes de implementarse.

## Convenciones
- Rama de trabajo actual: `feature/ADD-STYLES2`. No commitear sin que la usuaria lo pida.
- Textos en español latino **neutro** (tú: «Conoce», «Escríbeme»). Nada de rioplatense (vos: «Conocé», «Escribime»).
