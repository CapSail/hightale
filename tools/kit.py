"""Draws the little night owl-cat straight into game/art/foes.webp and foes.json (name: kit). Run it again after creatures.py. python3 tools/kit.py"""
import json, os
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/game/art/'
C = dict(k='#1a1830', b='#413f73', d='#2d2b54', l='#6361a0', p='#e4ddf2', q='#bdb2dc', g='#ffd15c', y='#e08f2e', n='#f2a24e', t='#9a93cc', w='#ffffff')
HEAD = '''
...k........
..klk.......
..klbk......
..klbbkkkkkk
..kbbbbbbbbb
.kbbbbbllbbb
.kbbqppqbbbb
.kbqpppppqbb
.kbpgggpppqq
.kbpgkkgpppn
.kbpgkwgpppn
.kbqpggppqpn
.kbbqpppqqqq
..kbbqqqbbbb
'''
BODY = '''
...kkbbbbttt
..kbdkbbtttt
..kbddkbttqt
.kbbddkbtttt
.kbdbdkbtqtt
.kbddbdkbttt
.kkdddkkbttt
..kkddkbkktt
...kkkkppkkk
......kkkk..
'''
WING = '''
k..kkbbbbttt
bkkbbkbbtttt
bbbblkbbttqt
blbbbkkbtttt
kblblk.kbtqt
.kblbk.kbttt
..kkk..kkbtt
.......kbkkt
......kppkkk
.......kkk..
'''
def rows(s): return [r + r[::-1] for r in s.strip('\n').split('\n')]
def shut(h): # a blink
    o = []
    for i, r in enumerate(h): o.append(r if i not in (8, 9, 10, 11) else ''.join({'g': 'p', 'w': 'p', 'k': 'p' if 3 < j < 20 else 'k'}.get(c, c) for j, c in enumerate(r)))
    o[10] = ''.join('k' if j in (4, 5, 6, 17, 18, 19) else c for j, c in enumerate(o[10])); return o
def paint(rs, dy=0):
    im = Image.new('RGBA', (32, 32))
    for y, r in enumerate(rs):
        for x, c in enumerate(r):
            if c != '.': im.putpixel((x + 4, y + 7 + dy), tuple(int(C[c][i:i + 2], 16) for i in (1, 3, 5)) + (255,))
    return im
def tail(im, f):
    for x, y in ([(25, 28), (26, 28), (27, 27), (28, 26), (28, 25), (28, 24)] if f else [(25, 28), (26, 28), (27, 28), (28, 27), (29, 26), (29, 25)]):
        im.putpixel((x, y), (65, 63, 115, 255)); im.putpixel((min(31, x + 1), y), (26, 24, 48, 255))
    return im
h, b, w = rows(HEAD), rows(BODY), rows(WING); sit = tail(paint(h + b), 0); sit2 = tail(paint(h + b), 1); blink = tail(paint(shut(h) + b), 0); up = paint(h + w, -3); down = paint(h + b, -1)
F = [sit, sit, sit2, sit, blink, sit, up, down]
if __name__ == '__main__':
    j = json.load(open(R + 'foes.json')); im = Image.open(R + 'foes.webp').convert('RGBA'); y = j['kit']['idle'][0][1] if 'kit' in j else (im.height + 31) // 32 * 32
    o = Image.new('RGBA', (im.width, max(im.height, y + 32))); o.paste(im, (0, 0)); o.paste(Image.new('RGBA', (256, 32)), (0, y))
    for i, f in enumerate(F): o.paste(f, (i * 32, y))
    B = lambda *l: [[i * 32, y, 32, 32] for i in l]
    j['kit'] = {'idle': B(0, 1, 2, 3, 4, 5), 'walk': B(6, 7), 'front': B(0, 0, 0, 2, 2, 2, 0, 0, 4)}
    o.save(R + 'foes.webp', lossless=True); json.dump(j, open(R + 'foes.json', 'w'))
