import sys
from PIL import Image,ImageDraw
f,out,sc=sys.argv[1],sys.argv[2],int(sys.argv[3]); i=Image.open(f).convert('RGBA'); 
if len(sys.argv)>4: i=i.crop(tuple(int(v)*32 for v in sys.argv[4].split(',')))
o=[int(v) for v in sys.argv[4].split(',')[:2]] if len(sys.argv)>4 else [0,0]
b=Image.new('RGB',i.size,'#c060c0'); b.paste(i,(0,0),i); b=b.resize((i.width*sc,i.height*sc),0); d=ImageDraw.Draw(b); s=32*sc
for x in range(0,b.width,s):
    for y in range(0,b.height,s): d.rectangle((x,y,x+s,y+s),outline='#ffffff50'); d.text((x+2,y+1),f'{x//s+o[0]},{y//s+o[1]}',fill='#ffff00',stroke_width=1,stroke_fill='#000')
b.save(out); print(b.size)
