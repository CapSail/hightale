"""Bakes villagers (npcs.webp), enemies (foes.webp) and Ami's wings into game/art. Everything facing right for enemies."""
import json,os
import numpy as np
from PIL import Image
import heroes as h
R=h.R; V=R+'vendor/oga/'; raw,swap,rank,over,SKIN,HAIR=h.raw,h.swap,h.rank,h.over,h.SKIN,h.HAIR
BP,HP=h.P['body'],h.P['hair']
def ramp(c,n=5):
    c=np.array(h.H(c),float); return ['#%02x%02x%02x'%tuple(int(v) for v in np.clip(c*f+a,0,255)) for f,a in ((.28,4),(.55,2),(.8,0),(1,0),(1.16,14))]
def npc(b,head,skin,hair,hc,parts,anims=('idle','walk','spellcast','slash','hurt','emote'),face='neutral',beard=None):
    sk=BP[skin] if isinstance(skin,str) else skin; out=[]; meta={}; y=0; hr=HP[hc] if hc in HP else ramp(hc,6)+['#ffffff']
    if hc not in HP: r=ramp(hc); hr=[r[0],r[1],r[2],r[2],r[3],r[4]]
    for a in anims:
        B=raw(f'body/bodies/{b}',a); L=np.zeros_like(B); bk=raw(f'hair/{hair}/bg',a); over(L,swap(bk,HAIR,hr)) if bk is not None else None
        over(L,swap(B,SKIN,sk))
        for p,c in parts:
            v=p.split('|'); im=raw(v[0],a,v[1] if len(v)>1 else ''); assert im is not None,(p,a); over(L,rank(im,ramp(c)))
        over(L,h.brown(swap(raw(f'head/heads/human/{head}',a),SKIN,sk))); f='elderly' if 'elderly' in head else ('male' if b=='male' else 'female'); fc=raw(f'head/faces/{f}/{face}',a); over(L,h.brown(swap(fc,SKIN,sk)))
        if beard: over(L,swap(raw(f'beards/beard/{beard}',a),HAIR,hr))
        fr=raw(f'hair/{hair}/fg',a); fr=raw(f'hair/{hair}',a) if fr is None else fr; assert fr is not None,(hair,a); over(L,swap(fr,HAIR,hr)); meta[a]=[y,B.shape[1]//64,B.shape[0]//64]; y+=B.shape[0]; out.append(L)
    W=max(o.shape[1] for o in out); I=np.zeros((y,W,4),np.uint8); q=0
    for o in out: I[q:q+o.shape[0],:o.shape[1]]=o; q+=o.shape[0]
    return Image.fromarray(I),meta
LS='torso/clothes/longsleeve/longsleeve/'; SK='legs/skirts/plain/thin'; ST='legs/skirts/straight/thin'; BT='feet/boots/basic/'
NP={
 'wick':dict(b='female',head='female_elderly',skin='light',hair='long_messy/adult',hc='#b9b4b8',parts=[(BT+'thin','#3a2c2c'),(ST,'#2c2436'),(LS+'female','#3b3148')]),
 'hesper':dict(b='female',head='female',skin='brown',hair='half_up/adult',hc='#241a1c',parts=[(BT+'thin','#5a3a2a'),(SK,'#7a4a2c'),(LS+'female','#d8c49a')]),
 'nan':dict(b='female',head='female_elderly',skin='olive',hair='bangs_bun/adult',hc='#e6e0da',parts=[(BT+'thin','#4a3a34'),(SK,'#54618a'),(LS+'female','#a9b6cc')]),
 'dorrit':dict(b='female',head='female_elderly',skin='bronze',hair='braid/adult',hc='#8f8a88',parts=[(BT+'thin','#4a3a34'),(SK,'#8a4a4a'),(LS+'female','#d9b0a0')]),
 'bram':dict(b='male',head='male_elderly',skin='light',hair='balding/adult',hc='#dcd6cc',beard='medium',parts=[(BT+'male','#4a3426'),('legs/pants/male','#6a5236'),(LS+'male','#7b8a52')]),
 'tam':dict(b='male',head='male',skin='amber',hair='messy1/adult',hc='#1c1820',parts=[(BT+'male','#2f2a30'),('legs/pants/male','#3a3a4a'),(LS+'male','#8b93a8')]),
 'pella':dict(b='female',head='female',skin='light',hair='ponytail/adult',hc='#d9b25a',parts=[(BT+'thin','#5a3a2a'),('legs/pants/thin','#6a6a4a'),(LS+'female','#c46a4a')]),
}
def npcs():
    M={}; ims=[]; y=0
    for k,v in NP.items(): im,m=npc(**v); M[k]={a:[t[0]+y,t[1],t[2]] for a,t in m.items()}; ims.append((im,y)); y+=im.height
    I=Image.new('RGBA',(max(i.width for i,_ in ims),y)); [I.paste(i,(0,q)) for i,q in ims]; I.save(R+'game/art/npcs.webp',lossless=True); json.dump(M,open(R+'game/art/npcs.json','w')); return I
O=V+'lpc-monsters/lpc-monsters/'; A=V+'animals/lpc animals 2022 v1.1/individual creature spritesheets/'
def row(f,w,hh,r,cs): return [(f,c*w,r*hh,w,hh) for c in cs]
F={
 'rat':dict(idle=row(A+'giant rat (Sevarihk).png',80,64,2,[0,1]),walk=row(A+'giant rat (Sevarihk).png',80,64,2,range(8)),hit=row(A+'giant rat (Sevarihk).png',80,64,2,[8,9,10,11])),
 'wolf':dict(idle=[(V+'wolfsheet1.png',320,96,64,32),(V+'wolfsheet1.png',384,96,64,32)],walk=[(V+'wolfsheet1.png',320+i*64,96,64,32) for i in range(5)],hit=[(V+'wolfsheet1.png',320+i*64,160,64,32) for i in range(5)],cast=[(V+'wolfsheet1.png',320+i*64,32,64,64) for i in (0,1,2,3,3,3)],die=[(V+'wolfsheet1.png',320+i*64,0,64,32) for i in range(4)]),
 'flower':dict(idle=row(O+'man_eater_flower.png',128,128,3,[0,1,2,1]),hit=row(O+'man_eater_flower.png',128,128,3,[3,4,5,4]),front=row(O+'man_eater_flower.png',128,128,2,[0,1,2,1])),
 'bee':dict(idle=row(O+'bee.png',32,32,3,range(4)),hit=row(O+'bee.png',32,32,3,[4,5]),front=row(O+'bee.png',32,32,2,range(4))),
 'slime':dict(idle=row(O+'slime.png',64,64,3,[0,1,2,1]),hit=row(O+'slime.png',64,64,3,[3,4,5,6,7]),front=row(O+'slime.png',64,64,2,[0,1,2,1])),
 'ghost':dict(idle=row(O+'ghost.png',64,64,3,[0,1,2,1]),hit=row(O+'ghost.png',64,64,3,[3,4,5]),front=row(O+'ghost.png',64,64,2,[0,1,2,1])),
 'beetle':dict(idle=row(V+'beetle_black.png',38,38,3,[0,1]),walk=row(V+'beetle_black.png',38,38,3,range(5)),hit=row(V+'beetle_black.png',38,38,3,[2,3,4])),
 'queen':dict(idle=row(V+'arachne-1.2/PNG/48x64/arachne-NESW.png',48,64,1,[0,1,2,1]),hit=row(V+'arachne-1.2/PNG/48x64/arachne-NESW.png',48,64,1,[0,2,0,2]),front=row(V+'arachne-1.2/PNG/48x64/arachne-NESW.png',48,64,2,[0,1,2,1])),
 'eye':dict(idle=row(O+'eyeball.png',64,64,3,[0,1,2,1]),hit=row(O+'eyeball.png',64,64,3,[3,4,5]),front=row(O+'eyeball.png',64,64,2,[0,1,2,1])),
 'worm':dict(idle=row(O+'big_worm.png',64,64,3,[0,1,2,1]),hit=row(O+'big_worm.png',64,64,3,[3,4,5]),front=row(O+'big_worm.png',64,64,2,[0,1,2,1])),
 'fox':dict(idle=row(A+'fox, woods.png',64,64,2,[0]),walk=row(A+'fox, woods.png',64,64,2,range(4)),front=row(A+'fox, woods.png',64,64,0,[0,1])),
 'bear':dict(idle=[(A+'bear, black.png',0,64*2,64,64)],walk=row(A+'bear, black.png',64,64,2,range(5)),hit=row(A+'bear, black.png',64,64,6,[0,1,2,2]),die=row(A+'bear, black.png',64,64,10,range(4))),
}
for k,n in (('deer','deer, light doe.png'),): F[k]=dict(idle=row(A+n,64,96,2,[0]),walk=row(A+n,64,96,2,range(4)))
F['hen']=dict(idle=row(V+'lpc-style-farm-animals/chicken_eat.png',32,32,3,[0,1,2,3,2,1]),walk=row(V+'lpc-style-farm-animals/chicken_walk.png',32,32,3,range(4)))
for n,f in (('bluejay','bird_1_bluejay'),('redbird','bird_1_red'),('whitebird','bird_1_white')): F[n]=dict(idle=row(V+f'lpc-birds/{f}.png',32,32,7,[0,0,0,1,2,1]),walk=row(V+f'lpc-birds/{f}.png',32,32,3,range(3)))
def foes():
    M={}; cells=[]; W=1024; x=y=hh=0; cache={}
    for k,an in F.items():
        M[k]={}
        for a,fr in an.items():
            L=[]
            for (f,sx,sy,w,h_) in fr:
                im=cache.setdefault(f,Image.open(f).convert('RGBA')); c=np.array(im.crop((sx,sy,sx+w,sy+h_))); mg=(c[...,0]>240)&(c[...,1]<20)&(c[...,2]>200); c[mg]=0
                if k=='queen': yl=(c[...,3]>0)&(c[...,1]>c[...,2].astype(int)+45)&(np.arange(c.shape[0])[:,None]>21); lum=c[...,:3].mean(-1)/255; c[yl,0]=(lum[yl]*110).astype(np.uint8); c[yl,1]=(lum[yl]*50).astype(np.uint8); c[yl,2]=(lum[yl]*125).astype(np.uint8)
                if x+w>W: x=0;y+=hh;hh=0
                cells.append((Image.fromarray(c),x,y)); L.append([x,y,w,h_]); x+=w; hh=max(hh,h_)
            M[k][a]=L
    I=Image.new('RGBA',(W,y+hh)); [I.paste(i,(a,b)) for i,a,b in cells]; I.save(R+'game/art/foes.webp',lossless=True); json.dump(M,open(R+'game/art/foes.json','w')); return I
def wings():
    base=Image.open(R+'game/art/ami.webp'); base=np.array(base); m=json.load(open(R+'game/art/heroes.json'))['ami']; out=[]; M={}; y=0
    for a in ('idle','spellcast','slash','hurt','walk'):
        y0,n,r=m[a]; s=base[y0:y0+r*64,:n*64]; bg,fg=raw('body/wings/feathered/adult/bg',a,'white'),raw('body/wings/feathered/adult/fg',a,'white'); print(a,None if bg is None else bg.shape,s.shape)
        if bg is None: continue
        c=ramp('#cfd6f2'); L=np.zeros_like(s); over(L,rank(bg,c)); over(L,s); over(L,rank(fg,c)); M[a]=[y,n,r]; out.append(L); y+=L.shape[0]
    W=max(o.shape[1] for o in out); I=np.zeros((y,W,4),np.uint8); q=0
    for o in out: I[q:q+o.shape[0],:o.shape[1]]=o; q+=o.shape[0]
    Image.fromarray(I).save(R+'game/art/owl.webp',lossless=True); j=json.load(open(R+'game/art/heroes.json')); j['owl']=M; json.dump(j,open(R+'game/art/heroes.json','w')); return Image.fromarray(I)
if __name__=='__main__':
    a,b,c=npcs(),foes(),wings(); o=Image.new('RGB',(a.width+b.width+20+c.width,max(a.height,b.height,c.height)),'#6f8f5f'); o.paste(a,(0,0),a); o.paste(b,(a.width+10,0),b); o.paste(c,(a.width+b.width+20,0),c); o.save(R+'shots/baked.png'); print(o.size)
