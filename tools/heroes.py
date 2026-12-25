"""Bakes art/juni.webp and art/ami.webp plus art/heroes.json. Rows per animation: up,left,down,right. Fails if a clothing layer is missing."""
import json,os,sys
import numpy as np
from PIL import Image
R='D:/_work/Hightale/'; S=R+'vendor/lpc/spritesheets/'; P={k:json.load(open(R+f'vendor/lpc/palette_definitions/{k}/{k}_ulpc.json')) for k in('body','hair')}
H=lambda c:tuple(int(c[i:i+2],16) for i in(1,3,5)); SKIN,HAIR=P['body']['light'],P['hair']['orange']
W=dict(juni=dict(skin=['#271920','#6b3422','#9c5a38','#c07f52','#d99e6e','#efc08f'],hair=['#2b0f10','#5a2214','#8c3a1c','#b5512a','#d4743c','#f0a05c']),ami=dict(skin=['#271920','#9a4b3e','#c98560','#e6ac80','#f6d0a4','#fde6cb'],hair=['#0d0a10','#1a1218','#2a1b20','#3d2829','#563a36','#7a564a']))
RED=['#281820','#400b1f','#682121','#832121','#ae424a']; SK=['#1c0a14','#4a1020','#6f1a2a','#8f2838','#b54550']; CREAM=['#4a3a30','#9c8468','#cdb795','#e9dabb','#faf1da']; MOSS=['#16200f','#2a3a1e','#3f5630','#567040','#6d8a50']
ANIM=dict(juni='idle walk run spellcast slash thrust combat_idle hurt emote sit jump halfslash climb'.split(),ami='idle walk spellcast slash thrust hurt emote sit climb shoot'.split())
def raw(p,a,c=''):
    for f in(f'{p}/{a}.png',f'{p}/{a}/{c}.png'):
        if os.path.exists(S+f): return np.array(Image.open(S+f).convert('RGBA'))
def swap(a,src,dst):
    if a is None: return
    o=a.copy()
    for s,d in zip(src,dst): o[(a[...,:3]==H(s)).all(-1)&(a[...,3]>0),:3]=H(d)
    return o
def rank(a,cols):
    if a is None: return
    v=a[a[...,3]>0][:,:3]; cs=sorted({tuple(map(int,c)) for c in np.unique(v,axis=0)},key=lambda c:c[0]*.3+c[1]*.59+c[2]*.11); o=a.copy()
    for i,c in enumerate(cs): o[(a[...,:3]==c).all(-1)&(a[...,3]>0),:3]=H(cols[round(i*(len(cols)-1)/max(1,len(cs)-1))])
    return o
def brown(a):
    if a is None: return
    o=a.copy(); r,g,b=(a[...,i].astype(int) for i in range(3)); m=(a[...,3]>0)&(b>r+12); l=(r+g+b)//3
    for c,k in(((58,32,22),l<75),((110,64,36),(l>=75)&(l<130)),((62,36,28),l>=130)): o[m&k,:3]=c
    return o
def over(d,s):
    if s is None: return
    h,w=min(d.shape[0],s.shape[0]),min(d.shape[1],s.shape[1]); m=s[:h,:w,3]>127; d[:h,:w][m]=s[:h,:w][m]; d[:h,:w][m,3]=255
def widen(row,t):
    """t>0 adds t pixels each side of the middle, t<0 takes them away"""
    o=np.zeros_like(row)
    if t>=0: o[0:32-t]=row[t:32]; o[32+t:64]=row[32:64-t]; o[32-t:32+t]=np.repeat(row[31:33],t,axis=0) if t else o[32:32]
    else: k=-t; o[k:32]=row[0:32-k]; o[32:64-k]=row[32+k:64]
    return o
