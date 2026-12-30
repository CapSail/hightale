"""Sets the feet of Ami and Juni right on the finished sheets (Cap, Dec 30: "a weird issue with the sprites and their feet while they run and while they celebrate").
The pack's own pictures are at fault, so both had it: seen from behind the running foot ran off the bottom of the picture and lost its sole, seen from the front it landed between
the legs, and with the arms up both feet stood out to the sides of the legs. Run it after heroes.py or ami.py, or after a new sheet with the same poses: python tools/steps.py [game/art folder]
It marks the sheet as done in heroes.json (steps), so it never does the same sheet twice."""
import hashlib,json,os,sys
import numpy as np
from PIL import Image
ART=(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','game','art'))+'/'
GROUND=62   # the first empty row under a standing foot
def cloth(f):
    """Trousers or skirt: green or red, dark rims included. Not skin, not the plain black rim."""
    r,g,b=(f[...,i].astype(int) for i in range(3)); return (f[...,3]>0)&(((g>=r+6)&(g>b))|((r>g*2.6)&(r>45)))
def rim(f,x0,x1):
    """A sole that was cut off gets its dark line back."""
    for x in range(x0,x1+1):
        ys=np.where(f[40:,x,3]>0)[0]
        if len(ys):
            y=ys[-1]+40
            if y<63 and f[y,x,:3].sum()>150 and y+1<=GROUND: f[y+1,x]=(42,24,28,255)
def land(f):
    """The foot that carries her stands on the ground line, not under it."""
    n=int(np.where(f[...,3].any(1))[0][-1])+1-GROUND
    if n<=0: return
    xs=np.where(f[GROUND:,:,3].any(0))[0]; x0,x1=max(0,xs[0]-1),min(63,xs[-1]+1); c=cloth(f); o=f.copy(); cut=f[63,x0:x1+1,3].any() and f[63,x0:x1+1,:3].max()>150
    n+=cut
    for x in range(x0,x1+1):
        w=np.where(c[:,x])[0]; h=int(w[-1]) if len(w) else 0
        if c[54:58,x].all():   # a trouser leg: the shin gives, the foot stays whole
            f[54:64-n,x]=o[54+n:64,x]; f[64-n:,x]=0
        else:                  # a skirt: the ankle slips up under the hem
            s=max(h+1,50); f[s:,x]=0
            for y in range(s,64):
                if o[y,x,3] and y-n>h: f[y-n,x]=o[y,x]
    if cut: rim(f,x0,x1)
def under(f,g,dx):
    """The foot goes under the leg that it belongs to: the one of the next step, g, which stands right."""
    c,d=cloth(f),cloth(g); last=lambda m:int(np.where(m.any(1))[0][-1]); y0=last(c)-1; u=last(d)-last(c)
    for y in range(y0,64):
        for x in range(64):
            if not c[y,x]: f[y,x]=0
    for y in range(y0,64):
        for x in range(64):
            Y,X=min(63,y+max(0,u)),x-dx
            if 0<=X<64 and g[Y,X,3] and not d[Y,X] and not c[y,x]: f[y,x]=g[Y,X]
def spurs(f):
    """Single dark pixels that stick out beside a sole."""
    for y in range(58,64):
        for x in range(1,63):
            if f[y,x,3] and f[y,x,:3].sum()<170 and (f[max(0,y-1):y+2,x-1:x+2,3]>0).sum()<=3: f[y,x]=0
def cheer(f,still):
    """Arms up, feet as she stands."""
    c,k=cloth(f),cloth(still); mid=lambda m,a,b:np.mean([x for y in range(a,b) for x in np.where(m[y])[0][[0,-1]]] or [32]); dx=int(round(mid(c,53,56)-mid(k,53,56)))
    skirt=still[52:][k[52:]][:,0].mean()>still[52:][k[52:]][:,1].mean(); y0=52 if skirt else 54; f[y0:]=0   # legs, hem and feet come from the standing picture
    for y in range(y0,64):
        for x in range(64):
            X=x-dx
            if 0<=X<64 and still[y,X,3] and (y>=57 or k[y,X]): f[y,x]=still[y,X]
def crumbs(f):
    seen=np.zeros((64,64),bool)
    for y,x in zip(*np.where(f[...,3]>0)):
        if seen[y,x]: continue
        st=[(y,x)]; seen[y,x]=1; c=[]
        while st:
            a,b=st.pop(); c.append((a,b))
            for q in((a+i,b+j) for i in(-1,0,1) for j in(-1,0,1)):
                if 0<=q[0]<64 and 0<=q[1]<64 and f[q][3] and not seen[q]: seen[q]=1; st.append(q)
        if len(c)<6:
            for q in c: f[q]=0
def fix(who,m):
    img=np.array(Image.open(ART+who+'.webp').convert('RGBA')); h=hashlib.sha1(img.tobytes()).hexdigest()[:10]
    if m.get('steps')==h: print(who,'is done already'); return
    at=lambda a,r,k:img[m[a][0]+r*64:m[a][0]+r*64+64,k*64:k*64+64]
    for r in range(4): 
        for k in range(m['run'][1]): crumbs(at('run',r,k))
    for r in range(4):
        for a in('run','walk'):
            for k in range(m[a][1]): land(at(a,r,k))
    under(at('run',2,0),at('run',2,1),-1); under(at('run',2,4),at('run',2,5),1)
    for r in range(4):
        for k in range(m['run'][1]): spurs(at('run',r,k))
    for r in(0,2): cheer(at('emote',r,2),at('idle',r,0))
    Image.fromarray(img).save(ART+who+'.webp',lossless=True); m['steps']=hashlib.sha1(np.array(Image.open(ART+who+'.webp').convert('RGBA')).tobytes()).hexdigest()[:10]
if __name__=='__main__':
    J=json.load(open(ART+'heroes.json'))
    for w in('juni','ami'): fix(w,J[w])
    json.dump(J,open(ART+'heroes.json','w'))
