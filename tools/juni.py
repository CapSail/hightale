"""Bakes game/art/juni.webp and her rows in heroes.json (Cap, Dec 30: Juni looks like Nettle, an orchard druid: slim, leggy, long copper curls, one braid, green bodice, shorts, ankle boots).
The pack only gives the pose. Hair, braid, shorts, belt and leaves are drawn here, each from one fixed length, so they never change between frames.
python tools/juni.py            LPC=<folder that holds spritesheets/>  OUT=<game/art folder>"""
import json,math,os,sys
import numpy as np
from PIL import Image
import ami as A
from ami import H,raw,swap,over,span,paint,cutter,dot,hair_ang,SKIN,HAIR0
SK=['#3a1a16','#b5654a','#e0a07c','#f6c9a4','#ffe2c6','#fff1e0']
HR=['#34100c','#6f2110','#a23a16','#c9551d','#e57a30','#fbb064']
GR=['#142410','#28431a','#3d6424','#558633','#74a844','#a0cc66']
SH=['#101c10','#1c3018','#274222','#33552b','#33552b','#43693a']
BT=['#24120c','#4a2816','#6e3f22','#8f5830','#b47a48','#d09a64']
ANIM='idle walk run spellcast slash thrust combat_idle hurt emote sit jump halfslash climb'.split()
HL,BL,LEG=25,16,4   # length of her loose hair, of her braid, and how many rows longer than the pack her legs are
def longer(L,n=None):
    """Longer legs. The new rows go in where no foot and no hand is in the way, always the same number of them, so her height never changes."""
    b=L['body'][...,3]>127; g=L['legs'][...,3]>127; o=L['boot'][...,3]>127; T=np.where(g.any(1))[0]; t=int(T[0]) if len(T) else 45
    cost=[(9*o[y].sum()+2.5*(b[y]&~g[y]).sum()+3*(not g[y].any())+2.5*max(0,((L['body'][y,:,:3].astype(int).sum(-1)<260)&b[y]).sum()-5)+.3*abs(y-52),y) for y in range(t+3,57)]; y=min(cost)[1]
    for _ in range(LEG if n is None else n):
        for q in L: f=L[q].copy(); f[0:y]=L[q][1:y+1]; L[q]=f
    return L
def ground(L):
    """The foot that carries her stands on the ground line, never under it."""
    b=L['body'][...,3]>0; n=int(np.where(b.any(1))[0][-1])-61
    if n>0:
        for q in L: f=L[q].copy(); f[56:64-n]=L[q][56+n:64]; f[64-n:]=0; L[q]=f
        if (L['boot'][61,:,3]>127).any(): 
            for x in np.where(L['body'][61,:,3]>127)[0]: L['body'][61,x]=(*H(SK[0]),255); L['boot'][61,x,3]=255
    return L
def stand(L,I):
    """Arms up, feet as she stands (the pack puts them out to the sides)."""
    t=int(np.where((L['legs'][...,3]>127).any(1))[0][0])+3; mid=lambda Q,y:np.mean(span(Q['legs'][y,:,3]>127) or (32,32)); u=int(np.where((I['legs'][...,3]>127).any(1))[0][0])+3; dx=int(round(mid(L,t-2)-mid(I,u-2)))
    m=(I['legs'][...,3]>0)|(I['boot'][...,3]>0); m[53:]=1
    for q in('body','legs','boot'):
        o=np.zeros((64,64,4),np.uint8); k=I[q].copy(); k[~m]=0; k=np.roll(k,dx,1); o[:t]=L[q][:t]; n=64-u; d=min(64-t,n); o[64-d:]=k[64-d:]; o[t:64-d]=k[u]; L[q]=o
    return L
def lowboot(m):
    """Every boot ends at the ankle, on a lifted foot too."""
    seen=np.zeros((64,64),bool); o=np.zeros((64,64),bool)
    for y,x in zip(*np.where(m)):
        if seen[y,x]: continue
        st=[(y,x)]; seen[y,x]=1; c=[]
        while st:
            a,b=st.pop(); c.append((a,b))
            for q in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                if 0<=q[0]<64 and 0<=q[1]<64 and m[q] and not seen[q]: seen[q]=1; st.append(q)
        z=max(q[0] for q in c); h=z-min(q[0] for q in c)+1; w=max(q[1] for q in c)-min(q[1] for q in c)+1
        for q in c: o[q]=q[0]>z-6 or w>=9
    return o