SHAPE='D'
SHAPES=dict(D={**{y:1 for y in range(37,41)},**{y:-1 for y in range(43,46)},**{y:1 for y in range(47,50)}})
def curvy(c):
    """Bust and hips one pixel fuller each side, waist left slim. The old shape was wide all the way down and read as squat."""
    o=c.copy()
    for y,t in SHAPES[SHAPE].items(): o[y]=widen(c[y],t)
    return o
LEGS=(52,54,56)
TRIM=2
def trim(h,r):
    """Takes TRIM columns out of the hair on each side that has no face in front of it, so the curls frame her and don't widen her."""
    if h is None or not TRIM or not h[...,3].any(): return h
    o=h.copy()
    for _ in range(TRIM):
        xs=np.where(o[...,3].any(0))[0]; x0,x1=xs.min(),xs.max(); n=o.copy()
        if r!=1: k=x0+4; n[:,1:k+1]=o[:,0:k]; n[:,0]=0
        o=n.copy()
        if r!=3: k=x1-4; n=o.copy(); n[:,k:63]=o[:,k+1:64]; n[:,63]=0; o=n
    return o
def tall(f):
    """Three pixels more leg: everything above the thigh moves up, three leg rows are repeated."""
    o=f
    for y in LEGS:
        n=o.copy(); n[0:y]=o[1:y+1]; o=n
    return o
def thighs(f):
    """Seen from the front or back her thighs touch: the see-through slot between the legs is filled down to the knee, with one seam line. (Cap, Dec 25: no thigh gap.)"""
    o=f.copy(); moss=[H(z) for z in MOSS]; hole={}
    for y in range(38,63):
        x=np.where(f[y,:,3]>0)[0]
        for l,r in zip(x[:-1],x[1:]):
            if 1<r-l<=6 and 27<=l and r<=37 and tuple(f[y,l,:3]) in moss and tuple(f[y,r,:3]) in moss: hole[y]=(l,r)
    if not hole: return f
    top,end=min(hole),max(hole); knee=top+round((end-top+1)*.62)
    for y,(l,r) in hole.items():
        if y>=knee: continue
        m=(l+r)//2
        for x in range(l-1,r+2):
            if x in(l-1,r+1) and tuple(f[y,x,:3])!=moss[0]: continue
            o[y,x]=(*moss[1 if x==m else 2],255)
    return o
