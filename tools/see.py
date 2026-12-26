"""Close-ups: whatever the story tells you to look at, shown. The lists are tools/see_*.txt (file | words in the told line | name | what to paint).
python tools/see.py paint [name ...]   paints what is missing (or repaints the names given) with this PC's own painter (ComfyUI, port 8188; nothing is uploaded) to shots/see/<name>.png
python tools/see.py sheet [from] [n]   one big sheet to look them over
python tools/see.py cut                puts them in the game as game/art/s_<name>.webp
python tools/see.py put                writes `> see name` / `> note` above each told line in the scripts (safe to run again)"""
import sys,random,time,re
from pathlib import Path
R=Path('D:/_work/Hightale'); OUT=R/'shots/see'; W,H=1024,640
L=[]
for f in sorted((R/'tools').glob('see_*.txt')):
    for q in f.read_text('utf-8').splitlines():
        if q.strip() and q[0]!='#': L.append([x.strip() for x in q.split('|')])
SIGNED={'bolster','stumps','twins','emptyplate','stickbloom','woodpile','brushwood'} # the painter signed these low on the right: cut that corner off
PIC={n:p for _,_,n,p in L if n!='note' and n[0]!='='}
STYLE=(" A rich classical oil painting on canvas, soft visible brushwork, deep glazes, one clear subject filling the picture, seen close, easy to read when small. "
       "The background shows only the place that is described and is otherwise plain, dark and soft. Set long ago in a fairy tale. An empty scene with only the things described, plain blank surfaces, the painted scene running off all four edges.")
def paint(names):
    sys.path.insert(0,'D:/_work/Drakehold/Tools/gpu'); import gen; gen.STYLE=''; gen.NEG='text, letters, watermark, signature, border, people, hands, cartoon, 3d render, blurry'
    for n in names or [k for k in PIC if not (OUT/f'{k}.png').exists()]:
        t=time.time(); gen.run(gen.graph([],'A new painting: '+PIC[n]+'.'+STYLE,random.randint(1,2**31),W,H,8),OUT,n); print(n,f'{time.time()-t:.0f}s',flush=True)
def sheet(a=0,k=30):
    from PIL import Image,ImageDraw
    N=[n for n in PIC if (OUT/f'{n}.png').exists()][a:a+k]; w,h=384,240; c=5; S=Image.new('RGB',(c*w,-(-len(N)//c)*(h+18)),'#222'); d=ImageDraw.Draw(S)
    for i,n in enumerate(N): x,y=i%c*w,i//c*(h+18); S.paste(Image.open(OUT/f'{n}.png').convert('RGB').resize((w,h)),(x,y+18)); d.text((x+4,y+3),n,fill='white')
    S.save(R/'shots/see_sheet.jpg',quality=88); print(len(N))
def cut():
    from PIL import Image
    b=0
    for n in PIC:
        p=OUT/f'{n}.png'
        if not p.exists(): print('not painted',n); continue
        o=R/f'game/art/s_{n}.webp'; Image.open(p).convert('RGB').crop((200,60,840,460) if n=='paper' else (20,0,916,560) if n in SIGNED else (46,29,W-46,H-29)).resize((640,400),Image.LANCZOS).save(o,quality=66,method=6); b+=o.stat().st_size
    print(len(PIC),'pictures',b//1024,'KB')
def put():
    n=0
    for f,words,name,_ in L:
        hits=[]
        for p in sorted((R/'game/adventures').glob(f+'*' if '/' in f else f+'*/script*.js')):
            for i,q in enumerate(p.open(encoding='utf-8',newline='').read().split('\n')):
                if words in q: hits.append((p,i))
        if len(hits)!=1: print(len(hits),'places:',f,'|',words); continue
        p,i=hits[0]; T=p.open(encoding='utf-8',newline='').read().split('\n'); m=re.match(r'^(\s*)(\[[^\]]+\]\s*)?',T[i]); cmd='> note' if name=='note' else '> see '+name.lstrip('=')
        new=m.group(1)+(m.group(2) or '')+cmd+('\r' if T[i].endswith('\r') else ''); old=T[i-1].strip()
        if re.match(r'(\[[^\]]+\]\s*)?> (see|note)\b',old): T[i-1]=new
        else: T.insert(i,new)
        p.open('w',encoding='utf-8',newline='').write('\n'.join(T)); n+=1
    print(n,'of',len(L),'lines have something to see')
if __name__=='__main__':
    a=sys.argv[2:]; k=sys.argv[1]
    paint(a) if k=='paint' else sheet(*map(int,a)) if k=='sheet' else cut() if k=='cut' else put()
