"""Regenera src/content a partir de las notas del vault (la fuente de verdad del texto).

Español: Casos/Caso N - ….md       → src/content/casos y src/content/casos-simple
Inglés:  Casos/EN/Case N - ….md    → src/content/en/casos y src/content/en/casos-simple
(los marcadores en inglés están en MARCADORES; el contrato de formato lo describe la nota EN).

Uso: npm run importar
Pruebas: IMPORTAR_VAULT_ES / IMPORTAR_VAULT_EN apuntan a otra carpeta de notas.
Si faltan notas EN, avisa cuáles y sigue (el español se importa igual).
"""
import json
import os
import re
import unicodedata
from pathlib import Path

VAULT = Path(os.environ.get("IMPORTAR_VAULT_ES") or Path.home() / "Documents/Lara_brain/Portafolio/Casos")
VAULT_EN = Path(os.environ.get("IMPORTAR_VAULT_EN") or VAULT / "EN")
SITIO = Path(__file__).resolve().parent.parent / "src/content"

SLUGS = {
    "Caso 1": "registro-y-check-in",
    "Caso 2": "esquema-de-negocio",
    "Caso 3": "llamador-de-pacientes",
    "Caso 4": "web-institucional",
}

# Marcadores de cada idioma en las notas del vault. El resto del proceso es el mismo para los dos.
MARCADORES = {
    "es": {
        "vault": VAULT,
        "patron": "Caso *.md",
        "prefijo": "Caso",
        "titulo": "Título",
        "bajada": "Bajada",
        "cifras": "Cifras",
        "simple": "🌱 Lectura simple",
        "breve": "Versión breve",
        "pendientes": "Por completar",
        "salida": SITIO,
    },
    "en": {
        "vault": VAULT_EN,
        "patron": "Case *.md",
        "prefijo": "Case",
        "titulo": "Title",
        "bajada": "Subtitle",
        "cifras": "Figures",
        "simple": "🌱 Simple read",
        "breve": "Short version",
        "pendientes": "To do",
        "salida": SITIO / "en",
    },
}

SOLO_NEGRITA = re.compile(r"^\*\*([^*]+)\*\*$")
# Comentarios de Obsidian (%% … %%): notas de la autora que no se publican.
COMENTARIO = re.compile(r"%%.*?%%\n?", re.S)
# Bloque de cifras: "**Cifras:**" (en inglés "**Figures:**") seguido de líneas "- cifra · descripción".
def patron_cifras(etiqueta):
    return re.compile(rf"^\*\*{etiqueta}:\*\*\n((?:- .+\n?)+)", re.M)


SIGNOS = re.compile(r"([+−%×→])")


def cifras(texto, etiqueta):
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

    return patron_cifras(etiqueta).sub(celdas, texto)


def campo(texto, etiqueta):
    m = re.search(rf"^\*\*{etiqueta}:\*\*\s*(.+)$", texto, re.M)
    if not m:
        raise ValueError(f"falta el campo «{etiqueta}»")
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


def numero_de_caso(nota, idioma):
    """Número de caso a partir del nombre de la nota ("Caso 1 - …" / "Case 1 - …"), o None."""
    nombre = unicodedata.normalize("NFC", nota.name)
    m = re.match(rf"^{MARCADORES[idioma]['prefijo']} (\d+)\b", nombre)
    return f"Caso {m.group(1)}" if m else None


def importar(nota, idioma="es"):
    mk = MARCADORES[idioma]
    texto = unicodedata.normalize("NFC", nota.read_text(encoding="utf-8"))
    slug = SLUGS[numero_de_caso(nota, idioma)]

    ficha = [
        {"etiqueta": k, "valor": v}
        for k, v in re.findall(r"^- \*\*(.+?):\*\*\s*(.+)$", seccion(texto, "Metadata"), re.M)
    ]
    pendientes = re.findall(r"^- \[ \] (.+)$", seccion(texto, mk["pendientes"]), re.M)

    metadata = re.search(r"^## Metadata\s*$", texto, re.M)
    simple = re.search(rf"^## {re.escape(mk['simple'])}\s*$", texto, re.M)
    if not metadata or not simple:
        raise ValueError(f"falta «## Metadata» o «## {mk['simple']}»")
    inicio = metadata.end()
    inicio += re.search(r"^## ", texto[inicio:], re.M).start()
    fin_simple = re.search(rf"^## {re.escape(mk['pendientes'])}\s*$", texto, re.M)

    tecnica = limpiar(cifras(COMENTARIO.sub("", texto[inicio : simple.start()]), mk["cifras"]))
    lectura_simple = texto[simple.end() : fin_simple.start() if fin_simple else len(texto)]
    lectura_simple = re.sub(rf"^\*{mk['breve']}.*\*\s*$", "", lectura_simple, flags=re.M)
    lectura_simple = limpiar(COMENTARIO.sub("", lectura_simple))

    datos = {
        "titulo": campo(texto, mk["titulo"]),
        "bajada": campo(texto, mk["bajada"]),
        "ficha": ficha,
        "pendientes": pendientes,
    }
    salida = mk["salida"]
    for carpeta in ("casos", "casos-simple"):
        (salida / carpeta).mkdir(parents=True, exist_ok=True)
    (salida / "casos" / f"{slug}.md").write_text(frontmatter(datos) + tecnica, encoding="utf-8")
    (salida / "casos-simple" / f"{slug}.md").write_text(lectura_simple, encoding="utf-8")
    print(
        f"[{idioma}] {slug}: {len(tecnica.split())} palabras (técnica), {len(lectura_simple.split())} (simple), "
        f"{len(ficha)} campos de ficha"
    )


def importar_en():
    """Notas EN: opcionales. Avisa lo que falta y sigue; nunca corta el import del español."""
    if not VAULT_EN.is_dir():
        print(f"[en] Aviso: no existe {VAULT_EN}; no se importa el inglés (faltan los 4 casos).")
        return
    por_numero = {}
    for nota in sorted(VAULT_EN.glob(MARCADORES["en"]["patron"])):
        numero = numero_de_caso(nota, "en")
        if numero in SLUGS:
            por_numero[numero] = nota
    for numero, slug in SLUGS.items():
        nota = por_numero.get(numero)
        if not nota:
            print(f"[en] Aviso: falta la nota EN de «{numero}» ({slug}) en {VAULT_EN}")
            continue
        try:
            importar(nota, "en")
        except ValueError as error:
            print(f"[en] Aviso: «{nota.name}» incompleta, se omite ({error})")


if __name__ == "__main__":
    notas = sorted(VAULT.glob(MARCADORES["es"]["patron"]))
    if len(notas) != len(SLUGS):
        raise SystemExit(f"Esperaba {len(SLUGS)} casos en {VAULT} y encontré {len(notas)}")
    for nota in notas:
        try:
            importar(nota, "es")
        except ValueError as error:
            raise SystemExit(f"«{nota.name}»: {error}")
    importar_en()
