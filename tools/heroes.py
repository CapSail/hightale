"""Bakes art/juni.webp plus her rows in art/heroes.json (Ami is made by ami.py since Dec 30). Rows per animation: up,left,down,right. Fails if a clothing layer is missing."""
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
# ---- The bodies (Cap, Dec 25: start over). The packs only give the pose: where the arms, hips and feet are. The figure itself is drawn here, row by row.
# Half widths from the middle, by row, for a frame whose bib starts at row 40. Front and back share them.
FIG=dict(juni={39:6,40:7,41:7,42:7,43:7,44:6,45:5,46:5,47:7,48:8,49:9,50:9,51:8,52:8,53:8,54:7,55:7,56:7,57:7,58:7},ami={39:5,40:6,41:6,42:6,43:5,44:4,45:4,46:5})
# Only from behind (Cap, Dec 26: "back and butt don't make anatomy sense", "just from the back"): one easy line from waist to hip to leg.
BACK={**FIG['juni'],45:6,46:6,47:7,48:8,49:9,50:9,51:9,52:8,53:8}   # "some cake is fine, she's our curvy"
# From the side: pixels added in front and behind.
SIDE=dict(juni={41:(1,0),42:(1,0),45:(-1,0),46:(-1,0),47:(0,1),48:(0,2),49:(0,2),50:(1,2),51:(1,1),52:(1,1),53:(0,0)},ami={41:(1,0),42:(1,0)})
def runs(m):
    x=np.where(m)[0]
    return (x[0],x[-1]) if len(x) else None
def put(o,y,src,l,r,L,R):
    """Row y: the piece src[l..r] redrawn from L to R, its end pixels kept as the outline."""
    n=R-L+1
    for i in range(n):
        x=L+i
        if not 0<=x<64: continue
        if i==0: q=src[l]
        elif i==n-1: q=src[r]
        else: q=src[l+1+int((i-.5)*(r-l-1)/(n-2))] if r-l>1 else src[l]
        if q[3]>127: o[y,x]=q
