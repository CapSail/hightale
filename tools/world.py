"""Bakes tiles and props: game/art/{spring,summer,caves,props}.webp + props.json {name:[x,y,w,h]}. Anchor is bottom centre."""
import json,random
import numpy as np
from PIL import Image,ImageEnhance
R='D:/_work/Hightale/';E=R+'vendor/eliza/';O=R+'vendor/oga/';T=E+'Terrain/';F=E+'Objects/Furniture/';S=E+'Objects/Small Items/';ST=E+'Structure/'
SP=T+'trees_spring.png';CR=O+'lpc-cavern-and-ruin-tiles/LPC_cavern_ruins_x/LPC_cavern_ruins/cavern_ruins.png';FF=O+'submission_daneeklu/submission_daneeklu/tilesets/farming_fishing.png';CP=O+'crops-v2.1/crops-v2/crops.png';FL=T+'flowers.png';PL=T+'plants_summer.png'
_c={}
def im(f): return _c.setdefault(f,Image.open(f).convert('RGBA'))
def cut(f,x,y,w,h): return im(f).crop((int(x*32),int(y*32),int((x+w)*32),int((y+h)*32)))
P={}
def add(n,i,trim=True):
    if trim: b=i.getbbox(); assert b,n; i=i.crop(b)
    P[n]=i
for n,a in dict(oak=(7,0,3,3.7),oaktall=(10,0,3,4.7),blossom=(7,4,3,3.7),blossomtall=(13,3,3,4.7),dark=(7,8,3,3.8),darktall=(10,8,3,4.7),pine=(7,12,3,3.8),pinetall=(13,11,3,4.6),bare=(0,8,3,4.7),stump=(0,13.2,3,1.6),topoak=(13,0,3,3),toppink=(10,5.4,3,2.8),topdark=(13,8,3,2.95),trunk=(1,15.4,1,2.2),shade=(0,2.8,3,1)).items(): add(n,cut(SP,*a))
for n,a in dict(bush=(0,0,1,1),shrub=(2,0,1,1),fern=(3,2,1.75,1.9),fernbig=(5,2,2.8,1.9),reeds=(11,0,1,1.7),reedlow=(8,.4,1,1.2),cypress=(1,2,1,1.9),lily=(12,2,1,.9),lilypink=(14,0,1,.9)).items(): add(n,cut(PL,*a))
for i,n in enumerate(['white','pink','red','blue','violet','yellow','orange']): add('f_'+n,cut(FL,i,0,1,1)); add('w_'+n,cut(FL,i,3,1,1))
for i,n in enumerate(['shroomred','shroombrown','shroomwhite']): add(n,cut(T+'mushrooms.png',3+i,0,1,1))
RG=T+'Rocks, Grasslands.png'; r=im(RG); print('rocks',r.size)
add('rockbig',cut(RG,0,0,2,3)); add('rock',cut(RG,2,0,1.6,2)) 
for n,a in dict(chest=(2,0,1,.95),chestopen=(2,2.05,1,.95),).items(): add(n,cut(F+'Chest.png',*a))
for n,f,a in [('bed',F+'Beds/Beds, Double C.png',(8,12,2,2)),('bedred',F+'Beds/Beds, Double C.png',(0,8,2,2)),('hearth',F+'Fireplace.png',(0,3,3,3)),('table',F+'Table, Rough Wood.png',(0,.3,2.7,1.7)),('stool',F+'Table, Rough Wood.png',(4,.3,1,1.7)),('barrel',F+'Barrel.png',(0,0,.95,2)),('barrels',F+'Barrel.png',(3,0,2,2)),('trough',F+'Trough.png',(2,2,2,1)),('wolfstone',F+'Wolf Stone.png',(2,0,2,2)),('lamp',F+'Lighting, Outdoors.png',(0,0,1,3)),('rug',F+'Rugs/Swirling Vine Rug.png',(0,2,5,2)),('basket',S+'Baskets A.png',(2,0,1,1)),('hay',S+'Hay & Straw.png',(2,.4,2,2.6)),('fence',ST+'Fences/Plain Fence A.png',(0.3,0,2.5,1)),('fencev',ST+'Fences/Plain Fence A.png',(3,0,1,3)),('bridge',ST+'Bridges/Wood Bridge A - Rails.png',(4,3.2,3,2.4)),('dock',ST+'Bridges/Wood Bridge A - Rails.png',(0,3,3,2.6)),
 ('logs',FF,(0,0,2.6,2)),('sacks',FF,(3,2,2,2)),('grain',FF,(0,4,2.6,2)),('stall',FF,(5,3,3,5)),('crateveg',FF,(8,10,3,1.2)),('cratefruit',FF,(11,10,4,1.2)),('crystal',CR,(10,10,1,2)),('crystals',CR,(9,10,1,2)),('grave',CR,(20,13,2.7,2)),('statue',CR,(17,7,1,2)),('house1',ST+'Structures/Brick House A.png',(0,0,8,7)),('house2',ST+'Structures/Brick House B.png',(0,0,6,6)),('house3',ST+'Structures/Paneled House A.png',(0,0,5,5)),('mushhouse',O+'lpc-big-mushroom/big_mushroom_1.png',(0,0,2,2)),('well',ST+'Misc/Fountain A.png',(0,0,3,3))]: add(n,cut(f,*a))
