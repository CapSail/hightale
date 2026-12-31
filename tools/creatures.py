"""Bakes villagers (npcs.webp), enemies (foes.webp) and Ami's wings into game/art. Everything facing right for enemies."""
import json,os
import numpy as np
from PIL import Image
import heroes as h
R=h.R; V=R+'vendor/oga/'; raw,swap,rank,over,SKIN,HAIR=h.raw,h.swap,h.rank,h.over,h.SKIN,h.HAIR
BP,HP=h.P['body'],h.P['hair']
def ramp(c,n=5):
    c=np.array(h.H(c),float); return ['#%02x%02x%02x'%tuple(int(v) for v in np.clip(c*f+a,0,255)) for f,a in ((.28,4),(.55,2),(.8,0),(1,0),(1.16,14))]
def npc(b,head,skin,hair,hc,parts,anims=('idle','walk','spellcast','slash','hurt','emote'),face='neutral',beard=None,hood=None,mask=None):
    sk=BP[skin] if isinstance(skin,str) else skin; out=[]; meta={}; y=0; hr=HP[hc] if hc in HP else ramp(hc,6)+['#ffffff']
    if hc not in HP: r=ramp(hc); hr=[r[0],r[1],r[2],r[2],r[3],r[4]]
    for a in anims:
        B=raw(f'body/bodies/{b}',a); L=np.zeros_like(B)
        if head is None: # clothes with nobody in them
            veil=ramp(hc); bg=raw('cape/solid/bg',a)
            if bg is not None and bg.shape==L.shape: over(L,rank(bg,ramp('#9fb4c4')))
            for p,c in parts:
                v=p.split('|'); im=raw(v[0],a,v[1] if len(v)>1 else ''); assert im is not None,(p,a); over(L,rank(im,ramp(c)))
            hd=raw('hat/cloth/hood/adult',a)
            if hd is not None and hd.shape==L.shape: over(L,rank(hd,veil))
            meta[a]=[y,B.shape[1]//64,B.shape[0]//64]; y+=B.shape[0]; out.append(L); continue
        bk=raw(f'hair/{hair}/bg',a); over(L,swap(bk,HAIR,hr)) if bk is not None else None
        over(L,swap(B,SKIN,sk))
        for p,c in parts:
            v=p.split('|'); im=raw(v[0],a,v[1] if len(v)>1 else ''); assert im is not None,(p,a); over(L,rank(im,ramp(c)))
        br=h.brown if isinstance(skin,str) else (lambda q:q); over(L,br(swap(raw(f'head/heads/human/{head}',a),SKIN,mask or sk))); f='elderly' if 'elderly' in head else ('male' if b=='male' else 'female'); fc=raw(f'head/faces/{f}/{face}',a); (None if mask else over(L,br(swap(fc,SKIN,sk))))
        if beard: over(L,swap(raw(f'beards/beard/{beard}',a),HAIR,hr))
        fr=raw(f'hair/{hair}/fg',a); fr=raw(f'hair/{hair}',a) if fr is None else fr; assert fr is not None,(hair,a); over(L,swap(fr,HAIR,hr))
        hd=raw('hat/cloth/hood/adult',a) if hood else None
        if hd is not None and hd.shape==L.shape: over(L,rank(hd,ramp(hood)))
        meta[a]=[y,B.shape[1]//64,B.shape[0]//64]; y+=B.shape[0]; out.append(L)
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
SEA=['#12303a','#1d4a52','#2f6e70','#4f9a92','#7cc4b0','#b4e6cf']; PALE=['#2a2c44','#4a5272','#7280a0','#9fb0c8','#c4d4e2','#e8f2f6']
NP.update({
 'corin':dict(b='female',head='female',skin='brown',hair='curly_short/adult',hc='#8f8a88',parts=[(BT+'thin','#2c2a34'),('legs/pants/thin','#3c4a5a'),(LS+'female','#c8a03c')]),
 'maris':dict(b='female',head='female',skin=PALE,hair='xlong_wavy/adult',hc='#c9d8d2',parts=[(BT+'thin','#8fa6ac'),(SK,'#dfe9ea'),(LS+'female','#dfe9ea')]),
 'registrar':dict(b='male',head='male_elderly',skin=PALE,hair='balding/adult',hc='#8fa0a8',parts=[(BT+'male','#1c1c26'),('legs/pants/male','#23242f'),(LS+'male','#2d2f3e')]),
 'merrow':dict(b='male',head='male',skin=SEA,hair='curly_long/adult',hc='#1f4a4a',parts=[('legs/pants/male','#244a58'),(LS+'male','#3a7478')]),
 'osk':dict(b='male',head='male_elderly',skin=PALE,hair='messy1/adult',hc='#cfd8d8',beard='medium',parts=[(BT+'male','#33383f'),('legs/pants/male','#4a4a5c'),(LS+'male','#7a5a4a')]),
 'pell':dict(b='female',head='female_elderly',skin=PALE,hair='bangs_bun/adult',hc='#7f8f98',parts=[(BT+'thin','#33383f'),(SK,'#7a4a6a'),(LS+'female','#b9a8c4')]),
 'vow':dict(b='female',head=None,skin='light',hair='',hc='#f2f6f4',parts=[(SK,'#e8efee'),(LS+'female','#f4f7f5')]),
})
BONE=['#4a3a3a','#8a7468','#bfa98f','#e2d2b4','#f4ead2','#fffaf0']; GILT=['#4a2a10','#8a5a1c','#c08a2c','#e6b84a','#f8dc84','#fff4c4']; ROSE=['#3a1424','#6e2a44','#a24a62','#cc7486','#eaa4ac','#ffd8d8']
NP.update({
 'mask1':dict(b='female',head='female',skin='brown',hair='long_straight/adult',hc='#241a24',hood='#5a2a5c',mask=BONE,parts=[(BT+'thin','#241c2c'),(ST,'#3c2048'),(LS+'female','#5a2a5c')]),
 'mask2':dict(b='male',head='male',skin='olive',hair='messy1/adult',hc='#241a24',hood='#23405a',mask=GILT,parts=[(BT+'male','#1c1c28'),('legs/pants/male','#22283c'),(LS+'male','#23405a')]),
 'mask3':dict(b='female',head='female',skin='light',hair='wavy/adult',hc='#8a3a2a',mask=ROSE,parts=[(BT+'thin','#3a1c24'),(SK,'#8a2a44'),(LS+'female','#d8c8c0')]),
 'usher':dict(b='male',head='male',skin='amber',hair='balding/adult',hc='#1c1820',hood='#1c1824',mask=BONE,parts=[(BT+'male','#121018'),('legs/pants/male','#1c1824'),(LS+'male','#2a2434')]),
 'auctioneer':dict(b='male',head='male',skin='light',hair='messy1/adult',hc='#e6e2ea',mask=GILT,parts=[(BT+'male','#201018'),('legs/pants/male','#2c1420'),(LS+'male','#9a2436')]),
 'hanne':dict(b='female',head='female_elderly',skin='amber',hair='braid/adult',hc='#e4ddd6',parts=[(BT+'thin','#4a3a34'),(SK,'#4a6a5a'),(LS+'female','#c9a26a')]),
})
NP.update({
 'ottoline':dict(b='female',head='female_elderly',skin='brown',hair='curly_short/adult',hc='#d8d4dc',parts=[(BT+'thin','#2c2430'),('legs/pants/thin','#3a3a54'),(LS+'female','#3c5a94')]),
 'bess':dict(b='female',head='female_elderly',skin='light',hair='long_straight/adult',hc='#f0ece6',parts=[(SK,'#cfd4e8'),(LS+'female','#e4e6f2')]),
 'longnight':dict(b='male',head='male',skin=['#05060f','#0a0c1c','#10142c','#171c3c','#222a54','#8fa0ff'],hair='messy1/adult',hc='#0c0c18',hood='#141838',mask=['#05060f','#0a0c1c','#10142c','#171c3c','#222a54','#8fa0ff'],parts=[(BT+'male','#0a0c1c'),('legs/pants/male','#0e1128'),(LS+'male','#161a3e')]),
})
BARK=['#23160f','#3e2a1c','#5c412b','#7a5a3c','#97764f','#b89a6c']; LEAFY=['#1d3318','#2f5226','#4a7a34','#6b9f48','#94c465','#c8e69a']; NOTE=['#8a8276','#b0a898','#d2cabb','#e8e2d4','#f6f2e8','#fffdf6']
NP.update({
 'fen':dict(b='female',head='female',skin='bronze',hair='curly_short/adult',hc='#6a3a24',parts=[(BT+'thin','#4a3426'),('legs/pants/thin','#7a5a30'),(LS+'female','#4a8a7a')]),
 'ivy':dict(b='female',head='female',skin='amber',hair='bangs_bun/adult',hc='#2a2226',parts=[(BT+'thin','#24242c'),(ST,'#4a4e5e'),(LS+'female','#d6d8de')]),
 'cobb':dict(b='female',head='female_elderly',skin='brown',hair='half_up/adult',hc='#9a9490',parts=[(BT+'thin','#2c2430'),(SK,'#5c4a5e'),(LS+'female','#5f86a4')]),
 'provost':dict(b='male',head='male_elderly',skin='olive',hair='balding/adult',hc='#c8c4c0',beard='medium',parts=[(BT+'male','#1c1c22'),('legs/pants/male','#2c2e3a'),(LS+'male','#7a2c3a')]),
 'alder':dict(b='male',head='male_elderly',skin=BARK,hair='messy1/adult',hc='#4a6a30',beard='medium',parts=[(BT+'male','#3a2a1c'),('legs/pants/male','#4c3826'),(LS+'male','#6a4e30')]),
 'sprig':dict(b='female',head='female',skin=LEAFY,hair='curly_short/adult',hc='#8ac04a',parts=[(BT+'thin','#5a4228'),(SK,'#7a9a40'),(LS+'female','#a8c860')]),
 'city1':dict(b='male',head='male',skin='light',hair='balding/adult',hc='#5a5048',parts=[(BT+'male','#1c1c22'),('legs/pants/male','#3a3e4a'),(LS+'male','#6c7484')]),
 'city2':dict(b='female',head='female',skin='bronze',hair='half_up/adult',hc='#3a2a26',parts=[(BT+'thin','#24242c'),(SK,'#3e4250'),(LS+'female','#8a90a0')]),
 'city3':dict(b='male',head='male',skin='brown',hair='messy1/adult',hc='#1e1a1c',parts=[(BT+'male','#1c1c22'),('legs/pants/male','#4a4a54'),(LS+'male','#a8aab0')]),
 'city4':dict(b='female',head='female_elderly',skin='light',hair='bangs_bun/adult',hc='#b8b4b0',parts=[(BT+'thin','#24242c'),(SK,'#565a68'),(LS+'female','#5e6472')]),
 'city5':dict(b='male',head='male_elderly',skin='bronze',hair='balding/adult',hc='#8a8680',parts=[(BT+'male','#24242c'),('legs/pants/male','#4a4038'),(LS+'male','#7a6a5c')]),
 'city6':dict(b='female',head='female',skin='brown',hair='bangs_bun/adult',hc='#241c1e',parts=[(BT+'thin','#1c1c22'),(SK,'#4c4654'),(LS+'female','#a89c98')]),
 'asking':dict(b='male',head='male',skin=NOTE,hair='messy1/adult',hc='#c8c0b0',hood='#d8d0c0',mask=NOTE,parts=[(BT+'male','#6a6258'),('legs/pants/male','#b8b0a0'),(LS+'male','#e4dccc')]),
})
def npcs():
    M={}; ims=[]; y=x=top=0
    for k,v in NP.items():
        im,m=npc(**v)
        if y+im.height>16000: top=max(top,y); y=0; x+=576
        M[k]={a:[t[0]+y,t[1],t[2],x] for a,t in m.items()}; ims.append((im,x,y)); y+=im.height
    I=Image.new('RGBA',(x+576,max(top,y))); [I.paste(i,(p,q)) for i,p,q in ims]; I.save(R+'game/art/npcs.webp',lossless=True); [M.__setitem__(k,M[v]) for k,v in dict(sorrel='city4',pack1='city3',pack2='city6',pack3='city5',pack4='city2',pack5='corin').items()]; json.dump(M,open(R+'game/art/npcs.json','w')); return I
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
F['shark']=dict(idle=row(A+'shark (Sevarihk).png',160,160,2,[0,1,2,3]),hit=row(A+'shark (Sevarihk).png',160,160,2,[1,3,1,3]),front=row(A+'shark (Sevarihk).png',160,160,2,[0]))
F['eel']=dict(idle=row(O+'snake.png',64,64,3,[0,1,2,3]),hit=row(O+'snake.png',64,64,3,[4,5,6]),front=row(O+'snake.png',64,64,2,[0,1]))
for k,n in (('deer','deer, light doe.png'),): F[k]=dict(idle=row(A+n,64,96,2,[0]),walk=row(A+n,64,96,2,range(4)))
F['hen']=dict(idle=row(V+'lpc-style-farm-animals/chicken_eat.png',32,32,3,[0,1,2,3,2,1]),walk=row(V+'lpc-style-farm-animals/chicken_walk.png',32,32,3,range(4)))
for n,f in (('bluejay','bird_1_bluejay'),('redbird','bird_1_red'),('whitebird','bird_1_white')): F[n]=dict(idle=row(V+f'lpc-birds/{f}.png',32,32,7,[0,0,0,1,2,1]),walk=row(V+f'lpc-birds/{f}.png',32,32,3,range(3)))
MW=A+'mushroom walker (Sevarihk).png'; MA=A+'mushroom walker, fly amanita (Sevarihk).png'; DG=A+'dog, shiba (Sevarihk).png'; CW=V+'lpc-style-farm-animals/cow_eat.png'
for n,f in (('mouse',A+'mouse, gray.png'),('mousewhite',A+'mouse, white.png')): F[n]=dict(idle=row(f,32,32,0,[0,0,1,2]),walk=row(f,32,32,1,[0,1,2]),front=row(f,32,32,3,range(4)))
for n,f in (('inkcap',MW),('amanita',MA)): F[n]=dict(idle=row(f,32,32,0,range(4)),front=row(f,32,32,0,range(4)))
F['dog']=dict(idle=row(DG,48,48,2,[0,0,0,1]),walk=row(DG,48,48,2,range(4)),front=row(DG,48,48,0,[0,0,0,1]))
F['cow']=dict(idle=row(CW,128,128,3,[0,1,2,3,2,1]),front=row(CW,128,128,3,[0,0,0,1,2,3,3,2,1]))
GR=A+'bear, grizzly.png'; F['grizzly']=dict(idle=[(GR,0,128,64,64)],walk=row(GR,64,64,2,range(5)),hit=row(GR,64,64,6,[0,1,2,2]))
F['bat']=dict(idle=row(O+'bat.png',64,64,3,[1,2,3,2]),hit=row(O+'bat.png',64,64,3,[4,5,6]),front=row(O+'bat.png',64,64,2,[1,2,3,2]))
F['pumpking']=dict(idle=row(O+'pumpking.png',64,64,3,[0,1,2,1]),hit=row(O+'pumpking.png',64,64,3,[3,4,5]),front=row(O+'pumpking.png',64,64,2,[0,1,2,1]))
_TR=R+'vendor/eliza/Terrain/trees_autumn.png'; F['elm']=dict(idle=[(_TR,224,0,96,118)]); F['bareelm']=dict(idle=[(_TR,0,256,96,150)])
# the cow and the hens wear the colours they have in the paintings
PAINT=dict(cow={'3a3737':'8a4526','222121':'4a2417'},hen={'efe9e7':'c8743a','b7b3b2':'a5562a','827c7c':'7a3a20','3a3737':'552616','222121':'32150f'})
def foes():
    M={}; cells=[]; W=1024; x=y=hh=0; cache={}
    for k,an in F.items():
        M[k]={}
        for a,fr in an.items():
            L=[]
            for (f,sx,sy,w,h_) in fr:
                im=cache.setdefault(f,Image.open(f).convert('RGBA')); c=np.array(im.crop((sx,sy,sx+w,sy+h_))); mg=(c[...,0]>240)&(c[...,1]<20)&(c[...,2]>200); c[mg]=0
                if k=='queen': yl=(c[...,3]>0)&(c[...,1]>c[...,2].astype(int)+45)&(np.arange(c.shape[0])[:,None]>21); lum=c[...,:3].mean(-1)/255; c[yl,0]=(lum[yl]*110).astype(np.uint8); c[yl,1]=(lum[yl]*50).astype(np.uint8); c[yl,2]=(lum[yl]*125).astype(np.uint8)
                if k=='eel': c[...,:3]=c[...,[2,0,1]]; c[...,2]=np.clip(c[...,2]*1.05+30,0,255); c[...,1]=np.clip(c[...,1]*.6+c[...,2]*.35,0,255)
                for p,q in PAINT.get(k,{}).items(): hit=(c[...,3]>0)&(c[...,:3]==[int(p[i:i+2],16) for i in (0,2,4)]).all(-1); c[hit,:3]=[int(q[i:i+2],16) for i in (0,2,4)]
                if k=='grizzly': c=c[:,::-1]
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