def shade(u,k): return k[0] if abs(u)>=1 else k[3] if -.62<u<-.12 else k[1] if u>.6 else k[2]
def juni_body(b,sh,ov,r,a,k,bob,hx):
    """b body, sh shirt, ov overalls: one frame each. r 0 back, 1 left, 2 front, 3 right."""
    moss=[(*H(z),255) for z in MOSS]; cream=[(*H(z),255) for z in CREAM]
    full=b.copy(); over(full,sh); over(full,ov); g=ov[...,3]>127; rows=np.where(g.any(1))[0]
    if a=='sit' and r==0 and len(rows):   # sitting, from behind: plain cloth with a seam, not a shiny ball
        for y in rows:
            q=runs(g[y]); m=(q[0]+q[1])//2
            for x in range(q[0],q[1]+1):
                if g[y,x] and tuple(full[y,x,:3]) in [z[:3] for z in moss[2:]]: full[y,x]=moss[1] if (x==m and y>rows[0]+1) or x>q[1]-3 else moss[2]
    if a=='sit' and r==2 and k==1 and len(rows):   # kneeling, facing us: cloth over her knees, not two shiny balls
        for y in range(rows[-1]-8,rows[-1]+1):
            for x in range(64):
                if g[y,x]:
                    for i in(4,3):
                        if tuple(full[y,x,:3])==moss[i][:3]: full[y,x]=moss[i-1]; break
    if not len(rows) or a=='sit' or (a=='hurt' and k>1): return full
    wide=[y for y in rows if g[y].sum()>=7]; d=wide[0]-40
    if abs(d-bob)>2: d=bob   # an arm hides the bib: go by her chin instead
    o=full.copy(); fig=BACK
    if r in(0,2):
        hip=[runs(g[y]) for y in range(48+d,51+d) if g[y].any()]; c=int(round(np.median([(l+q+1)/2 for l,q in hip]))) if hip else 32; c=max(hx-1,min(hx+1,c)) if a=='run' else max(hx-2,min(hx+2,c))
        skin=b[...,3]>127; shirt=(sh[...,3]>127) if sh is not None else skin
        arm=np.zeros((64,64),bool)
        for y in range(64):
            for x in range(64):
                if full[y,x,3]<128 or g[y,x]: continue
                if y<50+d and (not c-7<=x<=c+6 or (y>42+d and not shirt[y,x]) or (r==2 and y>=40+d and c-5<=x<=c+4)): arm[y,x]=1
        lim={-1:c-14,1:c+13}
        if r==2:   # a leg lifted behind her: her hip on that side is no wider than the leg under it
            for s in(-1,1):
                lo,hi=(max(0,c-14),c) if s<0 else (c,c+14); fx=slice(lo,c-3) if s<0 else slice(c+3,hi); w0=np.where((b[:,fx,3]>127).sum(1)>1)[0]; q=runs(g[50+d,lo:hi])
                if q and len(w0) and w0.max()<(57 if a=='run' else 55)+d: lim[s]=lo+q[0 if s<0 else 1]
        for y in range(39+d,59+d):
            if y>63: break
            h=fig[y-d]; src=full[y].copy(); src[arm[y]]=0
            for x in range(64):
                if not arm[y,x]: o[y,x]=0
            if y<48+d:
                gm=runs(g[y])
                for x in range(c-h,c+h):
                    if y>=46+d and not lim[-1]-1<=x<=lim[1]+1: continue
                    u=(x-c+.5)/(h-.5); inbib=abs(x-c+.5)<(5 if y<44+d else 9) if r==2 else y>=45+d
                    o[y,x]=shade(u,moss if inbib else cream)
                if r==2 and y in(41+d,42+d):
                    for x in(c-5,c-4,c-3,c+1,c+2,c+3): o[y,x]=moss[4 if y==41+d or x in(c-4,c+2) else 3]
                    o[y,c-1]=o[y,c]=moss[2 if y==41+d else 1]
                if r==2 and y==44+d:
                    for x in range(c-h+1,c+h-1): o[y,x]=moss[1]
                    o[y,c-1]=o[y,c]=moss[2]
                if r==2 and y==43+d: o[y,c-1]=o[y,c]=moss[1]
                if r==0 and y<45+d:
                    for x in range(c-1-(45+d-y)//2,c+1+(45+d-y)//2):
                        if abs(x-c+.5)>(45+d-y)//2-.6: o[y,x]=moss[2]
            else:
                for s in(-1,1):
                    gap=1 if y>=55+d else 0; L,R=(max(c-h,lim[-1]),c-1-gap) if s<0 else (c+gap,min(c+h-1,lim[1])); lo,hi=(max(0,c-14),c) if s<0 else (c,c+14)
                    m=(src[lo:hi,3]>127); q=runs(m)
                    if not q: continue
                    fx=slice(lo,c-3) if s<0 else slice(c+3,hi); foot=np.where((b[:,fx,3]>127).sum(1)>1)[0].max(); cloth=y<=foot-4; up=foot<59+d
                    if not cloth or (up and y>=(50 if foot<(57 if a=='run' else 55)+d else 54)+d):
                        if r==2 and y>=54+d and m.sum()<3: continue   # the other leg's outline, on its own
                        for x in range(lo,hi):
                            if src[x,3]>127: o[y,x]=src[x]
                        continue
                    for x in range(L,R+1):
                        u=(x-L+.5)/(R-L+1)*2-1; edge=x==(L if s<0 else R) or (gap and x==(R if s<0 else L)) or y==foot-4
                        v=moss[0] if edge else moss[3] if -.55<u<.05 else moss[1] if (u>.6 if s<0 else u>.55) else moss[2]
                        o[y,x]=v
                    if 52+d<=y<56+d: o[y,c-1 if s<0 else c]=moss[0] if s<0 else moss[1]
        if r==0:
            # the seat of a pair of overalls: one soft shape with a seam, a little light on each side, no shine and no crease (Cap, Dec 26)
            for y in range(46+d,52+d):
                h=fig[y-d]
                for x in range(c-h,c+h):
                    if arm[y,x]: continue
                    u=(x-c+.5)/(h-.5); o[y,x]=moss[0] if abs(u)>=1 else moss[1] if u>.72 else moss[3] if y>=48+d and (-.72<u<-.3 or .22<u<.5) else moss[2]
                if y>=49+d: o[y,c-1]=moss[1]
        o[arm]=full[arm]
        return o
    f=1 if r==1 else -1   # facing left: the front is the low side
    F=lambda a:a if f==1 else a[:,::-1]
    fu,G,o2=F(full),F(g),F(full).copy()
    for y in range(64):
        df,db=SIDE['juni'].get(y-d,(0,0)); q=runs(G[y])
        if not q or (df,db)==(0,0): continue
        l,rr=q; piece=np.zeros((64,4),np.uint8); piece[G[y]]=fu[y][G[y]]
        near=np.zeros(64,bool); near[l+2:]=(fu[y,l+2:,3]>127)&~G[y,l+2:]
        for x in range(l,rr+1):
            if not G[y,x]: piece[x]=moss[2]
        L,R=l-df,rr+db; o2[y][G[y]]=0
        if df<0: o2[y,l]=0
        put(o2,y,piece,l,rr,L,R)
        o2[y][near]=fu[y][near]
    return F(o2).copy()
def ami_body(b,tp,sk,r,a,k,hx):
    """b body, tp bodice, sk the pack's skirt (only its place is used). A short dress in one piece, soft at the waist, bare legs under it (Cap, Dec 25)."""
    full=b.copy(); over(full,tp); s=sk[...,3]>127; rows=np.where(s.any(1))[0]
    red=[(*H(z),255) for z in ('#2a0a14','#5a1622','#7d1f2c','#9a2c39','#bd4a55')]; skin=b[...,3]>127
    if not len(rows): return full
    y0,y1=rows[0],rows[-1]; low=a=='sit' or (a=='hurt' and k>1)
    if a=='sit' and r in(1,3) and k<2: over(full,sk); over(full,tp); return full   # on the ground the skirt drapes over her knees
    if low:   # sitting or fallen: only her lap is covered
        q=runs(s[y0:y0+4].any(0)); cx=(q[0]+q[1]+1)/2; o=full.copy()
        for y in range(y0,y1+1):
            for x in range(64):
                if s[y,x] and ((x-cx+.5)**2/64+(y-y0)**2/64<1 or not skin[y,x] and (x-cx+.5)**2/64+(y-y0)**2/64<1.3): o[y,x]=sk[y,x]
        over(o,tp); return o
    front=r in(0,2); mid=lambda q:float(np.median([(l+e+1)/2 for l,e in q]))
    c0=mid([runs(s[y]) for y in range(y0+2,y0+5)]); c0=max(hx-1.,min(hx+1.,c0)) if front else c0
    top=y0; hem=top+8; g=(tp[...,3]>127) if tp is not None else np.zeros((64,64),bool); arm=np.zeros((64,64),bool); o=full.copy()
    leg=[runs(skin[y]) for y in range(hem-1,hem+3)]; leg=[q for q in leg if q]; c1=mid(leg) if leg else c0; c1=c0+max(-1.5,min(1.5,c1-c0))
    c=int(round(c0))
    if front:
        up=np.where(g.sum(1)>=9)[0]; e=up[0]-39 if len(up) and abs(up[0]-39)<=4 else top-45
        for y in range(39+e,hem+1):
            for x in range(64):
                if skin[y,x] and not g[y,x] and (abs(x-c+.5)>6 if y<top else (not s[y,x] and y<top+7 and (abs(x-c+.5)>5 or a in('slash','thrust','shoot','spellcast')))) or (a in('slash','thrust','shoot','spellcast') and k>0 and 41+e<=y<top and skin[y,x] and not g[y,x] and not s[y,x] and r==2): arm[y,x]=1
        prof={39:5,40:6,41:6,42:6,43:5,44:5,45:4,46:4}
        for y in range(39+e,top):
            h=prof.get(y-e,5)
            for x in range(c-9,c+9):
                if not arm[y,x]: o[y,x]=0
            for x in range(c-h,c+h):
                if arm[y,x]: continue
                u=(x-c+.5)/(h-.5); o[y,x]=red[0] if abs(u)>=1 else red[3] if -.7<u<.1 else red[2]
            if r==2:
                if y-e in(40,41):
                    for x in((c-4,c-3,c+1,c+2) if y-e==40 else (c-4,c+1)):
                        if not arm[y,x]: o[y,x]=red[4]
                if y-e==42:
                    for x in(c-4,c-3,c-2,c+1,c+2,c+3):
                        if not arm[y,x]: o[y,x]=red[1]
    else:
        for y in range(top,top+7):
            for x in range(64):
                if skin[y,x] and not s[y,x]: arm[y,x]=1
    P=[4,5,6,7,8,8,9,9,10] if front else [4.5,5,6,6.5,7,7.5,8,8,8.5]
    for y in range(top,min(63,hem)+1):
        t=(y-top)/(hem-top); cc=c0+(c1-c0)*t; h=P[y-top]; L,R=int(round(cc-h)),int(round(cc+h))-1
        if t>.5:   # it gives when a knee comes up
            q=runs(skin[y]&~arm[y]); w=(t-.3)*6
            w=min(w,2)
            if q: L=int(max(L-w,min(L,q[0]))); R=int(min(R+w,max(R,q[1])))
        for x in range(64):
            if (x<L or x>R) and not arm[y,x] and (y>=top+7 or L-4<=x<=R+4) and not (skin[y,x] and y>=hem-1): o[y,x]=0
        for x in range(L,R+1):
            if arm[y,x]: continue
            u=(x-(L+R)/2)/((R-L+1)/2); fold=t>.4 and (x-L in(int((R-L)*.3)+(k%4==1),int((R-L)*.62)-(k%4==3)) if front else x in(int(c0)-3,int(c0)+2))
            o[y,x]=red[0] if x in(L,R) or y==hem else red[1] if u>.72 or fold or y==top else red[3] if -.65<u<-.05 else red[2]
        if y==hem:   # the hem dips in the middle
            for x in(L,R): o[y,x]=0 if not skin[y,x] else o[y,x]
            for x in range(L+1,R): o[y,x]=red[1] if L+1<x<R-1 else red[0]
    if front:   # slimmer legs, a little closer together
        for y in range(hem+1,64):
            for sd in(-1,1):
                xs=[x for x in(range(0,c) if sd<0 else range(c,64)) if skin[y,x] and not arm[y,x]]
                if len(xs)<5: continue
                px=[tuple(o[y,x]) for x in xs]; m=len(xs)//2; px.pop(m)
                for x in xs: o[y,x]=0
                xs=xs[1:] if sd<0 else xs[:-1]
                for x,q in zip(xs,px): o[y,x]=q
    over(o,np.where(g[...,None]&(np.arange(64)[:,None,None]<(39+e if front else top)),tp if tp is not None else 0,0).astype(np.uint8)); o[arm]=full[arm]
    return o
LEGS=(50,51,53,55)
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
# Cap, Dec 25: her eyes pointed outwards under one flat lid, "a little shelfy". From the front the lids are short and round and the pupils sit in. Three rows of her eyes, nothing else on her face.
def ami_eyes(f,h):
    if h is None or not h[...,3].any(): return
    ys,xs=np.where(h[...,3]>0); C=dict(s='#f6d0a4',l='#1d0f12',i='#3a211c',b='#6b3d28',w='#f4f7f8')
    for j,row in enumerate(('sslls','lwiis','ssbbs')):
        for i,k in enumerate(row):
            for x in(xs.min()+5+i,xs.min()+16-i):
                y=ys.max()-6+j
                if 0<=x<64 and f[y,x,3]: f[y,x,:3]=H(C[k])
def crumbs(f):
    """Loose pixels that touch nothing are swept away."""
    seen=np.zeros((64,64),bool)
    for y,x in zip(*np.where(f[...,3]>0)):
        if seen[y,x]: continue
        st=[(y,x)]; seen[y,x]=1; c=[]
        while st:
            a,b=st.pop(); c.append((a,b))
            for q in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                if 0<=q[0]<64 and 0<=q[1]<64 and f[q][3] and not seen[q]: seen[q]=1; st.append(q)
        if len(c)<6:
            for q in c: f[q]=0
    return f
def tall(f,rows=None):
    """Four pixels more leg: everything above the thigh moves up, four leg rows are repeated."""
    o=f
    for y in rows or LEGS:
        if o[0,:,3].any(): break   # never cut the top off her hair
        n=o.copy(); n[0:y]=o[1:y+1]; o=n
    return o
CHIN=int(np.where(raw('head/heads/human/female','idle')[128:192,:64,3].any(1))[0].max())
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
            P1=need('shirt',rank(g('torso/clothes/longsleeve/longsleeve2_scoop/female'),CREAM)); P2=need('overalls',rank(g('torso/aprons/overalls/female','forest'),MOSS)); fr=raw('hair/curly_long/adult',a); bk=None
        else:
            P2=need('skirt',rank(g('legs/skirts/belle/thin'),SK),rank(g('legs/skirts/plain/thin'),SK),rank(g('legs/skirts/straight/thin'),SK)); P1=need('top',rank(g('dress/bodice/female','maroon'),RED),rank(g('torso/clothes/sleeveless/sleeveless2_scoop/female'),RED))
            fr=raw('hair/wavy/adult/fg',a); sd=raw('hair/xlong_wavy/adult/fg',a); bk=raw('hair/xlong_wavy/adult/bg',a)
            if fr is not None and sd is not None and fr.shape==sd.shape and fr.shape[0]==256: fr=fr.copy(); fr[64:128]=sd[64:128]; fr[192:256]=sd[192:256]
            hu=raw('hair/half_up/adult',a)
            if fr is not None and hu is not None and hu.shape[0]==fr.shape[0] and (fr.shape[0]==256 or a=='climb'):
                w2=min(hu.shape[1],fr.shape[1])
                for r0 in(64,192) if fr.shape[0]==256 else(): over(fr[r0:r0+64,:w2],hu[r0:r0+64,:w2])
                if sd is not None and sd.shape==fr.shape:   # from behind too: long, tied half up, the same hair she has from the side (Cap, Dec 26: "very feminine")
                    fr[0:64]=sd[0:64]
                    for z in range(w2//64):
                        q=hu[0:64,z*64:z*64+64].copy(); t=np.where((q[...,3]>0).any(1))[0]
                        if not len(t): continue
                        f=fr[0:64,z*64:z*64+64]; xs=np.where((q[t[0]:t[0]+16,:,3]>0).any(0))[0]; c=(xs[0]+xs[-1]+1)/2; q[t[0]+18:]=0
                        for v in range(t[0]+15,64):   # it narrows to a soft point in the small of her back, so her arms, her waist and the dress show
                            n=v-t[0]-15; w3=(10,10,10,9.6,9,9,8.6,8.6,8,8,7.6,7,6,5,3.6,2)[n] if n<16 else 0; e=np.where(f[v,:,3]>0)[0]; m=max(-1.,min(1.,((e[0]+e[-1]+1)/2-c)*.4))*min(1,n/6) if len(e) else 0; X=[x for x in range(64) if abs(x+.5-c-m)<w3 and f[v,x,3]]
                            for x in range(64):
                                if x not in X: f[v,x]=0
                            for x in X[:1]+X[-1:]: f[v,x,:3]=H(HAIR[0])
                            if n==15:
                                for x in X: f[v,x,:3]=H(HAIR[0])
                        over(f,q)
        if fr is None: MISS.append((who,a,'hair'))
        if who=='ami' and a not in('sit','hurt'):   # the pack leaves a loose tip of hair at her hip when she faces us
            for q in(fr,bk):
                if q is None or q.shape[0]!=256: continue
                for z in range(q.shape[1]//64):
                    e=runs((q[128+38:192,z*64:z*64+64,3]>127).any(0))
                    if e and e[1]-e[0]<30: q[128+41:192,z*64:z*64+64]=0
        fr,bk=swap(fr,HAIR,w['hair']),swap(bk,HAIR,w['hair']); hd=swap(raw('head/heads/human/female',a),SKIN,w['skin']); fc=brown(swap(raw('head/faces/female/neutral',a),SKIN,w['skin'])); hd=brown(hd)
        if who=='ami':   # Cap, Dec 25: the faces were great, only her brow was hard. The red line over her eyes goes soft; nothing else changes
            for q in(fc,hd):
                if q is None: continue
                for r in range(q.shape[0]//64):
                    for c in range(q.shape[1]//64):
                        z=q[r*64:r*64+64,c*64:c*64+64]; k=hd[r*64:r*64+64,c*64:c*64+64,3]; ys=np.where(k.any(1))[0]
                        if not len(ys): continue
                        t=ys.max()-8; v=z[t:t+2]; X0=np.where(k.any(0))[0].min(); m=np.zeros(v.shape[:2],bool); m[:,X0+4:X0+17]=1
                        for a0,b0 in((1,3),(2,4)): v[m&(v[...,:3]==H(w['skin'][a0])).all(-1),:3]=H(w['skin'][b0])
        if hd is None: MISS.append((who,a,'head')); continue
        nr,nc=b.shape[0]//64,b.shape[1]//64; out=np.zeros_like(b)
        for r in range(nr):
            for c in range(nc):
                s=(slice(r*64,r*64+64),slice(c*64,c*64+64)); f=np.zeros((64,64,4),np.uint8); cut=lambda z:None if z is None or z.shape[0]<r*64+64 or z.shape[1]<c*64+64 else z[s]
                if not b[s][...,3].any(): continue
                hq=cut(hd); cy=np.where(hq[...,3].any(1))[0].max() if hq is not None and hq[...,3].any() else CHIN; bob=int(cy-CHIN); hx=int(round(np.where(hq[...,3]>0)[1].min()/2+np.where(hq[...,3]>0)[1].max()/2+.5)) if hq is not None and hq[...,3].any() else 32; over(f,cut(bk)); d0=r if nr==4 else 0 if a=='climb' else 2; over(f,(juni_body(b[s],cut(P1),cut(P2),d0,a,c,bob,hx) if who=='juni' else ami_body(b[s],cut(P1),cut(P2),d0,a,c,hx))); h=cut(hd); over(f,h); over(f,cut(fc)); who=='ami' and a!='climb' and (nr==1 or r==2) and ami_eyes(f,h); over(f,trim(cut(fr),r) if who=='juni' and nr==4 else cut(fr))
                if h is None or not h[...,3].any(): continue
                ys,xs=np.where(h[...,3]>0); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1; d=2 if nr==1 else r
                def dot(x,y,k):
                    if 0<=x<64 and 0<=y<64: f[y,x]=(*H(k),255)
                def fl(x,y,p,m):
                    for dx,dy in((0,-1),(-1,0),(1,0),(0,1)): dot(x+dx,y+dy,p)
                    dot(x,y,m)
                if who=='ami':
                    m=(f[...,0]>110)&(f[...,1]<75)&(f[...,2]<75)&(f[...,3]>0); m[y0+12:]=0; f[m,:3]=H('#2a1b20')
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
                out[s]=f if a in('hurt','sit') else tall(f) if who=='juni' else tall(crumbs(f),(55,56))
        if a=='hurt':   # the fall ends on her knees, head bowed. The pack's last frames fold her up with her feet in the air
            k=3
            if who=='ami':   # a loose strand cut across one eye: that side of her face is the other side, mirrored
                k=2; q=out[:,128:192]; q[34:42,26:34]=q[34:42,34:42][:,::-1].copy(); q[42,28:34]=q[42,34:40][::-1].copy()
            for c in range(k+1,nc): out[:,c*64:c*64+64]=out[:,k*64:k*64+64]
        meta[a]=[y,nc,nr]; y+=nr*64; strips.append(out)
    wd=max(s.shape[1] for s in strips); img=np.zeros((y,wd,4),np.uint8); q=0
    for s in strips: img[q:q+s.shape[0],:s.shape[1]]=s; q+=s.shape[0]
    Image.fromarray(img).save(R+f'game/art/{who}.webp',lossless=True); return meta
if __name__=='__main__':
    m={'juni':bake('juni')}; m={**json.load(open(R+'game/art/heroes.json')),**m}; json.dump(m,open(R+'game/art/heroes.json','w')); print({k:{a:v[1:] for a,v in x.items()} for k,x in m.items()}); print('MISSING',MISS); assert not MISS,'a clothing or hair layer is missing'
    a=[Image.open(R+f'game/art/{k}.webp') for k in W]; o=Image.new('RGB',(a[0].width+a[1].width+20,max(i.height for i in a)),'#6f8f5f'); o.paste(a[0],(0,0),a[0]); o.paste(a[1],(a[0].width+20,0),a[1]); o.save(R+'shots/heroes.png'); print(o.size)
