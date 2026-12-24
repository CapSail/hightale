"""Builds hero sprite sheets from LPC layers. python tools/dolls.py probe"""
import json,os,sys
from PIL import Image,ImageDraw,ImageFont
ROOT='D:/_work/Hightale/'; S=ROOT+'vendor/lpc/spritesheets/'
P={k:json.load(open(ROOT+f'vendor/lpc/palette_definitions/{k}/{k}_ulpc.json')) for k in('body','hair','cloth')}
h=lambda c:tuple(int(c[i:i+2],16) for i in(1,3,5))
SKIN=P['body']['light'];HAIR=P['hair']['orange']
def ramp(im,src,dst):
    m={h(a):h(b) for a,b in zip(src,dst)}; q=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=q[x,y]
            if a and (r,g,b) in m: q[x,y]=m[(r,g,b)]+(a,)
    return im
def load(path,anim):
    for f in (f'{path}/{anim}.png',path.replace('*',anim)+'.png' if '*' in path else ''):
        if f and os.path.exists(S+f): return Image.open(S+f).convert('RGBA')
def recol(im,cols):
    # any cloth sheet: rank its colours by brightness, map onto a new ramp
    cs=sorted({c[:3] for n,c in im.getcolors(9999) if c[3]>0},key=lambda c:c[0]*.3+c[1]*.59+c[2]*.11)
    n=len(cs); m={c:h(cols[round(i*(len(cols)-1)/max(1,n-1))]) for i,c in enumerate(cs)}; q=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=q[x,y]
            if a: q[x,y]=m[(r,g,b)]+(a,)
    return im
