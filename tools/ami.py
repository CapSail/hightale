"""Bakes game/art/ami.webp and her rows in heroes.json (Cap, Dec 28: a new Ami, very long black hair and a flowing scarlet dress).
The pack only gives the pose (body, head, face, hairline). Her hair and skirt are drawn here from one length each, so they can never change length between frames.
python tools/ami.py            LPC=<folder that holds spritesheets/>  OUT=<game/art folder>"""
import json,math,os,sys
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; LPC=os.environ.get('LPC',R+'vendor/lpc')+'/'; OUT=os.environ.get('OUT',R+'game/art')+'/'
S=LPC+'spritesheets/'; H=lambda c:tuple(int(c[i:i+2],16) for i in(1,3,5)); P={k:json.load(open(LPC+f'palette_definitions/{k}/{k}_ulpc.json')) for k in('body','hair')}
SKIN,HAIR0=P['body']['light'],P['hair']['orange']
SK=['#2b1518','#a35747','#d08f6c','#eab78c','#f9d9b0','#ffecd2']
HR=['#0c0910','#1c151c','#2c2129','#43333b','#614b4e','#8c6e67']
RED=['#36060f','#6f0c1b','#a01226','#cb1f33','#ea3f48','#ff7a70']
# name, how many frames are used: the order is the order in the sheet
ANIM='idle walk run spellcast slash thrust combat_idle hurt emote sit jump halfslash climb shoot'.split()
HL,DL=27,14   # the length of her hair and of her skirt, in pixels, in every single frame
def raw(p,a):
    f=S+f'{p}/{a}.png'; return np.array(Image.open(f).convert('RGBA')) if os.path.exists(f) else None
def swap(a,src,dst):
    if a is None: return
    o=a.copy()
    for s,d in zip(src,dst): o[(a[...,:3]==H(s)).all(-1)&(a[...,3]>0),:3]=H(d)
    return o
def over(d,s,m=None):
    if s is None: return
    q=s[...,3]>127
    if m is not None: q=q&m
    d[q]=s[q]; d[q,3]=255
def tall(f):
    for y in(55,56): n=f.copy(); n[0:y]=f[1:y+1]; f=n
    return f
def span(m):
    x=np.where(m)[0]; return (int(x[0]),int(x[-1])) if len(x) else None
def paint(cv,idx,pal,soft=None):
    """idx: colour number per pixel, -1 for nothing. The rim is the darkest colour."""
    m=idx>=0
    p=np.pad(m,1); rim=m&~(p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:])
    if soft is not None: rim&=~soft
    idx=np.where(rim,0,idx)
    for i in range(6): cv[idx==i]=(*H(pal[i]),255)
def ribbon(x,y,L,W,ang,seed=0,lit=True,floor=99,idx=None):
    """A fall of hair: starts at x,y, exactly L long, half as wide as W(t), bent by ang(t) (0 is straight down, + is to the right)."""
    idx=np.full((64,64),-1) if idx is None else idx; n=L*5; px,py=float(x),float(y)
    for i in range(n+1):
        t=i/n; a=ang(t); dx,dy=math.sin(a),math.cos(a); w=W(t)
        if py>=floor: dx,dy=(1 if dx>=0 else -1)*.9,0
        for j in range(-int(w*4),int(w*4)+1):
            o=j/4; X,Y=int(math.floor(px+o*(dy if py<floor else 0)+.5)),int(math.floor(py-o*dx*(1 if py<floor else .35)+.5))
            if not(0<=X<64 and 0<=Y<64): continue
            u=o/max(w,.5); st=math.sin(u*6.2+seed+t*1.2); v=2 if st>-.55 else 1
            if st>.45: v=3
            if lit and .14<t<.36 and st>-.1: v=4 if st>.7 else 3
            idx[Y,X]=v
        px+=dx*L/n; py+=dy*L/n
    return idx
