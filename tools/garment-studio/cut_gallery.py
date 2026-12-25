"""عکس‌های گالری صفحه‌ی محصول را از عکس‌های کانال می‌برد.

هر ردیف: نام خروجی = (فایل، چپ، بالا، راست، پایین). نام خروجی با id لباس یا پیراهن
شروع می‌شود و همان نام در features/catalog/data/gallery.ts می‌آید.
نشان کانال و متن پوسترها عمداً بیرون از برش مانده است.
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
TELEGRAM, POSTERS = ROOT / 'brand-assets/telegram', ROOT / 'brand-assets/posters'
OUT = ROOT / 'apps/site/assets/gallery'
SIZES = ROOT / 'apps/site/src/features/catalog/data/gallery-sizes.json'
sizes = {}

FLAT = {
    'polo-ivory': '705_0', 'polo-sage': '705_2', 'polo-sky': '705_3',
    'polo-blue': '742_0', 'polo-charcoal': '742_1', 'polo-matcha': '742_2',
    'polo-black': '742_3', 'polo-taupe': '742_4',
    'half-zip-black': '659_0', 'half-zip-burgundy': '659_1',
    'hoodie-ivory': '718_0', 'hoodie-brown': '718_1', 'hoodie-navy': '718_2',
    'lamer-jacket-ivory': '658_0', 'lamer-shirt-brown': '653_0',
    'corduroy-navy': '715_0', 'corduroy-black': '715_2', 'footer-trouser-grey': '666_1',
}
# نسبت به اندازه‌ی عکس: یقه یا کمر، و سرآستین یا پاچه
TOP = {'collar': (0.27, 0.06, 0.73, 0.50), 'cuff': (0.04, 0.50, 0.50, 0.94)}
TROUSER = {'waist': (0.10, 0.03, 0.90, 0.45), 'hem': (0.10, 0.56, 0.90, 0.98)}

EXTRA = {
    'dopamine-hoodie-grey': ('718_3', None),
    'corduroy-trousers-brick': ('715_1', None),
    'lamer-shirt-cream': ('653_1', None),
    'hardware-trousers-waist': ('p758', (345, 203, 568, 364)),
    'hardware-trousers-pocket': ('p758', (328, 444, 568, 696)),
    'torino-trousers-rack': ('p787', (22, 186, 228, 630)),
    'torino-trousers-waist': ('p787', (357, 178, 576, 366)),
    'torino-trousers-cuff': ('p787', (306, 474, 576, 630)),
    'lamer-shirt-grey': ('p784', (20, 172, 340, 606)),
    'lamer-shirt-collar': ('p784', (415, 192, 636, 372)),
    'lamer-shirt-button': ('p784', (399, 394, 636, 590)),
    'lamer-jacket-navy': ('p759', (33, 70, 344, 504)),
    'lamer-jacket-collar': ('p759', (355, 70, 573, 279)),
    'lamer-jacket-zip': ('p759', (355, 293, 573, 498)),
    'lamer-jacket-colors': ('p759', (277, 516, 571, 704)),
    'hybrid-hoodie-neck': ('p785', (300, 180, 545, 400)),
    'hybrid-hoodie-cuff': ('p785', (290, 440, 575, 655)),
    'lamer-trench-rack': ('p747', (110, 20, 700, 757)),
    'lamer-trench-collar': ('p747', (230, 110, 610, 420)),
    'lamer-trench-buttons': ('p747', (180, 370, 540, 680)),
    'fit-shirt-colors': ('p757', (0, 194, 590, 586)),
    'fit-shirt-rack': ('p799', (18, 112, 316, 490)),
    'arsham-pink': ('035_0', (20, 0, 500, 600)),
    'arash-close': ('021_0', (110, 190, 430, 590)),
    'parand-close': ('032_0', (110, 190, 430, 590)),
    'hoorash-close': ('093_0', (110, 190, 430, 590)),
    'mahan-close': ('006_0', (110, 190, 430, 590)),
    'jacob-blue': ('024_0', (20, 0, 500, 600)),
    'jacob-grey': ('024_1', (125, 0, 533, 510)),
    'arad-green': ('101_1', (20, 0, 500, 600)),
    'arad-cream': ('101_2', (20, 0, 500, 600)),
    'kasra-white': ('590_0', (0, 60, 450, 622)),
    'kasra-matcha': ('590_2', (0, 60, 450, 622)),
    'kasra-black': ('590_3', (0, 60, 450, 622)),
    'kasra-sky': ('590_4', (0, 60, 450, 622)),
    'kasra-burgundy': ('599_0', (0, 60, 450, 622)),
    'kasra-navy': ('599_1', (0, 60, 450, 622)),
}


def source(name):
    path = POSTERS / f'{name[1:]}.jpg' if name[0] == 'p' else TELEGRAM / f'{name}.jpg'
    return Image.open(path).convert('RGB')


def save(image, name):
    sizes[name] = image.size
    image.save(OUT / f'{name}.webp', quality=92, method=5)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (file, box) in EXTRA.items():
        image = source(file)
        save(image.crop(box) if box else image, name)
    for name, file in FLAT.items():
        image = source(file)
        w, h = image.size
        save(image, f'{name}-flat')
        for part, (a, b, c, d) in (TROUSER if w < h * 0.7 and 'shirt' not in name else TOP).items():
            save(image.crop((int(a * w), int(b * h), int(c * w), int(d * h))), f'{name}-{part}')
    SIZES.write_text(json.dumps(sizes, indent=2) + '\n', encoding='utf8')
    print(len(list(OUT.glob('*.webp'))), 'gallery photos')
