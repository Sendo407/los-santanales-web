"""Divide la carta en PDF del cliente en los cuatro PDF que enlaza la web (public/pdf/)
y hace otros cuatro en inglés, con el mismo diseño y las traducciones de src/i18n/en.ts.

Uso:  pip install pymupdf fonttools brotli
      python3 tools/dividir-carta.py "ruta/a/carta-los-santanales.pdf"

Páginas esperadas: 1 portada · 2-4 carta · 5 postres · 6-7 vinos · 8 menú para grupos.
Si la carta nueva no las tiene en ese orden, el script se para sin escribir nada.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import pymupdf
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / 'public/pdf'
NEGRO, GRIS, TEXTO = (0x15 / 255,) * 3, (0x5C / 255,) * 3, (0x3A / 255,) * 3
EJE = 207  # centro de lo escrito en el original (algo a la izquierda del centro de la página)
ESPERADO = ['La carta', 'Entrantes fríos', 'Entrantes calientes', 'Pescados', 'Postres', 'Vinos por copas', 'Champagne', 'Menú para grupos']
ALERGENOS = [
    'Todos los platos pueden contener trazas de cereales con gluten, huevo, pescado,',
    'soja, leche, cacahuetes, frutos secos, apio, mostaza, sésamo, crustáceos,',
    'moluscos, altramuces y sulfitos. Pregúntanos por los alérgenos de cada plato.',
]

original = pymupdf.open(sys.argv[1])
plano = lambda s: ''.join(s.split()).lower()
if len(original) != 8 or any(plano(t) not in plano(p.get_text()) for t, p in zip(ESPERADO, original)):
    sys.exit('Las páginas no son las esperadas: revisa el reparto antes de dividir.')

tmp = Path(tempfile.mkdtemp())
def fuente(paquete, archivo):
    f = TTFont(RAIZ / f'node_modules/@fontsource/{paquete}/files/{archivo}.woff2')
    f.flavor = None
    f.save(tmp / f'{archivo}.ttf')
    return pymupdf.Font(fontfile=str(tmp / f'{archivo}.ttf'))
allura = fuente('allura', 'allura-latin-400-normal')
montserrat = fuente('montserrat', 'montserrat-latin-400-normal')
ligera = fuente('montserrat', 'montserrat-latin-300-normal')

def escribir(pag, texto, y, f, cuerpo, color, x=None, derecha=None):
    ancho = f.text_length(texto, cuerpo)
    x = x if x is not None else derecha - ancho if derecha else EJE - ancho / 2
    w = pymupdf.TextWriter(pag.rect, color=color)
    w.append((x, y), texto, font=f, fontsize=cuerpo)
    w.write_text(pag)

def quitar(pag, zona):
    """Borra solo el texto de la zona: ni el fondo ni las líneas ni el logo."""
    pag.add_redact_annot(zona, fill=False)
    pag.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)

# --- Inglés -------------------------------------------------------------
_dic = json.loads(subprocess.run(
    ['node', '--no-warnings', '--input-type=module', '-e', "import {en,vinosEn} from './src/i18n/en.ts';console.log(JSON.stringify({en,vinosEn}))"],
    cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
EN, VINOS = _dic['en'], _dic['vinosEn']
# Lo que en el PDF está escrito distinto que en la web, y lo que solo sale en el PDF.
EN_PDF = {
    'Conserva 6/8': EN['En conserva, 6/8 piezas'],
    'Reservas 918 54 28 15': 'Bookings +34 918 54 28 15',
    'Los Santanales de Casado · C/ Recaredo Collar, 28440 Guadarrama': 'Los Santanales de Casado · C/ Recaredo Collar, 28440 Guadarrama',
    'Miércoles a domingo, de 12:00 a 24:00 · Lunes y martes cerrado': 'Wednesday to Sunday, 12 noon to midnight · Closed Monday and Tuesday',
    'Pregúntanos por los alérgenos de cada plato.': 'Please ask us about the allergens in each dish.',
    ALERGENOS[0]: 'All dishes may contain traces of cereals containing gluten, eggs, fish, soya,',
    ALERGENOS[1]: 'milk, peanuts, tree nuts, celery, mustard, sesame, crustaceans, molluscs,',
    ALERGENOS[2]: 'lupin and sulphites. Please ask us about the allergens in each dish.',
}
assert ' '.join(EN_PDF[a] for a in ALERGENOS) == EN[' '.join(ALERGENOS)], 'La nota de alérgenos en inglés no coincide con la de la web'
ROTULOS = {'TINTOS': 'RED', 'BLANCOS': 'WHITE', 'NAVARRA·ROSADO': 'NAVARRA · ROSÉ', 'RESTAURANTEENGUADARRAMA': 'RESTAURANT IN GUADARRAMA'}

def en(texto):
    if texto in EN_PDF or texto in EN:
        return EN_PDF.get(texto, EN.get(texto))
    sys.exit(f'Falta la traducción al inglés: «{texto}»')

def espaciado(pag, texto, x, y, color, paso, centro=None):
    """Rótulo en mayúsculas con las letras separadas, como en el original."""
    if centro:
        x = centro - (montserrat.text_length(texto, 8.4) + paso * (len(texto) - 1)) / 2
    w = pymupdf.TextWriter(pag.rect, color=color)
    for letra in texto:
        w.append((x, y), letra, font=montserrat, fontsize=8.4)
        x += montserrat.text_length(letra, 8.4) + paso
    w.write_text(pag)

def traducir(pag):
    vinos = 'VinosporCopas'.lower() in plano(pag.get_text()) or 'champagne' in plano(pag.get_text())
    portada = 'guadarrama' in plano(pag.get_text()) and pag.get_text().count('\n') < 8
    nuevos = []
    for bloque in pag.get_text('dict')['blocks']:
        for linea in bloque.get('lines', []):
            tr = [s for s in linea['spans'] if s['text'].strip()]
            if not tr or plano(tr[0]['text']).isdigit():
                continue
            s0, texto = tr[0], ''.join(s['text'] for s in tr).strip()
            (x, y), zona = s0['origin'], pymupdf.Rect(linea['bbox']) + (-1, 2, 2, -2)
            rgb = pymupdf.sRGB_to_pdf(s0['color'])
            junto = ''.join(texto.split())
            if s0['size'] > 20:
                if texto in ('Carta de vinos', 'La carta', 'La bodega') or not portada:
                    t = en(texto).replace('d ', 'd  ')  # el remate de la «d» de Allura se come el espacio
                    nuevos.append((zona, lambda t=t, x=x, y=y, c=s0['size']: escribir(pag, t, y, allura, c, NEGRO, x=None if portada else x)))
            elif junto.isupper() and s0['size'] < 9:
                if junto in ROTULOS:
                    nuevos.append((zona, lambda t=ROTULOS[junto], x=x, y=y, c=rgb: espaciado(pag, t, x, y, c, 4.2 if portada else 1.35, EJE if portada else None)))
            elif vinos:
                for s in tr:
                    nota = s['text'].strip()
                    if s['size'] < 10 and VINOS.get(nota, nota) != nota:
                        nuevos.append((pymupdf.Rect(s['bbox']) + (-1, 2, 2, -2), lambda t=VINOS[nota], s=s: escribir(pag, t, s['origin'][1], montserrat, s['size'], GRIS, x=s['origin'][0])))
            elif s0['size'] > 10:
                nombre = ''.join(s['text'] for s in tr if s['size'] > 10).strip()
                nota = ''.join(s['text'] for s in tr if s['size'] <= 10).strip()
                t, n = en(nombre), en(nota) if nota else ''
                def plato(t=t, n=n, o=nombre, x=x, y=y):
                    # Debajo, el nombre en español (para pedirlo): más pequeño, para que quepa en la misma fila.
                    bajo = o != t
                    cuerpo, base = (10.2, y - 4.4) if bajo else (10.86, y)
                    escribir(pag, t, base, ligera, cuerpo, NEGRO, x=x)
                    if n:
                        escribir(pag, n, base, montserrat, 8.4, GRIS, x=x + ligera.text_length(t, cuerpo) + 6.5)
                    if bajo:
                        escribir(pag, o, y + 4.1, montserrat, 6.6, GRIS, x=x)
                nuevos.append((zona, plato))
            else:
                t = en(texto)
                centrado = s0['size'] < 9
                nuevos.append((zona, lambda t=t, x=x, y=y, c=s0['size'], rgb=rgb, m=centrado: escribir(pag, t, y, montserrat, c, rgb, x=None if m else x)))
    for zona, _ in nuevos:
        pag.add_redact_annot(zona, fill=False)
    pag.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    for _, pintar in nuevos:
        pintar()

def crear(nombre, titulo, paginas, portada=None, alergenos=None, ingles=False):
    d = pymupdf.open()
    for n in paginas:
        d.insert_pdf(original, from_page=n - 1, to_page=n - 1)
    for i, pag in enumerate(d):
        if paginas[i] == 1:
            if portada:
                quitar(pag, pymupdf.Rect(130, 290, 290, 355))
                escribir(pag, portada, 330.5, allura, 45.4, NEGRO)
            continue
        quitar(pag, pymupdf.Rect(365, 555, 385, 569))
        if len(paginas) > 1:
            escribir(pag, str(i + 1), 565, montserrat, 8.4, GRIS, derecha=378)
    if alergenos == 'completo':
        for i, linea in enumerate(ALERGENOS):
            escribir(d[-1], linea, 505 + i * 12.6, montserrat, 8.4, TEXTO)
    elif alergenos == 'breve':
        escribir(d[-1], 'Pregúntanos por los alérgenos de cada plato.', 536, montserrat, 8.4, TEXTO)
    if ingles:
        for pag in d:
            traducir(pag)
    d.set_metadata({'title': f'{titulo} · Los Santanales, Guadarrama', 'author': 'Los Santanales de Casado'})
    d.subset_fonts()
    destino = SALIDA / f'los-santanales-{nombre}.pdf'
    d.save(destino, garbage=4, deflate=True)
    print('✓', destino.name, len(d), 'pág.', destino.stat().st_size // 1024, 'KB')

crear('carta', 'Carta', [1, 2, 3, 4], alergenos='breve')
crear('postres', 'Postres', [5], alergenos='completo')
crear('vinos', 'Carta de vinos', [1, 6, 7], portada='Carta de vinos')
crear('grupos', 'Menú para grupos', [8])

crear('menu', 'Menu', [1, 2, 3, 4], alergenos='breve', ingles=True)
crear('desserts', 'Desserts', [5], alergenos='completo', ingles=True)
crear('wine-list', 'Wine list', [1, 6, 7], portada='Carta de vinos', ingles=True)
crear('group-menu', 'Group menu', [8], ingles=True)
