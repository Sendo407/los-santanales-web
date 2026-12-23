"""Divide la carta en PDF del cliente en los cuatro PDF que enlaza la web (public/pdf/).

Uso:  pip install pymupdf fonttools brotli
      python3 tools/dividir-carta.py "ruta/a/carta-los-santanales.pdf"

Páginas esperadas: 1 portada · 2-4 carta · 5 postres · 6-7 vinos · 8 menú para grupos.
Si la carta nueva no las tiene en ese orden, el script se para sin escribir nada.
"""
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

def crear(nombre, titulo, paginas, portada=None, alergenos=None):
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
    d.set_metadata({'title': f'{titulo} · Los Santanales, Guadarrama', 'author': 'Los Santanales de Casado'})
    d.subset_fonts()
    destino = SALIDA / f'los-santanales-{nombre}.pdf'
    d.save(destino, garbage=4, deflate=True)
    print('✓', destino.name, len(d), 'pág.', destino.stat().st_size // 1024, 'KB')

crear('carta', 'Carta', [1, 2, 3, 4], alergenos='breve')
crear('postres', 'Postres', [5], alergenos='completo')
crear('vinos', 'Carta de vinos', [1, 6, 7], portada='Carta de vinos')
crear('grupos', 'Menú para grupos', [8])