def curls(x,y,L,W,ang,seed=0,lit=True,floor=99,side=0):
    """Loose curls: a fall of hair with a wavy edge and coils of light. side -1 or 1: only that edge waves."""
    idx=np.full((64,64),-1); n=L*5; px,py=float(x),float(y)
    for i in range(n+1):
        t=i/n; a=ang(t); dx,dy=math.sin(a),math.cos(a); w=W(t)
        if py>=floor: dx,dy=(1 if dx>=0 else -1)*.9,0
        el=.9*math.sin(t*L*.85+seed)*(t>.12); er=.9*math.sin(t*L*.85+seed+2.1)*(t>.12)
        for j in range(-int((w+1)*4),int((w+1)*4)+1):
            o=j/4
            if o<-w-el or o>w+er: continue
            X,Y=int(math.floor(px+o*(dy if py<floor else 0)+.5)),int(math.floor(py-o*dx*(1 if py<floor else .35)+.5))
            if not(0<=X<64 and 0<=Y<64): continue
            c=math.sin(o*1.55+seed+1.5*math.sin(t*L*.62+o*.35)); v=2
            if c>.25: v=3
            if c>.8: v=4
            if c<-.72: v=1
            if lit and .1<t<.34 and v>2: v=min(5,v+1) if c>.7 else v
            idx[Y,X]=v
        px+=dx*L/n; py+=dy*L/n
    return idx
def braid(f,x,y,L,ang):
    """One soft plait in the colours of her hair. It grows out of the curls, thins towards the tie and swings with them."""
    idx=np.full((64,64),-1); px,py=float(x),float(y); pat=((3,4,2),(3,3,2),(2,3,3),(2,4,3)); tie=[]
    for i in range(L):
        t=i/L; a=ang(t)
        for j in(-1,0,1):
            X,Y=int(math.floor(px+.5))+j,int(math.floor(py+.5))
            if not(0<=X<64 and 0<=Y<64) or (i>=L-2 and j==1) or (i==L-1 and j): continue
            idx[Y,X]=pat[i%4][j+1]
            if i==L-4: tie.append((X,Y))
        px+=math.sin(a); py+=math.cos(a)
    m=idx>=0; p=np.pad(m,1); out=(p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:])&~m; hair=[H(c) for c in HR]
    for Y,X in zip(*np.where(out)):
        if Y<=y+2: continue                       # no line where it leaves her hair
        on=f[Y,X,3]>0; own=on and tuple(int(c) for c in f[Y,X,:3]) in hair
        dot(f,X,Y,HR[1] if own else HR[0] if not on or Y>y+L-3 else HR[1])
    for i in range(6): f[idx==i]=(*H(HR[i]),255)
    for X,Y in tie: dot(f,X,Y,'#d8a048')
def spray(f,pts):
    """Her flowers: white, orange and violet, with leaves between."""
    for (x,y),(k,c) in zip(pts,(('#fff0e4','#ffd070'),('#ff9a4a','#ffe6a0'),('#b896ea','#ffe6a0'))):
        for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): dot(f,x+dx,y+dy,k)
        dot(f,x,y,c); dot(f,x+1,y+1,'#6fa03e')