# the woodpile and the grain come as three things lying apart; stacked close, two in front and one behind, they stand on the two tiles they block
def heap(n,w,up):
    s=P[n]; l=[]; A=np.array(s)[:,:,3]>150; seen=np.zeros_like(A)
    for y in range(A.shape[0]):
        for x in range(A.shape[1]):
            if A[y,x] and not seen[y,x]:
                st=[(y,x)]; seen[y,x]=1; c=[]
                while st:
                    a,b=st.pop(); c.append((a,b))
                    for i in(-1,0,1):
                        for j in(-1,0,1):
                            q=(a+i,b+j)
                            if 0<=q[0]<A.shape[0] and 0<=q[1]<A.shape[1] and A[q] and not seen[q]: seen[q]=1; st.append(q)
                if len(c)>60: ys,xs=zip(*c); l.append((min(xs),min(ys),max(xs)+1,max(ys)+1))
    assert len(l)==3,(n,l); one=s.crop(max(l,key=lambda b:b[3])); o=Image.new('RGBA',(w,one.height+up)); W=one.width; f=one.transpose(Image.FLIP_LEFT_RIGHT)
    for q,x,y in((f,(w-W)//2,0),(one,0,up),(one,w-W,up)): o.alpha_composite(q,(x,y))
    P[n]=o
heap('logs',58,10); heap('grain',60,13)
for i in range(4): add(f'fire{i}',cut(S+'Fire, Camp.png',i,1,1,1),False); add(f'pot{i}',cut(F+'Cauldron.png',0,1+i,1,1),False)
add('embers',cut(S+'Fire, Camp.png',0,0,1,1),False)
CB=F+'Cabinet.png'; SF=S+'Food/Seafood A.png'
for n,f,a in [('books',CB,(2,3.05,3,2.25)),('drawers',CB,(0,0,4,2.35)),('drawers3',CB,(1,0,3,2.35)),('desk',F+'Desk, Office.png',(4,2.4,2,1.4)),('bench',F+'Shelf.png',(0,.2,3,.85)),('papers',S+'Loose Paper.png',(0,2,1,1)),('papers2',S+'Loose Paper.png',(2,2,1,1)),('shell',SF,(9,0,1,1)),('shells',SF,(10,0,1,1)),('crab',SF,(11,0,1,1)),*[(f'fish{i}',SF,(c,0,1,1)) for i,c in enumerate((1,3,4,5))]]: add(n,cut(f,*a))
# for the Long Table: kitchen things, fish, suppers
BB=S+'Food/Bread B.png'; ME=S+'Food/Meals.png'
for n,f,a in [('clock',F+'Clock, Grandfather.png',(0,0,1,3)),('planter',F+'Planter.png',(0,1,1,2)),('ladder',F+'Ladder.png',(0,0,1,3)),('mirror',F+'Mirror, Standing.png',(0,0,2,2)),('picture',E+'Objects/Wall Items/Paintings, Landscape.png',(0,3,2.6,1)),('candle',S+'Lighting, Table.png',(4,0,1,1)),('bucket',S+'Buckets.png',(0,0,1,1)),('vase',S+'Flowers.png',(0,2,1,1)),
 ('i_minnow',SF,(0,0,1,1)),('i_trout',SF,(1,0,1,1)),('i_flounder',SF,(2,0,1,1)),('i_bream',SF,(3,0,1,1)),('i_mackerel',SF,(4,0,1,1)),('i_squid',SF,(6,0,1,1)),('i_lobster',SF,(7,0,1,1)),('i_old',SF,(1.4,3,1.5,1)),('i_bread',BB,(2,0,1,1)),('i_chips',BB,(4,4,1,1)),('i_cheese',S+'Food/Cheese A.png',(1,1,1,1)),
 ('i_fishpie',ME,(0,1,1,1)),('i_greens',ME,(3,1,1,1)),('i_red',ME,(2,0,1,1)),('i_cakes',ME,(6,1,1,1)),('i_salad',ME,(2,2,1,1)),('i_badpie',S+'Food/Dessert.png',(1,0,1,1)),('i_goodpie',S+'Food/Dessert.png',(0,0,1,1))]: add(n,cut(f,*a))
# the long table: wide enough for two rows of supper. The planks come from the ordinary one, laid side by side
def longtable(W,legs,B=3,R=18,G=22):
    t=P['table0'].convert('RGBA'); w,h=t.size; E=2+B*R; H=E+G; o=Image.new('RGBA',(W,H)); random.seed(5)
    body=t.crop((6,2,w-6,22)); mir=body.transpose(Image.FLIP_LEFT_RIGHT)
    for r in range(B):
        x=-random.randint(0,50); k=r
        while x<W: o.paste((body if k%2 else mir),(x,2+r*R)); x+=body.width; k+=1
    px=o.load(); dark=(58,29,26,255); lip=(142,84,62,255); deep=(40,18,20,255); front=(84,43,36,255)
    for x in range(W):
        for y in range(E,H): px[x,y]=(0,0,0,0)
        for r in range(1,B): px[x,2+r*R-1]=dark; px[x,2+r*R]=tuple(min(255,int(c*1.16)) for c in px[x,2+r*R][:3])+(255,)
        px[x,0]=(0,0,0,0) if x in (0,W-1) else deep; px[x,1]=lip; px[x,E-1]=lip; px[x,E]=deep
        for y in range(E+1,E+7): px[x,y]=front if y<E+5 else (64,32,28,255)
        px[x,E+7]=deep
    for y in range(1,E+8):
        for x in (0,W-1): px[x,y]=deep
        if y<E: px[1,y]=lip; px[W-2,y]=dark
    for q in range(B): # ends of boards, not cut quite level
        for y in range(2+q*R,2+R+q*R):
            if q==1: px[0,y]=(0,0,0,0); px[1,y]=deep; px[W-1,y]=(0,0,0,0); px[W-2,y]=deep
    for lx in legs:
        for x in range(lx,lx+8):
            for y in range(E+7,H): px[x,y]=deep if x in(lx,lx+7) or y==H-1 else (96,50,40,255) if x<lx+3 else (70,36,31,255)
    return o
def runner(o): # a cloth down the middle, with a red stitch
    W,_=o.size; q=o.load(); L,R_=14,W-15
    for x in range(L,R_+1):
        for y in range(16,43):
            e=min(y-16,42-y); v=(np.sin(x*.13)+np.sin(x*.041+1))*.5; c=np.array((206,184,146))*(1+.05*v-(.08 if e==0 else 0))
            if e==3 or (e==5 and (x//3)%2==0): c=np.array((178,62,58))
            elif e==4 and x%12 in(4,5): c=np.array((214,160,70))
            if min(x-L,R_-x)<4 and (y%3==0): continue
            q[x,y]=tuple(int(min(255,k)) for k in c)+(255,)
        a=q[x,43]; q[x,43]=(int(a[0]*.6),int(a[1]*.6),int(a[2]*.6),255)
    return o
P['table0']=P['table']; P['table']=longtable(88,(6,74),2,14,18); P['longtable']=longtable(288,(8,138,272)); P['greattable']=runner(longtable(576,(8,138,282,426,560)))
# a noticeboard: table planks on two fence posts, with loose papers pinned to it
_t=im(F+'Table, Rough Wood.png').crop((0,20,86,60)); _b=_t.getbbox(); _t=_t.crop((_b[0]+2,_b[1]+1,_b[0]+66,_b[1]+23)); _q=Image.new('RGBA',(64,72)); _po=P['ladder'].crop((0,0,5,82))
for _x in (6,53): _q.paste(_po.crop((0,0,5,72)),(_x,0),_po.crop((0,0,5,72)))
_q.paste(_t,(0,6)); _q.paste(_t,(0,27))
for _n,_x,_y in (('papers',4,10),('papers2',30,8),('papers',36,28),('papers2',6,30),('papers',20,20)): _q.alpha_composite(P[_n],(_x,_y))
P['board']=_q
# crops: column and top row, two tiles tall, five stages
for n,(c,r0) in dict(carrot=(0,0),radish=(8,0),leek=(16,0),pepper=(17,0),pumpkin=(27,0),corn=(30,0),strawberry=(20,10),tomato=(28,10),cabbage=(5,10),grapes=(24,10),potato=(0,0),onion=(13,0),garlic=(12,0),beet=(9,0),turnip=(10,0),peas=(30,10),aubergine=(16,10),melon=(23,0),raspberry=(22,10),blackberry=(21,10),artichoke=(13,10),pineapple=(30,20)).items():
    for s in range(4): P[f'c_{n}{s}']=cut(CP,c,r0+s*2,1,2)
# Grandmother: a hundred trees grown into one
def grandmother(top,bright,sat,bald=0):
    random.seed(7); W,H=420,430; g=Image.new('RGBA',(W,H)); tr=P['trunk'];st=P['stump']; cx=W//2
    sh=P['shade'].resize((330,80),0); g.alpha_composite(sh,(cx-165,H-84))
    ts=[]
    for k in range(13):
        a=(k-6)/6; ts.append((abs(a),a))
    for q,a in sorted(ts,reverse=True):
        x=int(cx+a*62); y1=int(H-16-q*q*26); n=5
        for j in range(n): g.alpha_composite(tr.crop((0,0,tr.width,tr.height-10)),(int(x-tr.width/2+(a*18*(j/n))),y1-52-j*52))
        g.alpha_composite(st,(x-st.width//2,y1-st.height+8))
    pts=[]
    for row,(y,rx,n) in enumerate([(20,95,4),(62,140,6),(104,160,7),(150,162,7),(192,130,5)]):
        for k in range(n): pts.append((cx+(k-(n-1)/2)*(2*rx/(n-1))+random.randint(-9,9),y+random.randint(-8,8)))
    for (x,y) in pts:
        if random.random()<bald:
            b=P['bare'].crop((0,0,P['bare'].width,72)); g.alpha_composite(b,(int(x-b.width/2),max(0,int(y-4)))); continue
        g.alpha_composite(top,(int(x-top.width/2),max(0,int(y-top.height/2+30))))
    a=g.getchannel('A'); c=ImageEnhance.Brightness(ImageEnhance.Color(g.convert('RGB')).enhance(sat)).enhance(bright).convert('RGBA'); c.putalpha(a); return c
P['granny_sick']=grandmother(P['topdark'],.62,.45,.45); P['granny']=grandmother(P['toppink'],1.02,1.05); P['granny_mid']=grandmother(P['toppink'],.72,.55,.25)
# food and small things, for the bag and the kitchen
for _f,_l in {'Food/Vegetables C':dict(i_pear=(3,6),i_leek=(7,11),i_cabbage=(15,0),i_radish=(8,10),i_pepper=(2,0),i_pumpkin=(7,1)),'Food/Fruit B':dict(i_strawberry=(3,11),i_tomato=(8,6)),'Food/Vegetables A':dict(i_corn=(6,8)),'Food/Eggs':dict(i_egg=(1,1),i_fried=(3,1)),'Food/Dessert':dict(i_cake=(4,0),i_pie=(0,0)),'Food/Meals':dict(i_soup=(2,0),i_slaw=(2,2),i_chowder=(2,1),i_tart=(6,1),i_stew=(0,1)),'Kitchen Clutter A':dict(i_cider=(0,4),i_tonic=(1,4),i_honey=(4,2))}.items():
    _fd=im('D:/_work/Hightale/vendor/eliza/Objects/Small Items/'+_f+'.png').convert('RGBA')
    for _n,(_a,_b) in _l.items(): _ic=_fd.crop((_a*32,_b*32,_a*32+32,_b*32+32)); P[_n]=_ic.crop(_ic.getbbox())
_s=im(T+'tilled_soil.png').crop((10,6,88,87)); _o=Image.new('RGBA',(46,42)); _w,_h=_s.size
for _x,_y,_q in ((0,0,(0,0,23,21)),(23,0,(_w-23,0,_w,21)),(0,21,(0,_h-21,23,_h)),(23,21,(_w-23,_h-21,_w,_h))): _o.paste(_s.crop(_q),(_x,_y))
P['soil']=_o; _a=_o.getchannel('A'); _d=ImageEnhance.Brightness(ImageEnhance.Color(_o.convert('RGB')).enhance(.8)).enhance(.62).convert('RGBA'); _d.putalpha(_a); P['soilwet']=_d
# doors, roots and small buildings, all put together from pack pieces (Dec 24, second polish)
CL=T+'cliff_spring.png'
def cellar():
    W=112; top=cut(CL,5,6,2,2); mid=cut(CL,10,9,1,3); arch=cut(CL,6,9,1,3)
    f=Image.new('RGBA',(W,64)); f.paste(top.crop((0,0,24,64)),(0,0)); [f.paste(top.crop((24,0,40,64)),(x,0)) for x in range(24,W-24,16)]; f.paste(top.crop((40,0,64,64)),(W-24,0))
    lid=Image.new('RGBA',(W,44)); lid.paste(f.crop((0,0,W,24)),(0,0)); lid.paste(f.crop((0,44,W,64)),(0,24))
    def low(i): o=Image.new('RGBA',(32,64)); o.paste(i.crop((0,4,32,36)),(0,0)); o.paste(i.crop((0,64,32,96)),(0,32)); return o
    wall=Image.new('RGBA',(W,64)); [wall.paste(low(mid),(x,0)) for x in range(0,W,32)]; wall.paste(low(arch),(40,0))
    o=Image.new('RGBA',(W,106)); o.alpha_composite(wall,(0,42)); o.alpha_composite(lid)
    a=np.array(o); 
    for q,n in enumerate((10,7,5,4,3,2,2,1,1)): a[q,:n]=0; a[q,W-n:]=0 # soft shoulders
    o=Image.fromarray(a); door=cut(ST+'Doors/32x48px Doors/12 Panel Door A.png',9,0,1,2); door=door.crop(door.getbbox()); o.alpha_composite(door,(71,106-door.height-3)); return o
P['cellar']=cellar()
def blackroot(w=78,f='art_blackroot',top=0): # painted by our own painter on flat pink, then shrunk to the same pixel size as everything else: black, wet, thick as a leg, out of a hole in the wall
    a=np.array(Image.open(f'D:/_work/Hightale/tools/{f}.png').convert('RGB')).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]; pink=(r-g>60)&(b-g>50); o=np.dstack([a,np.where(pink,0,255)]).astype('uint8'); i=Image.fromarray(o); i=i.crop(i.getbbox())
    pm=np.array(i).astype(float); pm[...,:3]*=pm[...,3:]/255; s=Image.fromarray(pm.astype('uint8')).resize((w,round(i.height*w/i.width)),Image.BOX); q=np.array(s).astype(float); al=q[...,3:]; q[...,:3]=np.where(al>0,q[...,:3]*255/np.maximum(al,1),0); q[...,3]=np.where(q[...,3]>120,255,0)
    from scipy.ndimage import label; lb,n=label(q[...,3]>0,np.ones((3,3))); big=np.argmax(np.bincount(lb[lb>0])); q[lb!=big,3]=0 # no crumbs hanging in the air
    q=np.clip(q,0,255).astype('uint8'); c=Image.fromarray(q[...,:3]).quantize(14,dither=0).convert('RGB'); q[...,:3]=np.array(c)
    if top: q[:top,:,3]=(q[:top,:,3]*(np.arange(top)/top)[:,None]).astype('uint8') # it comes down out of the dark overhead
    return Image.fromarray(q)
P['blackroot']=blackroot()
def tone(i,lo,hi,flip=False): # the same root in another wood: dark parts lo, wet lights hi; the hole behind it stays black
    a=np.array(i).astype(float); l=(a[...,:3]@np.array([.3,.59,.11]))/255; k=np.clip((l-.05)/.55,0,1)[...,None]; H=l<.035; n=np.array(lo)*(1-k)+np.array(hi)*k; n[H]=(10,8,14); a[...,:3]=n; o=Image.fromarray(a.astype('uint8')); return o.transpose(Image.FLIP_LEFT_RIGHT) if flip else o
P['roots']=tone(blackroot(76),(62,42,38),(196,150,112)); P['roots2']=tone(blackroot(64),(56,38,40),(180,132,104),True); P['archroot']=blackroot(100,'art_archroot'); P['hangroot']=tone(blackroot(58,'art_hangroot',34),(52,38,40),(170,130,106)); P['newroot']=tone(blackroot(70),(150,84,66),(255,226,196)); P['sign']=blackroot(54,'art_sign'); P['plate']=blackroot(46,'art_plate')
add('stairs',cut(ST+'Stairs/Wood Interior Stairs A.png',1,8,1,3)); add('hatch',cut(CR,14,9,1,1)); add('planks',cut(S+'Lumber.png',0,2,4,1))
_b=cut(F+'Crate.png',2,2,1,1); _b=_b.crop(_b.getbbox()); _o=Image.new('RGBA',(_b.width,_b.height+15)); _o.alpha_composite(_b,(0,15)); _o.alpha_composite(_b,(0,0)); P['hive']=_o
_r=cut(ST+'Roofing/Gable Shingle Roof A.png',17,14,2,1); _r=_r.crop(_r.getbbox()); _pl=im(F+'Table, Rough Wood.png').crop((0,20,86,60)); _bb=_pl.getbbox(); _pl=_pl.crop((_bb[0]+2,_bb[1]+1,_bb[0]+66,_bb[1]+23)); _s=cut(F+'Trough.png',2,6,2,.62); _s=_s.crop(_s.getbbox())
_o=Image.new('RGBA',(68,84)); _po=P['ladder'].crop((0,0,5,82)); [_o.alpha_composite(_po.crop((0,0,5,26)),(x,52)) for x in (4,59)]; _o.alpha_composite(_pl,(2,28)); _o.alpha_composite(_pl,(2,46)); _h=cut(CL,6,9,1,1).crop((3,8,29,32)); _o.alpha_composite(_h,(21,36)); _o.alpha_composite(_s.crop((0,0,_s.width,_s.height)),(34-_s.width//2,60)); [_o.paste(_r,(x,0),_r) for x in (0,4)]; P['coop']=_o.crop(_o.getbbox())
_m=cut(O+'lpc-caves/caves.png',5,.22,3,2.1); _k=np.array(_m); _k[(_k[...,3]>0)&(_k[...,3]<250)]=(33,29,38,255); P['cavemouth']=Image.fromarray(_k)
# one light for everything green: a little less neon, a little more afternoon
def grade(i,sat=.8,val=.97,warm=1.05,cool=.96):
    a=np.array(i.convert('RGBA')).astype(float); c=a[...,:3]; g=(c[...,1]>c[...,0]*1.04)&(c[...,1]>c[...,2]*1.06); l=(c@np.array([.3,.59,.11]))[...,None]; n=(l+(c-l)*sat)*val*np.array([warm,1,cool]); c[g]=n[g]; a[...,:3]=np.clip(c,0,255); return Image.fromarray(a.astype('uint8'))
def shift(i,r,g,b,v=1):
    a=np.array(i).astype(float); a[...,:3]=np.clip(a[...,:3]*np.array([r,g,b])*v,0,255); return Image.fromarray(a.astype('uint8'))
for n in 'oak oaktall dark darktall pine pinetall bush shrub fern fernbig reeds reedlow cypress lily lilypink topoak topdark cellar'.split(): P[n]=grade(P[n])
for n,a,b in [('oak',(.86,.9,.98,.95),(1.13,1.0,.84,1)),('dark',(.88,.92,1.05,.94),(1.16,1.04,.84,1.06)),('pine',(.9,.92,1.08,.92),(1.2,1.08,.88,1.05)),('blossom',(1.0,.93,1.0,.95),(1.03,1.06,1.05,1)),('bare',(.9,.92,1.05,.95),(1.08,1.02,.92,1)),('pinetall',(.9,.92,1.08,.92),(1.2,1.08,.88,1.05)),('bush',(1.14,1.02,.8,1),None)]:
    P[n+'2']=shift(P[n],*a)
    if b: P[n+'3']=shift(P[n],*b)
# lamplight in the windows after dark
def lit(i):
    a=np.array(i); c=a[...,:3].astype(int); m=(c.max(-1)<9)&(a[...,3]>0); H,W=m.shape; k=np.zeros_like(m)
    for y in range(3,H-3):
        for x in range(3,W-3):
            if m[y,x] and m[y-1:y+2,x-1:x+2].sum()>=5: k[y,x]=1
    ys,xs=np.where(m&(k|np.roll(k,1,0)|np.roll(k,-1,0)|np.roll(k,1,1)|np.roll(k,-1,1)))
    for y,x in zip(ys,xs): a[y,x,:3]=(255,214,128) if (x+y)%7 else (255,236,176)
    return Image.fromarray(a)
for n in('house1','house2','house3'): P[n+'_lit']=lit(P[n])
P['door']=P['house2'].crop((66,128,112,192)) # the red house's own doorway, for a door indoors
del P['table0']; _a,_b=cut(CR,9,10,1,1),cut(CR,9,11,1,1); _o=Image.new('RGBA',(44,46)); _o.alpha_composite(_a,(10,0)); _o.alpha_composite(_a.transpose(Image.FLIP_LEFT_RIGHT),(0,5)); _o.alpha_composite(_b,(6,14)); P['crystals']=_o.crop(_o.getbbox())
_v,_f=[i.crop(i.getbbox()) for i in (cut(S+'Flowers.png',3,2,1,1),cut(S+'Flowers.png',0,1,1,1))]; _o=Image.new('RGBA',(32,44)); _o.alpha_composite(_v,(16-_v.width//2,_f.height-4)); _o.alpha_composite(_f,(16-_f.width//2,0)); P['vase']=_o.crop(_o.getbbox())
# the homestead and the city of Slate (adventure five): fish, wild things, suppers, street furniture
_FO=S+'Food/'; _FB=_FO+'Fruit B.png'; _VC=_FO+'Vegetables C.png'; _MU=_FO+'Mushrooms.png'; _NU=_FO+'Nuts.png'; _TE=_FO+'Tea, Coffee, Medicinal Herbs.png'; _DE=_FO+'Dessert.png'; _BC=_FO+'Bread C.png'; _CH=_FO+'Cheese A.png'
for n,f,a in [('i_perch',SF,(5,0,1,1)),('i_crab',SF,(11,0,1,1)),('i_mussel',SF,(8,0,1,1)),('i_oyster',SF,(10,0,1,1)),('i_whelk',SF,(9,0,1,1)),('i_sword',SF,(4.2,3,1.5,1)),
 ('i_morel',_MU,(8,0,1,1)),('i_pennybun',_MU,(7,0,1,1)),('i_chanterelle',_MU,(1,0,1,1)),('i_bilberry',_FB,(5,5,1,1)),('i_cherry',_FB,(1,5,1,1)),('i_hazelnut',_NU,(5,0,1,1)),('i_walnut',_NU,(6,0,1,1)),('i_mint',_TE,(5,0,1,1)),('i_peas',_VC,(17,0,1,1)),('i_artichoke',_VC,(2,5,1,1)),('i_raspberry',_FB,(9,10,1,1)),('i_blackberry',_FB,(10,10,1,1)),('i_pineapple',_FB,(13,10,1,1)),
 ('i_butter',_FO+'Butter.png',(0,0,1,1)),('i_wheel',_CH,(4,1,1,1)),('i_choc',_DE,(2,1,1,1)),('i_slice',_DE,(3,1,1,1)),('i_iced',_DE,(4,0,1,1)),('i_waffle',ME,(4,1,1,1)),('i_gravy',ME,(3,0,1,1)),('i_rice',ME,(1,2,1,1)),('i_roast',ME,(4,2,1,1)),('i_pot',ME,(1,0,1,1)),('i_ring',_BC,(3,3,1,1)),('i_pretzel',_BC,(0,3,1,1)),('i_crescent',_BC,(2,1,1,1)),
 ('streetlamp',F+'Lighting, Outdoors.png',(0,0,1,3)),('topiary',F+'Planter.png',(1,0,1,2.7)),('workbench',F+'Workbench, Carpentry.png',(.1,0,2.6,2))]: add(n,cut(f,*a))
def hue(i,r,g,b,sat=0.,lift=0): # the same fish, in another coat
    a=np.array(i.convert('RGBA')).astype(float); c=a[...,:3]; l=(c@np.array([.3,.59,.11]))[...,None]; a[...,:3]=np.clip((l+(c-l)*sat)*np.array([r,g,b])+lift*(l>40),0,255); return Image.fromarray(a.astype('uint8'))
for n,o,k in [('goldie','i_minnow',(1.5,1.05,.4,.1,12)),('carp','i_trout',(1.35,1.0,.5,.15,6)),('ghostfish','i_trout',(1.25,1.35,1.5,.05,30)),('snapper','i_bream',(1.7,.62,.55,.15,0)),('moonfish','i_bream',(1.15,1.2,1.7,.1,24)),('inkling','i_squid',(.75,.55,1.35,.1,0)),('bluelob','i_lobster',(.55,.95,2.0,.05,10)),('char','i_mackerel',(1.4,.85,.7,.2,8)),('lampfish','i_perch',(1.25,1.5,.55,.2,26))]: P['i_'+n]=hue(P[o],*k)
P['i_jam']=hue(P['i_honey'],1.5,.45,.55,.1,6); P['i_pickle']=hue(P['i_honey'],.8,1.25,.5,.1,0)
def slate(): # the streets of adventure five: worn slabs on the left, herringbone brick on the right
    B=R+'vendor/eliza/Structure/Floor/'; c=im(B+'Tile C.png'); h=im(B+'Herringbone A.png'); o=Image.new('RGBA',(96,128)); o.paste(c.crop((64,64,128,192)),(0,0)); o.paste(h.crop((0,0,32,96)),(64,0)); o.paste(h.crop((0,0,32,32)),(64,96)); a=np.array(o).astype(float); a[:,:64,:3]*=1.02; a[:,64:,:3]*=.84; Image.fromarray(a.clip(0,255).astype('uint8')).save(R+'game/art/slate.webp',lossless=True)
# the May Show and the Low Acre (Dec 25): a shut gate, burned stumps with green twine on, a wall to sit on, and one small pear tree
add('gate',cut(O+'submission_daneeklu/submission_daneeklu/tilesets/fence_alt.png',0,5,3,1))
_b=np.array(P['stump']).astype(float); _l=(_b[...,:3]@np.array([.3,.59,.11]))[...,None]; _b[...,:3]=(_l*.36+_b[...,:3]*.06)*np.array([.95,.93,1.05]); _s=Image.fromarray(_b.clip(0,255).astype('uint8')); P['stumpburn']=_s.copy()
_t=Image.new('RGBA',(_s.width,_s.height+8)); _t.alpha_composite(_s,(0,8)); _k=_t.load(); _m=_s.width//2
for _y in range(0,13): _k[_m,_y]=(96,150,58,255); _k[_m+1,_y]=(62,108,40,255)
for _x,_y in((_m-1,1),(_m-2,0),(_m+2,3),(_m+3,2),(_m+4,2),(_m-1,2)): _k[_x,_y]=(150,200,90,255)
for _x in range(_m-3,_m+5): _k[_x,11]=(150,200,90,255); _k[_x,13]=(110,160,64,255)
P['stumptwine']=_t
_sl=O and F+'Stone Slab.png'; _L=cut(_sl,2.25,2.4,1.6,1.2); _L=_L.crop(_L.getbbox()); _M=cut(_sl,1,2.4,1,1.2); _M=_M.crop(_M.getbbox()); _w=Image.new('RGBA',(96,_L.height+7)) # one course and its top: knee high, as the words say
for _q,_x,_y in((_L,0,7),(_L,48,7),(_L,0,0),(_L,48,0)): _w.alpha_composite(_q,(min(_x,96-_q.width),_y))
P['lowwall']=_w.crop(_w.getbbox())
P['sapling']=P['blossom2'].resize((P['blossom2'].width*6//10,P['blossom2'].height*6//10),Image.NEAREST) if 'blossom2' in P else P['blossom'].resize((56,60),Image.NEAREST)
_p=P['i_pear'].crop((8,4,19,18)); _p=_p.crop(_p.getbbox()); P['bigpear']=hue(_p,1.55,1.12,.42,.25,10); P['bigpear']=P['bigpear'].resize((P['bigpear'].width*2,P['bigpear'].height*2),Image.NEAREST)
P['bigcabbage']=P['i_cabbage'].resize((P['i_cabbage'].width*5//2,P['i_cabbage'].height*5//2),Image.NEAREST)
# the market stall: its left third was a different, lower stall, so it is built again from the two good thirds; a red one with a black curtain; a street lamp that is out; one green shoot
_g=P['stall'].crop((32,0,96,160)); _o=Image.new('RGBA',(96,160)); _o.paste(_g.crop((0,0,32,160)),(0,0)); _o.paste(_g.crop((16,0,48,160)),(32,0)); _o.paste(_g.crop((32,0,64,160)),(64,0)); P['stall']=_o
_a=np.array(_o).astype(float); _cc=_a[...,:3]; _cl=(_cc[...,2]>_cc[...,0]*.86)&(_a[...,3]>0); _l=(_cc@np.array([.3,.59,.11]))[...,None]; _n=np.clip(_l*np.array([1.05,.26,.26])-np.array([0,6,4]),14,255); _cc[_cl]=_n[_cl]; _o=Image.fromarray(_a.clip(0,255).astype('uint8')); _q=Image.new('RGBA',(96,160)); _d=np.array(_q); _d[70:100,2:94]=(18,13,20,255); _d[70:100,5:94:9]=(36,27,38,255); _d[70:100,6:94:9]=(29,21,31,255); _q=Image.fromarray(_d); _q.alpha_composite(_o); P['stallred']=_q
_a=np.array(P['lamp']); _cc=_a[...,:3].astype(int); _y=(_cc[...,0]>_cc[...,2]+50)&(_a[...,3]>0); _l=_cc.mean(-1); _a[_y,:3]=np.stack([_l*.30+22,_l*.33+26,_l*.40+38],-1)[_y].astype('uint8'); P['lampout']=Image.fromarray(_a)
P['shoot']=P['stumptwine'].crop((0,0,_t.width,8)); P['shoot']=P['shoot'].crop(P['shoot'].getbbox())
def pack():
    it=sorted(P.items(),key=lambda k:-k[1].height); W=1280;x=y=h=0;M={};L=[]
    for n,i in it:
        if x+i.width>W: x=0;y+=h+1;h=0
        M[n]=[x,y,i.width,i.height]; L.append((i,x,y)); x+=i.width+1; h=max(h,i.height)
    A=Image.new('RGBA',(W,y+h)); [A.paste(i,(a,b)) for i,a,b in L]; A.save(R+'game/art/props.webp',lossless=True); json.dump(M,open(R+'game/art/props.json','w')); return A
A=pack(); slate(); print(A.size)
for n in('spring','summer'): grade(im(T+f'terrain_{n}.png'),.72 if n=='spring' else .78,.95).save(R+f'game/art/{n}.webp',lossless=True)
cv=Image.new('RGBA',(768,320)); cv.paste(im(CR).crop((0,0,768,192)),(0,0)); cv.paste(im(ST+'Floor/Wood Floor A.png').crop((0,0,160,96)),(0,192)); cv.paste(im(ST+'Walls/Grainy Plain Wall.png').crop((288,0,384,96)),(160,192)); cv.paste(im(ST+'Walls/Half-Wall Paneling A.png').crop((0,0,96,32)),(256,192)); cv.paste(im(T+'tilled_soil.png').crop((0,0,96,96)),(352,192)); cv.save(R+'game/art/caves.webp',lossless=True); print('soil',im(T+'tilled_soil.png').size)
o=Image.new('RGB',A.size,'#6f8f5f'); o.paste(A,(0,0),A); o.save(R+'shots/props.png')
