# Ami's own animals for fights: her pale wolves (the hill wolf, repainted silver and turned to face the enemy), and the owl she calls. python -I tools/pack.py
# Wolf: Stephen Challener (Redshrike) and William.Thompsonj, CC-BY 3.0, recoloured. The owl is drawn here from scratch.
from PIL import Image, ImageDraw
import json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'art') + os.sep
F = Image.open(R + 'foes.webp').convert('RGBA'); W = json.load(open(R + 'foes.json'))['wolf']
S = Image.new('RGBA', (512, 512)); M = {}; x = y = 0
COATS = {'wolf0': [(24, 22, 38), (136, 142, 172), (238, 240, 250)], 'wolf1': [(20, 18, 32), (74, 76, 98), (196, 200, 218)], 'wolf2': [(30, 22, 30), (128, 104, 96), (246, 226, 204)]}
def coat(im, c):
    im = im.transpose(Image.FLIP_LEFT_RIGHT); p = im.load()
    for j in range(im.height):
        for i in range(im.width):
            r, g, b, a = p[i, j]
            if not a: continue
            l = (r * 3 + g * 5 + b * 2) / 10
            if r > 200 and g > 200 and b > 190: continue  # teeth and eyes stay as they are
            t = min(1, max(0, (l - 14) / 120)) ** 0.72; k = t * 2; q, w = (c[0], c[1]) if k < 1 else (c[1], c[2]); k -= k >= 1
            p[i, j] = tuple(round(u + (v - u) * k) for u, v in zip(q, w)) + (a,)
    return im
def owl(up):  # up: how high the wings are, 1 to -1
    im = Image.new('RGBA', (48, 48)); d = ImageDraw.Draw(im); K = (34, 30, 52, 255); A = (244, 242, 250, 255); B = (206, 208, 230, 255); C = (150, 152, 188, 255)
    def wing(x0, y0, far):
        tip = (x0 + 17, y0 - 17 * up); mid = (x0 + 8, y0 - 11 * up - 3); low = (x0 + 13, y0 - 6 * up + 5)
        d.polygon([(x0 - 3, y0), mid, tip, low, (x0 + 5, y0 + 5)], fill=C if far else B, outline=K)
        if not far:
            d.line([(x0, y0 - 1), mid, (tip[0] - 2, tip[1] + (2 if up > 0 else -2))], fill=A)
            for t in (.45, .7): d.line([(mid[0] + (tip[0] - mid[0]) * t, mid[1] + (tip[1] - mid[1]) * t), (low[0] - 3 + 2 * t, low[1] - 1)], fill=C)
    wing(20, 22, True)
    d.polygon([(30, 24), (41, 25), (42, 29), (30, 30)], fill=B, outline=K); d.line([(33, 27), (40, 27)], fill=C)
    d.ellipse([13, 18, 34, 31], fill=A, outline=K); [d.point((i, 26 + (i % 3)), fill=C) for i in range(17, 31, 2)]
    d.ellipse([6, 13, 20, 27], fill=A, outline=K); d.ellipse([7, 16, 15, 25], fill=(255, 252, 244, 255), outline=C)
    d.rectangle([9, 19, 10, 21], fill=K); d.rectangle([13, 19, 14, 21], fill=K); d.line([(11, 22), (11, 23)], fill=(230, 160, 70, 255)); d.line([(20, 31), (18, 33)], fill=(230, 160, 70, 255)); d.line([(24, 31), (22, 33)], fill=(230, 160, 70, 255))
    wing(22, 21, False); return im
for n, c in COATS.items():
    for k in ('idle', 'walk', 'hit', 'cast'):
        for i, b in enumerate(W[k]):
            if k == 'cast' and i in (1, 4): continue
            q = Image.new('RGBA', (64, 64 if k == 'cast' else 32)); q.paste(F.crop((b[0], b[1], b[0] + b[2], b[1] + b[3])).crop((0, b[3] - q.height, 64, b[3]))); M.setdefault(n, {}).setdefault(k, []).append(coat(q, c))
sheet = [(n, k, im) for n in M for k in M[n] for im in M[n][k]] + [('owl', 'idle', owl(u)) for u in (1, .35, -.5, -.9, -.3, .5)]; M = {}
sheet.sort(key=lambda s: -s[2].height); x = y = h = 0
for n, k, im in sheet:
    if x + im.width > S.width: x = 0; y += h; h = 0
    S.paste(im, (x, y)); M.setdefault(n, {}).setdefault(k, []).append([x, y, im.width, im.height]); x += im.width; h = max(h, im.height)
S = S.crop((0, 0, 512, y + h)); S.save(R + 'pack.webp', lossless=True); json.dump(M, open(R + 'pack.json', 'w')); print(S.size, os.path.getsize(R + 'pack.webp'))
