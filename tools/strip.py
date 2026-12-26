"""Lays a film (tools/film.mjs) out in sheets. python tools/strip.py <film folder> <out prefix> [cols] [rows] [width]"""
import sys,glob,os
from PIL import Image,ImageDraw
D,O=sys.argv[1:3]; c,r,w=[int(a) for a in (sys.argv[3:]+['8','2','240'][len(sys.argv)-3:])]
F=sorted(glob.glob(D+'/*.jpg')); k=0
for i in range(0,len(F),c*r):
    L=[Image.open(f) for f in F[i:i+c*r]]; h=w*L[0].height//L[0].width; S=Image.new('RGB',(c*w,r*h)); d=ImageDraw.Draw(S)
    for j,m in enumerate(L): x,y=j%c*w,j//c*h; S.paste(m.convert('RGB').resize((w-3,h-3),Image.LANCZOS),(x,y)); d.text((x+4,y+4),str(i+j),fill='yellow')
    S.save(f'{O}{k}.jpg',quality=80); k+=1
print(k)
