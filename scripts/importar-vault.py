"""Regenera src/content a partir de las notas del vault (la fuente de verdad del texto).

Uso: npm run importar
"""
import json
import re
import unicodedata
from pathlib import Path

VAULT = Path.home() / "Documents/Lara_brain/Portafolio/Casos"
SITIO = Path(__file__).resolve().parent.parent / "src/content"

SLUGS = {
    "Caso 1": "registro-y-check-in",
    "Caso 2": "esquema-de-negocio",
    "Caso 3": "llamador-de-pacientes",
    "Caso 4": "web-institucional",
}

SOLO_NEGRITA = re.compile(r"^\*\*([^*]+)\*\*$")
# Comentarios de Obsidian (%% … %%): notas de la autora que no se publican.
COMENTARIO = re.compile(r"%%.*?%%\n?", re.S)
# Bloque de cifras: "**Cifras:**" seguido de líneas "- cifra · descripción".
CIFRAS = re.compile(r"^\*\*Cifras:\*\*\n((?:- .+\n?)+)", re.M)
SIGNOS = re.compile(r"([+−%×→])")


def cifras(texto):
    """Convierte cada bloque de cifras en las celdas de resultados del sitio (.metricas-caso)."""

    def celdas(m):
        filas = []
        for linea in m.group(1).strip().splitlines():
            cifra, _, detalle = linea[2:].partition(" · ")
            cifra = SIGNOS.sub(r'<span class="metrica-signo">\1</span>', cifra.strip())
            filas.append(
                f'  <div class="metrica-caso" role="listitem"><p class="metrica-cifra">{cifra}</p>'
                f'<p class="metrica-texto">{detalle.strip()}</p></div>'
            )
        return '<div class="metricas-caso" role="list">\n' + "\n".join(filas) + "\n</div>\n"

    return CIFRAS.sub(celdas, texto)


def campo(texto, etiqueta):
    m = re.search(rf"^\*\*{etiqueta}:\*\*\s*(.+)$", texto, re.M)
    if not m:
        raise SystemExit(f"Falta el campo «{etiqueta}»")
    return m.group(1).strip()


def seccion(texto, titulo):
    """Devuelve el contenido de un `## titulo` hasta el siguiente `## `."""
    m = re.search(rf"^## {re.escape(titulo)}\s*$", texto, re.M)
    if not m:
        return ""
    resto = texto[m.end():]
    fin = re.search(r"^## ", resto, re.M)
    return resto[: fin.start()] if fin else resto


def limpiar(cuerpo):
    lineas = []
    for linea in cuerpo.splitlines():
        if linea.strip() == "---":
            continue
        if linea.startswith("> ") and lineas and lineas[-1].startswith("> "):
            lineas.append(">")
        m = SOLO_NEGRITA.match(linea.strip())
        lineas.append(f"### {m.group(1)}" if m else linea.rstrip())
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lineas)).strip() + "\n"


def frontmatter(datos):
    return "---\n" + "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in datos.items()) + "\n---\n\n"


def importar(nota):
    texto = unicodedata.normalize("NFC", nota.read_text(encoding="utf-8"))
    slug = SLUGS[unicodedata.normalize("NFC", nota.name)[:6]]

    ficha = [
        {"etiqueta": k, "valor": v}
        for k, v in re.findall(r"^- \*\*(.+?):\*\*\s*(.+)$", seccion(texto, "Metadata"), re.M)
    ]
    pendientes = re.findall(r"^- \[ \] (.+)$", seccion(texto, "Por completar"), re.M)

    inicio = re.search(r"^## Metadata\s*$", texto, re.M).end()
    inicio += re.search(r"^## ", texto[inicio:], re.M).start()
    simple = re.search(r"^## 🌱 Lectura simple\s*$", texto, re.M)
    fin_simple = re.search(r"^## Por completar\s*$", texto, re.M)

    tecnica = limpiar(cifras(COMENTARIO.sub("", texto[inicio : simple.start()])))
    lectura_simple = texto[simple.end() : fin_simple.start() if fin_simple else len(texto)]
    lectura_simple = re.sub(r"^\*Versión breve.*\*\s*$", "", lectura_simple, flags=re.M)
    lectura_simple = limpiar(COMENTARIO.sub("", lectura_simple))

    (SITIO / "casos" / f"{slug}.md").write_text(
        frontmatter(
            {
                "titulo": campo(texto, "Título"),
                "bajada": campo(texto, "Bajada"),
                "ficha": ficha,
                "pendientes": pendientes,
            }
        )
        + tecnica,
        encoding="utf-8",
    )
    (SITIO / "casos-simple" / f"{slug}.md").write_text(lectura_simple, encoding="utf-8")
    print(f"{slug}: {len(tecnica.split())} palabras (técnica), {len(lectura_simple.split())} (simple), {len(ficha)} campos de ficha")


if __name__ == "__main__":
    notas = sorted(VAULT.glob("Caso *.md"))
    if len(notas) != len(SLUGS):
        raise SystemExit(f"Esperaba {len(SLUGS)} casos en {VAULT} y encontré {len(notas)}")
    for nota in notas:
        importar(nota)