MISS=[]
def bake(who):
    w=W[who]; meta={}; strips=[]; y=0
    for a in ANIM[who]:
        b=raw('body/bodies/female',a); src=a
        if b is None: MISS.append((who,a,'body')); continue
        g=lambda p,c='':raw(p,src,c)
        def need(n,*o):
            for x in o:
                if x is not None: return x
            MISS.append((who,a,n))
        b=swap(b,SKIN,w['skin']); lay=np.zeros_like(b); over(lay,b)
        if who=='juni':
            over(lay,need('shirt',rank(g('torso/clothes/longsleeve/longsleeve2_scoop/female'),CREAM))); over(lay,need('overalls',rank(g('torso/aprons/overalls/female','forest'),MOSS))); fr=raw('hair/curly_long/adult',a); bk=None
        else:
            over(lay,need('skirt',rank(g('legs/skirts/belle/thin'),SK),rank(g('legs/skirts/plain/thin'),SK),rank(g('legs/skirts/straight/thin'),SK))); over(lay,need('top',rank(g('dress/bodice/female','maroon'),RED),rank(g('torso/clothes/sleeveless/sleeveless2_scoop/female'),RED)))
            fr=raw('hair/wavy/adult/fg',a); sd=raw('hair/xlong_wavy/adult/fg',a); bk=raw('hair/xlong_wavy/adult/bg',a)
            if fr is not None and sd is not None and fr.shape==sd.shape and fr.shape[0]==256: fr=fr.copy(); fr[64:128]=sd[64:128]; fr[192:256]=sd[192:256]
            hu=raw('hair/half_up/adult',a)
            if fr is not None and hu is not None and hu.shape[0]==256 and fr.shape[0]==256:
                w2=min(hu.shape[1],fr.shape[1])
                for r0 in(64,192): over(fr[r0:r0+64,:w2],hu[r0:r0+64,:w2])
        if fr is None: MISS.append((who,a,'hair'))
        fr,bk=swap(fr,HAIR,w['hair']),swap(bk,HAIR,w['hair']); hd=swap(raw('head/heads/human/female',a),SKIN,w['skin']); fc=brown(swap(raw('head/faces/female/neutral',a),SKIN,w['skin'])); hd=brown(hd)
        if hd is None: MISS.append((who,a,'head')); continue
        nr,nc=b.shape[0]//64,b.shape[1]//64; out=np.zeros_like(b)
        for r in range(nr):
            for c in range(nc):
                s=(slice(r*64,r*64+64),slice(c*64,c*64+64)); f=np.zeros((64,64,4),np.uint8); cut=lambda z:None if z is None or z.shape[0]<r*64+64 or z.shape[1]<c*64+64 else z[s]
                if not b[s][...,3].any(): continue
                over(f,cut(bk)); bd=lay[s]; over(f,curvy(bd) if who=='juni' else bd); h=cut(hd); over(f,h); over(f,cut(fc)); over(f,trim(cut(fr),r) if who=='juni' and nr==4 else cut(fr))
                if h is None or not h[...,3].any(): continue
                ys,xs=np.where(h[...,3]>0); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1; d=2 if nr==1 else r
                def dot(x,y,k):
                    if 0<=x<64 and 0<=y<64: f[y,x]=(*H(k),255)
                def fl(x,y,p,m):
                    for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): dot(x+dx,y+dy,p)
                    dot(x,y,m)
                if who=='ami':
                    if d!=0 and a!='climb' and a!='hurt':
                        for x in range(x0+6,x1-6): dot(x,y1-1,'#120c14')
                    X=x1 if d!=3 else x0+9
                    for x,yy in(((x1-3,y0+4),(x1-6,y0+1),(x1-1,y0+8)) if d!=3 else ((x0+3,y0+4),(x0+6,y0+1),(x0+1,y0+8))): fl(x,yy,'#f59ab0','#ffe08a')
                else:
                    fl(x1-5,y0+2,'#fff3f3','#f3b04a'); dot(x1-3,y0+3,'#6da04b')
                    if a not in('hurt','climb') and d!=0:
                        by=y1+5
                        for (px,py,k) in(((28,by,'#e0a92c'),(34,by+1,'#b8402a')) if d==2 else ((31,by,'#e0a92c'),)):
                            for i in(0,1):
                                for j in(0,1):
                                    if tuple(f[py+j,px+i,:3]) in [H(z) for z in MOSS]: dot(px+i,py+j,k)
                f=tall(f) if who=='juni' and a not in('hurt','sit') else f; out[s]=thighs(f) if who=='juni' and nr==4 and r in(0,2) else f
        meta[a]=[y,nc,nr]; y+=nr*64; strips.append(out)
    wd=max(s.shape[1] for s in strips); img=np.zeros((y,wd,4),np.uint8); q=0
    for s in strips: img[q:q+s.shape[0],:s.shape[1]]=s; q+=s.shape[0]
    Image.fromarray(img).save(R+f'game/art/{who}.webp',lossless=True); return meta
if __name__=='__main__':
    m={k:bake(k) for k in W}; m={**json.load(open(R+'game/art/heroes.json')),**m}; json.dump(m,open(R+'game/art/heroes.json','w')); print({k:{a:v[1:] for a,v in x.items()} for k,x in m.items()}); print('MISSING',MISS); assert not MISS,'a clothing or hair layer is missing'
    a=[Image.open(R+f'game/art/{k}.webp') for k in W]; o=Image.new('RGB',(a[0].width+a[1].width+20,max(i.height for i in a)),'#6f8f5f'); o.paste(a[0],(0,0),a[0]); o.paste(a[1],(a[0].width+20,0),a[1]); o.save(R+'shots/heroes.png'); print(o.size)