def frame(L,a,r,k,n):
    hd=L['head']; ys,xs=np.where(hd[...,3]>0)
    if not len(ys): return None
    if a not in('hurt','sit') and ys.min()>=LEG+1: L=longer(L)
    elif a=='jump' and ys.min()>=3: L=longer(L,2)
    L=ground(L); hd=L['head']; ys,xs=np.where(hd[...,3]>0); x0,x1,y0,y1=int(xs.min()),int(xs.max()),int(ys.min()),int(ys.max()); hx=(x0+x1)/2; s=1 if r==1 else -1
    b=L['body']; sh=L['shirt'][...,3]>127; lg=L['legs'][...,3]>127; bt=L['boot'][...,3]>127; sk=b[...,3]>127; f=np.zeros((64,64,4),np.uint8)
    low=a=='sit' or (a=='hurt' and k>1); ang=hair_ang(a,k,n,r); floor=61 if low else 99
    rows=[y for y in range(64) if lg[y].any()]; top=rows[0] if rows else y1+13
    # hair behind her
    if r==2: paint(f,curls(hx,y0+8,HL-1,lambda t:9.6-.6*t if t<.7 else 9.2-(t-.7)*16,ang,.4,False,floor),HR)
    over(f,b)
    # ankle boots
    if bt.any():
        m=lowboot(bt)
        idx=np.full((64,64),-1); v=b[...,:3].astype(int).sum(-1)
        for y,x in zip(*np.where(m)): idx[y,x]=1 if v[y,x]<330 else 2 if v[y,x]<560 else 3
        idx[m&(v<170)]=0
        for i in range(6): f[idx==i]=(*H(BT[i]),255)
    if not low:   # a lifted leg keeps its dark edge underneath
        for y in range(top+6,61):
            for x in range(64):
                if f[y,x,3] and not f[y+1,x,3] and f[y,x,:3].astype(int).sum()>300 and (lg[y,x] or bt[y,x]): dot(f,x,y+1,SK[0])
    # shorts
    hem=(top+(8 if r==0 else 6 if r==2 else 5)) if not low else 99
    if r in(0,2) and not low and a in('climb','combat_idle','halfslash','thrust','jump'):   # legs together or bent: no bare strip under the hem
        for y in range(hem,min(hem+3,60)):
            g=span(lg[y])
            if not g or not sk[y,g[0]:g[1]+1].all() or (b[y,g[0]+3:g[1]-2,:3].astype(int).sum(-1)<330).any(): break
            hem=y+1
    m=lg.copy(); m[hem:]=0
    if low: # the thigh half of the leg only
        q=np.where(lg.any(1))[0]; m=lg&~bt
        m[top+(99 if r==0 else 6 if k==2 else 4):]=0
    idx=np.full((64,64),-1)
    for y in range(64):
        g=span(m[y])
        if not g: continue
        for x in range(g[0],g[1]+1):
            if m[y,x]: idx[y,x]=1 if x in(g[0],g[1]) else 3 if x<(g[0]+g[1])/2 else 2
    if not low:
        for x in range(64):
            if m[hem-1,x]: idx[hem-1,x]=5 if idx[hem-1,x]!=1 else 1
    for i in range(6): f[idx==i]=(*H(SH[i]),255)
    # bodice
    st=L['shirt']; v=st[...,:3].astype(int).sum(-1); sb=np.where(sh.any(1))[0]
    if sh.any():
        cs=np.unique(v[sh]); idx=np.full((64,64),-1)
        for y,x in zip(*np.where(sh)):
            z=np.searchsorted(cs,v[y,x])/max(1,len(cs)-1); idx[y,x]=[0,1,2,3,3,4][int(round(z*5))]
        for y in range(int(sb[-1])+1,int(top)+1):   # no gap at her waist
            g=span(sh[int(sb[-1])-1]) 
            if g:
                for x in range(g[0]+(1 if r in(0,2) else 0),g[1]+1-(1 if r in(0,2) else 0)):
                    if sk[y,x] and not low: idx[y,x]=2
        for i in range(6): f[idx==i]=(*H(GR[i]),255)
        if r==2 and not low and a!='hurt':
            c=int(round(hx))
            for y in range(y1+5,int(top)): 
                if idx[y,c]>0 and idx[y,c-1]>0: dot(f,c-(y%2),y,'#c98f4e'); dot(f,c-1+(y%2),y,GR[1])
    # belt and leaves
    if not low:
        g=span(m[top+1]) if top<62 else None
        if g:
            for x in range(g[0],g[1]+1):
                if lg[top+1,x] or lg[top,x]: dot(f,x,top,BT[2] if x%5 else '#e8c060')
            LV=[(g[0],-1),(g[1],1)] if r in(0,2) else [((g[0]+g[1])//2+s,s),(g[1] if r==1 else g[0],s)]
            for X,d in LV:
                for i,w in enumerate((2,2,2,1,1)):
                    for j in range(w): dot(f,X+d*(1-j) if i<4 else X+d,top+1+i,GR[4] if j==0 else GR[3])
    # arms go over her clothes where the pack draws them there
    over(f,hd); over(f,L['face'])
    if r in(1,3) or a=='hurt':
        z=f[y1-8:y1,x0:x1+1]; c=z[...,:3].astype(int); q=(c[...,2]>c[...,0]+12)&(z[...,3]>0); l=c.sum(-1)//3; z[q&(l<75),:3]=H('#24301c'); z[q&(l>=75)&(l<140),:3]=H('#1f6a3a'); z[q&(l>=140)&(l<205),:3]=H('#52b060')
    if r==2 and a!='climb' and not(a=='hurt' and k>1): face(f,x0,x1+1,y1)
    cap=L['cap'].copy(); cap[y1+(0 if r else 2):]=0
    if r in(1,3): d=(np.arange(64)-hx)*s; 
    if r in(1,3):
        for y in range(y0+8,64): cap[y,d<min(-1,-9+(y-y0-8)*2.2)]=0
    if r==0:
        over(f,cap); paint(f,curls(hx,y0+7,HL,lambda t:9.4-.4*t if t<.7 else 9-(t-.7)*17,ang,.4,True,floor),HR,cap[...,3]>127); c2=cap.copy(); c2[y0+7:]=0; over(f,c2)
    elif r in(1,3):
        g=ang if r==1 else (lambda t:-ang(t))
        paint(f,curls(hx+s*5.4,y0+8,HL,lambda t:4.1-.1*t if t<.7 else 4-(t-.7)*10,g,.9 if r==1 else 2.2,True,floor),HR); over(f,cap)
        if r==1: braid(f,hx+3,y1-2,BL,lambda t:-.34*(1-t)+ang(t)*.9)
    else:
        over(f,cap)
        paint(f,curls(hx-8.6,y0+9,16,lambda t:2.1 if t<.7 else 2.1-(t-.7)*4,lambda t:.05+ang(t)*.6,1,True,floor),HR)
        braid(f,hx+8,y1-3,BL,lambda t:-.42*math.sin(min(1,t*1.5)*3.14)+ang(t)*.6)
    if a!='climb':
        if r==2: spray(f,((x1-4,y0+2),(x1-1,y0+4),(x1,y0+7)))
        elif r==1: spray(f,((int(hx)+1,y0+3),(int(hx)+4,y0+5),(int(hx)+5,y0+8)))
        elif r==0: spray(f,((x0+4,y0+2),(x0+1,y0+4),(x0,y0+7)))
    return f
def face(f,x0,x1,y1):
    C=dict(s=SK[4],l='#4a2016',i='#1a5230',g='#5cc26a',w='#fffaf2',c='#fcc4a6')
    for j,row in enumerate(('slls','swii','swig','ccss')):
        for i,k in enumerate(row):
            for x in(x0+5+i,x0+16-i):
                y=y1-6+j
                if 0<=x<64 and f[y,x,3]: f[y,x,:3]=H(C[k])
    for y in(y1-1,y1):   # a soft jaw: the pack's shadow there reads as a wide mouth
        for x in range(x0+6,x1-6):
            if f[y,x,3] and 330<int(f[y,x,:3].sum())<690 and f[y,x,0]>150: f[y,x,:3]=H(SK[3] if y==y1 else SK[4])
    m=(x0+x1)//2
    for x in(m-1,m): dot(f,x,y1-1,'#cf5f52')
def bake(names=ANIM,save=True):
    meta={}; strips=[]; y=0
    for a in names:
        Q=dict(body=swap(raw('body/bodies/female',a),SKIN,SK),head=swap(raw('head/heads/human/female',a),SKIN,SK),face=swap(raw('head/faces/female/neutral',a),SKIN,SK),cap=swap(raw(CAP,a),HAIR0,HR),shirt=raw('torso/clothes/sleeveless/sleeveless2_scoop/female',a),legs=raw('legs/pants/thin',a),boot=raw('feet/socks/ankle/thin',a))
        for q in Q:
            if Q[q] is None and q!='face': print('missing',a,q)
        b=Q['body']; nr,nc=b.shape[0]//64,b.shape[1]//64; out=np.zeros((nr*64,nc*64,4),np.uint8); used=0
        for r in range(nr):
            for c in range(nc):
                if a=='hurt' and c>2: out[:,c*64:c*64+64]=out[:,128:192]; used=nc; continue
                L={q:cutter(v,r,c) for q,v in Q.items()}; d=r if nr==4 else 0 if a=='climb' else 2
                if not L['body'][...,3].any(): continue
                if a=='emote' and c==2 and d in(0,2): L=stand(L,{q:cutter(v,r,0) for q,v in Q.items()})
                z=frame(L,a,d,c,nc)
                if z is None: print('no head',a,r,c); continue
                out[r*64:r*64+64,c*64:c*64+64]=z; used=max(used,c+1)
        meta[a]=[y,used,nr]; y+=nr*64; strips.append(out[:,:used*64])
    img=np.zeros((y,max(s.shape[1] for s in strips),4),np.uint8); q=0
    for s in strips: img[q:q+s.shape[0],:s.shape[1]]=s; q+=s.shape[0]
    return img,meta
CAP='hair/wavy/adult/fg'
if __name__=='__main__':
    img,m=bake(); Image.fromarray(img).save(A.OUT+'juni.webp',lossless=True); j=json.load(open(A.OUT+'heroes.json')); import hashlib; m['steps']=hashlib.sha1(np.array(Image.open(A.OUT+'juni.webp').convert('RGBA')).tobytes()).hexdigest()[:10]; j['juni']=m;   # her feet are set right here, steps.py leaves her alone
    json.dump(j,open(A.OUT+'heroes.json','w')); print(m)