SWING=dict(idle=0,combat_idle=0,walk=.10,run=.2,emote=.06,jump=.12)
def hair_ang(a,k,n,r):
    """How her hair hangs in this frame. For a side view + is behind her."""
    p=2*math.pi*k/max(1,(8 if a in('walk','run') else n)); s=SWING.get(a,.05); side=r in(1,3)
    if a=='walk': b=.12 if side else 0; q=p*2 if side else p
    elif a=='run': b=.62 if side else 0; q=p*2 if side else p
    elif a=='jump': b=.35 if side else 0; q=p
    else: b=.05 if side else 0; q=p
    return lambda t:b*min(1,.25+t*1.3)+s*math.sin(q-t*2.6)*(.3+t)
def skirt(body_leg,cx,top,a,k,n,r):
    """A skirt cut in one piece from the waist: DL long at every fold, wide at the hem, always covering her to the knee."""
    idx=np.full((64,64),-1); p=2*math.pi*k/max(1,(8 if a in('walk','run') else n)); side=r in(1,3); run=a in('run','jump'); mv=1 if run else .55 if a=='walk' else .12
    f=lambda x:x if r!=3 else 63-x
    leg=body_leg if r!=3 else body_leg[:,::-1]; c=cx if r!=3 else 63-cx
    for y in range(int(top),64):
        t=(y-top)/DL
        if t>1.25: break
        if side:
            fr=3.8+4.2*t**.8; bk=4.2+5.2*t**.8+(7.5 if run else 2.2 if a=='walk' else 0)*t**1.5+mv*1.3*t*math.sin(2*p-t*3)
        else:
            q=mv*1.6*t*math.sin(p-t*2); fl=1.8*t if run else 0; fr=4.4+6.4*t**.8+fl-q; bk=4.4+6.4*t**.8+fl+q
        l,e=c-fr,c+bk
        if t<.82:   # a knee pushes the cloth out, it never comes through it
            g=span(leg[y]); 
            if g and t>.12: l,e=min(l,g[0]-1),max(e,g[1]+1)
            if side and run: l=max(l,c-15); e=min(e,c+15)
        for x in range(int(round(l)),int(round(e))+1):
            u=(x-l)/max(1,e-l)
            h=1+.065*math.sin(u*15+p*(1 if run else 1)*(mv>.2))*(1 if mv>.2 else .8)-(.05*(1-u) if side else 0)-(.13*u*u if run and side else 0)-(0 if side else .08*(2*u-1)**2)
            if t>h or not 0<=x<64: continue
            w=math.sin(u*13+(math.sin(p)*.9 if mv>.2 else 0)+t*(1.2 if side else 0)); v=3 if w>-.35 else 2
            if w>.75 and .15<t: v=4
            if w<-.82 and t>.25: v=1
            if u>.86: v=min(v,2)
            if t<.1: v=1
            if t>h-.1 and v>1: v=min(5,v+1) if w>.6 else v
            idx[y,f(x)]=v
    return idx
def layer(p,a): return raw(p,a)
def cutter(q,r,c): return np.zeros((64,64,4),np.uint8) if q is None or q.shape[0]<r*64+64 or q.shape[1]<c*64+64 else q[r*64:r*64+64,c*64:c*64+64].copy()
def eyes(f,x0,x1,y1):
    C=dict(s=SK[4],l='#150c12',i='#2c1814',b='#6b3d28',w='#fbf6f0')
    for j,row in enumerate(('sslls','lwiis','ssbbs')):
        for i,k in enumerate(row):
            for x in(x0+5+i,x0+16-i):
                y=y1-6+j
                if 0<=x<64 and f[y,x,3]: f[y,x,:3]=H(C[k])
def dot(f,x,y,k):
    if 0<=x<64 and 0<=y<64: f[y,x]=(*H(k),255)
def flower(f,x,y):
    for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): dot(f,x+dx,y+dy,'#ff9db4')
    dot(f,x,y,'#ffe39a')
