"""Dev only. Does what you see match what stops you? Draws every solid thing with its solid tiles in red, and names the ones that do not fit.
python -I tools/feet.py shots/feet.png  (even widths show half a tile to the left here: `seat` in world.js moves them when the map is built)"""
import json,re,glob
from PIL import Image,ImageDraw
import sys
R='D:/_work/Hightale/game/'
j=json.load(open(R+'art/props.json'));im=Image.open(glob.glob(R+'art/props.*[pg]')[0] if not glob.glob(R+'art/props.png') else R+'art/props.png').convert('RGBA')
w=open(R+'engine/world.js',encoding='utf8').read()
S={k:(int(a),int(b)) for k,a,b in re.findall(r'(\w+): \[(\d+), (\d+)\]',w.split('const SOLID')[1].split('};')[0])}
soft=set(re.findall(r"'(\w+)'",w.split('const SOFT')[1].split(');')[0]))|{a+b for a in('f_','w_') for b in 'white pink red blue violet yellow orange'.split()}
src=''.join(open(f,encoding='utf8').read() for f in glob.glob(R+'adventures/*/*.js')+glob.glob(R+'content/*.js')+glob.glob(R+'engine/*.js'))
used=[n for n in j if n not in soft and not n.startswith(('c_','i_')) and re.search(r"['\"\s{,]"+n+r"['\":]",src)]
def comps(a):
  W,H=a.size;p=a.load();seen=set();out=[]
  for y in range(H):
    for x in range(W):
      if (x,y) in seen or p[x,y]<150: continue
      st=[(x,y)];seen.add((x,y));c=[]
      while st:
        q=st.pop();c.append(q)
        for d in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
          r=(q[0]+d[0],q[1]+d[1])
          if 0<=r[0]<W and 0<=r[1]<H and r not in seen and p[r]>=150: seen.add(r);st.append(r)
      if len(c)>40: out.append((min(q[0] for q in c),min(q[1] for q in c),max(q[0] for q in c)+1,max(q[1] for q in c)+1))
  return out
cells=[]
for n in used:
  x,y,a,b=j[n][:4];c=im.crop((x,y,x+a,y+b));sa,sb=S.get(n,(1,1));cs=comps(c.getchannel('A'));fl=[q for q in cs if b-q[3]>8]
  # opaque extents in the solid rows vs solid width
  low=c.crop((0,max(0,b-32*sb),a,b)).getchannel('A').point(lambda v:255*(v>150)).getbbox(); off=(low[0]-a/2+16*sa, 16*sa-(low[2]-a/2)) if low else (0,0)
  # x offset: even widths shift half a tile
  sh=-16 if sa%2==0 else 0
  L=a/2-16*sa+(16 if 0 else 0)
  # block covers tiles round(x-(sa-1)/2)
  import math
  x0=math.floor(-(sa-1)/2+.5); bl=a/2-16+x0*32; br=bl+sa*32
  gapL=(bl-low[0]) if low else 0; gapR=(low[2]-br) if low else 0
  flag=[]
  if fl: flag.append('floating %d'%len(fl))
  if gapL>11 or gapR>11: flag.append('sticks out L%d R%d'%(gapL,gapR))
  if gapL<-14 or gapR<-14: flag.append('empty wall L%d R%d'%(-gapL,-gapR))
  if flag: print(n,(a,b),'solid',(sa,sb),'; '.join(flag))
  if flag and a<340: cells.append((n,c,bl,br,sb))
X=Y=0;row=0;sheet=Image.new('RGB',(1500,1500),(96,150,80));d=ImageDraw.Draw(sheet)
for n,c,bl,br,sb in cells:
  w2=max(c.width,br-bl)+60
  if X+w2*1.6>1500: X=0;Y+=row+26;row=0
  k=1.6;q=c.resize((int(c.width*k),int(c.height*k)),0);ox=X+45;sheet.paste(q,(int(ox),int(Y+14)),q)
  d.rectangle((ox+bl*k,Y+14+(c.height-32*sb)*k,ox+br*k,Y+14+c.height*k),outline=(255,0,0),width=2);d.text((X+4,Y),n,fill=(255,255,255));X+=w2*k;row=max(row,q.height)
sheet.crop((0,0,1500,min(1500,int(Y+row+20)))).save(sys.argv[1]);print(len(used),'looked at')
