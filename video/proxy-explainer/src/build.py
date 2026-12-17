# Builds ../memoh-proxy-explainer.html from proxy-explainer.template.html: inlines subset woff2 fonts and the two logo PNGs,
# so the animation works offline and in any preview. Needs fontTools and Pillow, plus SpaceGrotesk.ttf and
# JetBrainsMono.ttf in ~/.fonts (or in FONTS_DIR). Run: python3 build.py
import base64, io, os, pathlib
from fontTools import subset
from fontTools.ttLib import TTFont
from PIL import Image

SRC = pathlib.Path(__file__).resolve().parent
OUT = SRC.parent / 'memoh-proxy-explainer.html'
FONTS = pathlib.Path(os.environ.get('FONTS_DIR', pathlib.Path.home() / '.fonts'))
TEXT = ''.join(chr(c) for c in range(0x20, 0x7f)) + '’–—…'


def woff2(path):
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['*']
    font = TTFont(path)
    sub = subset.Subsetter(opts)
    sub.populate(text=TEXT)
    sub.subset(font)
    buf = io.BytesIO()
    font.flavor = 'woff2'
    font.save(buf)
    return base64.b64encode(buf.getvalue()).decode()


def png(path, width):
    im = Image.open(path).convert('RGBA')
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'PNG', optimize=True)
    return base64.b64encode(buf.getvalue()).decode()


html = (SRC / 'proxy-explainer.template.html').read_text(encoding='utf-8')
html = html.replace('{{SPACE_GROTESK}}', woff2(FONTS / 'SpaceGrotesk.ttf'))
html = html.replace('{{JETBRAINS_MONO}}', woff2(FONTS / 'JetBrainsMono.ttf'))
html = html.replace('{{MASCOT}}', png(SRC / 'logo-solid.png', 560))
html = html.replace('{{SIGNATURE}}', png(SRC / 'logo.png', 100))
assert '{{' not in html, 'unfilled placeholder'
OUT.write_text(html, encoding='utf-8')
print('wrote', OUT.name, '%.1f KB' % (len(html.encode()) / 1024))