def frame(L,a,r,k,n):
    """One picture. L: the layers of this frame. r 0 back, 1 left, 2 front, 3 right."""
    hd=L['head']; ys,xs=np.where(hd[...,3]>0)
    if not len(ys): return None
    up=a not in('hurt','sit') and ys.min()>=4
    if up: L={q:tall(v) for q,v in L.items()}; hd=L['head']; ys,xs=np.where(hd[...,3]>0)
    x0,x1,y0,y1=int(xs.min()),int(xs.max()),int(ys.min()),int(ys.max()); hx=(x0+x1)/2
    b=L['body']; sh=L['shirt'][...,3]>127; lg=L['legs'][...,3]>127; sk=b[...,3]>127; f=np.zeros((64,64,4),np.uint8); s=1 if r==1 else -1
    low=a=='sit' or (a=='hurt' and k>1)
    cloth=sh|lg
    for x in range(64):   # a slit of skin between top and skirt is not an arm
        t=np.where(sh[:,x])[0]; u=np.where(lg[:,x])[0]
        if len(t) and len(u) and 1<u[0]-t[-1]<=4: cloth[t[-1]:u[0],x]=1
    rows=[y for y in range(64) if lg[y].any()]; top=rows[0] if rows else y1+14
    top=min(max(top-1,y1+8),y1+13); w=[span(cloth[y]) for y in range(top-1,top+2) if cloth[y].any()]; cx=float(np.median([(l+e)/2 for l,e in w])) if w else hx
    if r in(0,2): cx=max(hx-1.5,min(hx+1.5,cx))
    # her arms: skin beside or in front of her clothes, above where the hands end
    arm=sk&~cloth; arm[:y1+2]=0; arm[(top+9 if not low else top+4):]=0
    if r in(0,2): arm[:,:]&=~((np.abs(np.arange(64)-hx)<5)[None,:]&(np.arange(64)[:,None]<y1+8))
    else:
        d=(np.arange(64)-hx)*s; arm&=~((d<2)[None,:]&(np.arange(64)[:,None]<y1+5))
    if not low:   # shins and feet are not arms
        q=lg.any(1); 
        for y in range(top+5,64):
            g=span(lg[y])
            if g is None: arm[y]=0
    seen=np.zeros((64,64),bool)
    for y,x in zip(*np.where(arm)):
        if seen[y,x]: continue
        st=[(y,x)]; seen[y,x]=1; c=[]
        while st:
            u,v=st.pop(); c.append((u,v))
            for q in((u+1,v),(u-1,v),(u,v+1),(u,v-1)):
                if 0<=q[0]<64 and 0<=q[1]<64 and arm[q] and not seen[q]: seen[q]=1; st.append(q)
        if len(c)<8 or min(q[0] for q in c)>top+2 or sum(b[q][0]>150 for q in c)<4:
            for q in c: arm[q]=0
    lit=np.pad(arm&(b[...,0]>150),1); near=np.zeros((64,64),bool)
    for i in(0,1,2):
        for j in(0,1,2): near|=lit[i:i+64,j:j+64]
    arm&=near
    sb=np.where(sh.any(1))[0]
    if len(sb) and not low: top=min(top,max(y1+6,int(sb[-1])-1))
    # hair behind
    ang=hair_ang(a,k,n,r); floor=61 if low else 99
    if r==2:
        back=ribbon(hx+.2,y0+9,HL,lambda t:9.5-1.5*t if t<.8 else 8.3-(t-.8)*22,ang,.4,False,floor); paint(f,back,HR)
    over(f,b)
    # the dress
    top_=L['shirt']; v=top_[...,:3].astype(int).sum(-1); idx=np.full((64,64),-1)
    if sh.any():
        cs=np.unique(v[sh])
        for y,x in zip(*np.where(sh)):
            if y>top+2: continue
            z=np.searchsorted(cs,v[y,x])/max(1,len(cs)-1); idx[y,x]=[0,1,2,3,3,4][int(round(z*5))]
        for i in range(6): f[idx==i]=(*H(RED[i]),255)
    if len(sb) and not low:   # a slight build, small in the chest (Cap, Dec 30)
        if r in(1,3):
            w=[q for q in(span(sh[y]) for y in range(int(sb[-1])-2,int(sb[-1])+1)) if q]
            if w:
                e=min(q[0] for q in w)-1 if r==1 else max(q[1] for q in w)+1
                for y in range(y1+2,int(sb[-1])+1):
                    out=[x for x in np.where(sh[y])[0] if (x<e if r==1 else x>e)]
                    if not out: continue
                    n=1 if len(out)<3 else 2; q=span(sh[y]); X=range(q[0],q[0]+n) if r==1 else range(q[1]-n+1,q[1]+1)
                    z=q[0]-1 if r==1 else q[1]+1
                    if 0<=z<64 and f[y,z,3]: continue   # her far arm starts here
                    for x in X:
                        if not arm[y,x]: f[y,x]=0
                    x=q[0]+n if r==1 else q[1]-n
                    if not arm[y,x]: dot(f,x,y,RED[0])
        for y,x in zip(*np.where(sh)):   # flat cloth, no shine on it
            if not arm[y,x] and f[y,x,3] and tuple(f[y,x,:3])==H(RED[4]): dot(f,x,y,RED[3])
    g=next((q for q in(span(sh[y]) for y in range(int(sb[-1]),int(sb[0])-1,-1)) if q and q[1]-q[0]>5),None) if len(sb) else None
    if g:   # no gap at her waist
        for y in range(int(sb[-1]),int(top)+3):
            for x in range(g[0],g[1]+1):
                if y<64 and not arm[y,x] and not sh[y,x] and f[y,x,3]: dot(f,x,y,RED[1])
    if not low: paint(f,skirt(lg,cx,top,a,k,n,r),RED)
    else: lap(f,cx,top,a,k,r,sk,lg)
    f[arm]=b[arm]
    # choker, head, face
    if r!=0:
        for x in range(x0+6,x1-5): 
            if f[y1+1,x,3]: dot(f,x,y1+1,'#17101a')
    over(f,hd); over(f,L['face'])
    if r in(1,3) or a=='hurt' and k>1:   # dark brown eyes, not the pack's blue
        z=f[y1-8:y1,x0:x1+1]; c=z[...,:3].astype(int); m=(c[...,2]>c[...,0]+12)&(z[...,3]>0); l=c.sum(-1)//3; z[m&(l<75),:3]=H('#1d0f12'); z[m&(l>=75)&(l<140),:3]=H('#4a2a1e'); z[m&(l>=140)&(l<205),:3]=H('#6b3d28')
    if r==2 and a!='climb' and not(a=='hurt' and k>1): eyes(f,x0,x1+1,y1)
    cap=L['cap'].copy(); cap[y1+(1 if r else 3):]=0; 
    if r in(1,3):   # nothing hangs in front of her face
        d=(np.arange(64)-hx)*s; cap[y0+9:,d<0]=0
    if r==0:
        idx=ribbon(hx+.2,y0+9,HL,lambda t:9.2-1.6*t if t<.75 else 8-(t-.75)*26,ang,.4,True,floor); over(f,cap); paint(f,idx,HR,cap[...,3]>127); cap[y0+8:]=0
    elif r in(1,3):
        g=ang if r==1 else (lambda t:-ang(t)); X=hx+s*4.6
        idx=ribbon(X,y0+9,HL,lambda t:4.4-.6*t if t<.7 else 4-(t-.7)*11,g,.9 if r==1 else 2.2,True,floor)
        if not low: m=arm.copy(); m[:y1+3]=0; idx[m]=-1
        paint(f,idx,HR)
    over(f,cap)
    if r==2:   # a lock over each shoulder
        for sd in(-1,1):
            idx=ribbon(hx+sd*9.2,y0+9,19,lambda t:1.7 if t<.7 else 1.7-(t-.7)*4,lambda t:-sd*.12+ang(t)*.7+sd*.22*math.sin(t*6),1+sd,False,floor); paint(f,idx,HR)
    if a!='climb':
        for x,y in ((x1-2,y0+3),(x1-5,y0+1),(x1,y0+7)) if r!=3 else ((x0+2,y0+3),(x0+5,y0+1),(x0,y0+7)): flower(f,x,y)
    return f
