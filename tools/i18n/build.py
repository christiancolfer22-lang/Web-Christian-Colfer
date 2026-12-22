#!/usr/bin/env python3
"""Genera las versiones en inglés, francés y portugués de la web.

El español (archivos .html de la raíz) es el original. Este script:
  1. Lee cada página en español.
  2. Sustituye cada texto por su traducción de tools/i18n/pages.json.
  3. Ajusta rutas, idioma y etiquetas hreflang, y escribe en/, fr/ y pt/.

Uso:
  python3 tools/i18n/build.py           # genera las traducciones
  python3 tools/i18n/build.py --check   # lista textos en español que aún no tienen traducción

Los textos de los elementos interactivos (curso, libro, testimonios) no están
aquí: viven en assets/js/i18n/<idioma>.js.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PAGES = ['index.html', 'curso.html', 'libro.html', 'testimonios.html']
LANGS = {'en': 'en_US', 'fr': 'fr_FR', 'pt': 'pt_BR'}
SITE = 'https://christiancolfer.com/'
ATTRS = ('alt', 'content', 'aria-label', 'placeholder', 'title', 'data-quote', 'data-subject', 'data-body', 'data-wa')

TEXT_RE = re.compile(r'>([^<>]+)<')
ATTR_RE = re.compile(r'\b(' + '|'.join(ATTRS) + r')="([^"]*)"')
SKIP_BLOCK_RE = re.compile(r'<(script|style|svg)\b.*?</\1>', re.S)
NOT_TEXT = ('assets/', '../assets/', 'http', 'width=')
HAS_WORD = re.compile(r'[A-Za-zÁÉÍÓÚÑáéíóúñ]{2,}')


def load_strings():
    data = json.loads((ROOT / 'tools/i18n/pages.json').read_text(encoding='utf-8'))
    keep = set(data.get('keep', []))
    table = {}
    for row in data['strings']:
        table[row['es']] = row
    return table, keep


def fragments(src):
    """Textos traducibles de una página: nodos de texto y atributos con texto."""
    body = SKIP_BLOCK_RE.sub(lambda m: '<' + m.group(1) + '></' + m.group(1) + '>', src)
    out = []
    for m in TEXT_RE.finditer(body):
        t = m.group(1).strip()
        if HAS_WORD.search(t):
            out.append(t)
    for m in ATTR_RE.finditer(body):
        t = m.group(2).strip()
        if HAS_WORD.search(t) and not t.startswith(NOT_TEXT):
            out.append(t)
    return out


def translate(src, lang, table, keep, missing):
    def tr(text):
        key = text.strip()
        if not HAS_WORD.search(key) or key in keep:
            return text
        row = table.get(key)
        if not row or not row.get(lang):
            missing.add(key)
            return text
        lead = text[:len(text) - len(text.lstrip())]
        trail = text[len(text.rstrip()):]
        return lead + row[lang] + trail

    parts = re.split(r'(<(?:script|style|svg)\b.*?</(?:script|style|svg)>)', src, flags=re.S)
    for i in range(0, len(parts), 2):
        seg = parts[i]
        seg = TEXT_RE.sub(lambda m: '>' + tr(m.group(1)) + '<', seg)
        seg = ATTR_RE.sub(lambda m: m.group(1) + '="' + (m.group(2) if m.group(2).startswith(NOT_TEXT) else tr(m.group(2))) + '"', seg)
        parts[i] = seg
    return ''.join(parts)


def localize(src, lang, page):
    src = src.replace('<html lang="es">', '<html lang="' + lang + '">', 1)
    src = src.replace('content="es_ES"', 'content="' + LANGS[lang] + '"')
    src = src.replace('assets/js/i18n/es.js', 'assets/js/i18n/' + lang + '.js')
    src = re.sub(r'(href|src|content)="assets/', r'\1="../assets/', src)
    path = '' if page == 'index.html' else page
    src = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="' + SITE + lang + '/' + path + '">', src)
    return src


def main():
    table, keep = load_strings()
    if '--check' in sys.argv:
        seen, todo = set(), []
        for page in PAGES:
            for t in fragments((ROOT / page).read_text(encoding='utf-8')):
                if t in seen or t in keep:
                    continue
                seen.add(t)
                row = table.get(t)
                if not row or any(not row.get(l) for l in LANGS):
                    todo.append(t)
        print(json.dumps(todo, ensure_ascii=False, indent=1))
        print(len(todo), 'textos sin traducir', file=sys.stderr)
        return
    missing = set()
    for lang in LANGS:
        (ROOT / lang).mkdir(exist_ok=True)
        for page in PAGES:
            src = (ROOT / page).read_text(encoding='utf-8')
            out = localize(translate(src, lang, table, keep, missing), lang, page)
            (ROOT / lang / page).write_text(out, encoding='utf-8')
    if missing:
        print('AVISO: textos sin traducir (se dejaron en español):', file=sys.stderr)
        for m in sorted(missing):
            print('  ' + m, file=sys.stderr)
        sys.exit(1)
    print('Traducciones generadas en', ', '.join(LANGS))


if __name__ == '__main__':
    main()