def lap(f,cx,top,a,k,r,sk,lg):
    """On the ground: the skirt pools round her."""
    idx=np.full((64,64),-1); g=np.where((sk|lg).any(1))[0]; bot=int(g[-1])
    if a=='sit' and k==2:   # on a chair: the skirt lies over her lap and hangs at her knees, her feet show and nothing reaches the floor behind her
        m=lg.copy(); m[:int(top)]=0; m[bot-(5 if r else 0):]=0; q=np.pad(m,1); m=q[1:-1,1:-1]|q[2:,1:-1]|q[:-2,1:-1]|q[1:-1,2:]|q[1:-1,:-2]; m[bot-(4 if r else 0):]=0; m[:int(top)]=0
        for y in range(64):
            g2=span(m[y])
            if g2:
                l,e=g2
                for x in range(l,e+1):
                    w2=math.sin((x-l)/max(1,e-l)*11+(y-top)*.12); idx[y,x]=1 if y==int(top) else 4 if w2>.75 else 3 if w2>-.3 else 2
        paint(f,idx,RED); return
    ls=[span((sk|lg)[y]) for y in range(top+3,bot+1)]; ls=[q for q in ls if q]; L,E=min(q[0] for q in ls),max(q[1] for q in ls)
    for y in range(int(top),bot+1):
        t=(y-top)/max(1,bot-top); w=4.5+7.5*t**.7
        l,e=cx-w,cx+w
        if r in(1,3):
            z=min(1,max(0,t*1.5))**.6; l,e=min(l,l+(L+3-l)*z),max(e,e+(E-3-e)*z)
        for x in range(int(round(l)),int(round(e))+1):
            u=(x-l)/max(1,e-l); w2=math.sin(u*12+t); v=3 if w2>-.3 else 2
            if w2>.75: v=4
            if t<.1: v=1
            if 0<=x<64: idx[y,x]=v
    paint(f,idx,RED)
def bake():
    meta={}; strips=[]; y=0
    for a in ANIM:
        Q=dict(body=swap(raw('body/bodies/female',a),SKIN,SK),head=swap(raw('head/heads/human/female',a),SKIN,SK),face=swap(raw('head/faces/female/neutral',a),SKIN,SK),cap=swap(raw('hair/long_straight/adult',a),HAIR0,HR),shirt=raw('torso/clothes/sleeveless/sleeveless2_scoop/female',a),legs=raw('legs/leggings/thin',a))
        for q in Q: 
            if Q[q] is None and (a,q)!=('hurt','face') and a!='climb': print('missing',a,q)
        b=Q['body']; nr,nc=b.shape[0]//64,b.shape[1]//64; out=np.zeros((nr*64,nc*64,4),np.uint8); used=0
        for r in range(nr):
            for c in range(nc):
                if a=='hurt' and c>2: out[:,c*64:c*64+64]=out[:,128:192]; used=nc; continue   # she ends on her knees, head bowed
                L={q:cutter(v,r,c) for q,v in Q.items()}; d=r if nr==4 else 0 if a=='climb' else 2
                if not L['body'][...,3].any(): continue
                z=frame(L,a,d,c,nc)
                if z is None: print('no head',a,r,c); continue
                out[r*64:r*64+64,c*64:c*64+64]=z; used=max(used,c+1)
        meta[a]=[y,used,nr]; y+=nr*64; strips.append(out[:,:used*64])
    img=np.zeros((y,max(s.shape[1] for s in strips),4),np.uint8); q=0
    for s in strips: img[q:q+s.shape[0],:s.shape[1]]=s; q+=s.shape[0]
    Image.fromarray(img).save(OUT+'ami.webp',lossless=True); return meta
if __name__=='__main__':
    m=json.load(open(OUT+'heroes.json')); m['ami']=bake(); m['ami']['lunge']=m['ami']['halfslash']; json.dump(m,open(OUT+'heroes.json','w')); print(m['ami'])
