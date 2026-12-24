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
for i in range(4): add(f'fire{i}',cut(S+'Fire, Camp.png',i,1,1,1),False); add(f'pot{i}',cut(F+'Cauldron.png',0,1+i,1,1),False)
add('embers',cut(S+'Fire, Camp.png',0,0,1,1),False)
CB=F+'Cabinet.png'; SF=S+'Food/Seafood A.png'
for n,f,a in [('books',CB,(2,3.05,3,2.25)),('drawers',CB,(0,0,4,2.35)),('drawers3',CB,(1,0,3,2.35)),('desk',F+'Desk, Office.png',(4,2.4,2,1.4)),('bench',F+'Shelf.png',(0,.2,3,.85)),('papers',S+'Loose Paper.png',(0,2,1,1)),('papers2',S+'Loose Paper.png',(2,2,1,1)),('shell',SF,(9,0,1,1)),('shells',SF,(10,0,1,1)),('crab',SF,(11,0,1,1)),*[(f'fish{i}',SF,(c,0,1,1)) for i,c in enumerate((1,3,4,5))]]: add(n,cut(f,*a))
# for the Long Table: kitchen things, fish, suppers
BB=S+'Food/Bread B.png'; ME=S+'Food/Meals.png'
for n,f,a in [('clock',F+'Clock, Grandfather.png',(0,0,1,3)),('planter',F+'Planter.png',(0,1,1,2)),('ladder',F+'Ladder.png',(0,0,1,3)),('mirror',F+'Mirror, Standing.png',(0,0,2,2)),('picture',E+'Objects/Wall Items/Paintings, Landscape.png',(0,3,2.6,1)),('candle',S+'Lighting, Table.png',(4,0,1,1)),('bucket',S+'Buckets.png',(0,0,1,1)),('vase',S+'Flowers.png',(0,2,1,1)),
 ('i_minnow',SF,(0,0,1,1)),('i_trout',SF,(1,0,1,1)),('i_flounder',SF,(2,0,1,1)),('i_bream',SF,(3,0,1,1)),('i_mackerel',SF,(4,0,1,1)),('i_squid',SF,(6,0,1,1)),('i_lobster',SF,(7,0,1,1)),('i_old',SF,(1.4,3,1.5,1)),('i_bread',BB,(2,0,1,1)),('i_chips',BB,(4,4,1,1)),('i_cheese',S+'Food/Cheese A.png',(1,1,1,1)),
 ('i_fishpie',ME,(0,1,1,1)),('i_greens',ME,(3,1,1,1)),('i_red',ME,(2,0,1,1)),('i_cakes',ME,(6,1,1,1)),('i_salad',ME,(2,2,1,1)),('i_badpie',S+'Food/Dessert.png',(1,0,1,1)),('i_goodpie',S+'Food/Dessert.png',(0,0,1,1))]: add(n,cut(f,*a))
# one table, nine tiles long: the ends of the ordinary one, and its middle repeated
_t=P['table']; _w,_h=_t.size; _L=Image.new('RGBA',(288,_h)); _e=20; _m=_t.crop((_e,0,_w-_e,_h)); _x=_e
while _x<288-_e: _L.paste(_m,(_x,0)); _x+=_m.width
for _q in (0,96,192,288-_e): _L.paste(_t.crop((0,0,_e,_h)) if _q<200 else _t.crop((_w-_e,0,_w,_h)),(_q,0))
P['longtable']=_L
# a noticeboard: table planks on two fence posts, with loose papers pinned to it
_t=im(F+'Table, Rough Wood.png').crop((0,20,86,60)); _b=_t.getbbox(); _t=_t.crop((_b[0]+2,_b[1]+1,_b[0]+66,_b[1]+23)); _q=Image.new('RGBA',(64,72)); _po=P['ladder'].crop((0,0,5,82))
for _x in (6,53): _q.paste(_po.crop((0,0,5,72)),(_x,0),_po.crop((0,0,5,72)))
_q.paste(_t,(0,6)); _q.paste(_t,(0,27))
for _n,_x,_y in (('papers',4,10),('papers2',30,8),('papers',36,28),('papers2',6,30),('papers',20,20)): _q.alpha_composite(P[_n],(_x,_y))
P['board']=_q
# crops: column and top row, two tiles tall, five stages
for n,(c,r0) in dict(carrot=(0,0),radish=(8,0),leek=(16,0),pepper=(17,0),pumpkin=(27,0),corn=(30,0),strawberry=(20,10),tomato=(28,10),cabbage=(5,10),grapes=(24,10)).items():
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
def roots(flip=False,h=93): # a bare tree, upside down, coming out of a crack
    b=P['bare'].transpose(Image.FLIP_TOP_BOTTOM); b=b.crop((0,b.height-h,b.width,b.height)); b=b.transpose(Image.FLIP_LEFT_RIGHT) if flip else b
    k=np.array(cut(CR,8,11,1,1)); k[...,3]=np.where(k[...,:3].max(axis=2)<34,255,0); k=Image.fromarray(k); o=Image.new('RGBA',(b.width,h+10)); o.alpha_composite(k,(b.width//2-17,0)); o.alpha_composite(b.crop((0,0,b.width,h)),(0,10)); return o
P['roots']=roots(); P['roots2']=roots(True,82)
add('stairs',cut(ST+'Stairs/Wood Interior Stairs A.png',1,8,1,3)); add('hatch',cut(CR,14,9,1,1)); add('planks',cut(S+'Lumber.png',0,2,4,1))
_b=cut(F+'Crate.png',2,2,1,1); _b=_b.crop(_b.getbbox()); _o=Image.new('RGBA',(_b.width,_b.height+15)); _o.alpha_composite(_b,(0,15)); _o.alpha_composite(_b,(0,0)); P['hive']=_o
_r=cut(ST+'Roofing/Gable Shingle Roof A.png',17,14,2,1); _r=_r.crop(_r.getbbox()); _pl=im(F+'Table, Rough Wood.png').crop((0,20,86,60)); _bb=_pl.getbbox(); _pl=_pl.crop((_bb[0]+2,_bb[1]+1,_bb[0]+66,_bb[1]+23)); _s=cut(F+'Trough.png',2,6,2,.62); _s=_s.crop(_s.getbbox())
_o=Image.new('RGBA',(68,84)); _po=P['ladder'].crop((0,0,5,82)); [_o.alpha_composite(_po.crop((0,0,5,26)),(x,52)) for x in (4,59)]; _o.alpha_composite(_pl,(2,28)); _o.alpha_composite(_pl,(2,46)); _h=cut(CL,6,9,1,1).crop((3,8,29,32)); _o.alpha_composite(_h,(21,36)); _o.alpha_composite(_s.crop((0,0,_s.width,_s.height)),(34-_s.width//2,60)); [_o.paste(_r,(x,0),_r) for x in (0,4)]; P['coop']=_o.crop(_o.getbbox())
_m=cut(O+'lpc-caves/caves.png',5,.22,3,2.1); _k=np.array(_m); _k[(_k[...,3]>0)&(_k[...,3]<250)]=(33,29,38,255); P['cavemouth']=Image.fromarray(_k)
def pack():
    it=sorted(P.items(),key=lambda k:-k[1].height); W=1280;x=y=h=0;M={};L=[]
    for n,i in it:
        if x+i.width>W: x=0;y+=h+1;h=0
        M[n]=[x,y,i.width,i.height]; L.append((i,x,y)); x+=i.width+1; h=max(h,i.height)
    A=Image.new('RGBA',(W,y+h)); [A.paste(i,(a,b)) for i,a,b in L]; A.save(R+'game/art/props.webp',lossless=True); json.dump(M,open(R+'game/art/props.json','w')); return A
A=pack(); print(A.size)
for n in('spring','summer'): im(T+f'terrain_{n}.png').save(R+f'game/art/{n}.webp',lossless=True)
cv=Image.new('RGBA',(768,320)); cv.paste(im(CR).crop((0,0,768,192)),(0,0)); cv.paste(im(ST+'Floor/Wood Floor A.png').crop((0,0,160,96)),(0,192)); cv.paste(im(ST+'Walls/Grainy Plain Wall.png').crop((288,0,384,96)),(160,192)); cv.paste(im(ST+'Walls/Half-Wall Paneling A.png').crop((0,0,96,32)),(256,192)); cv.paste(im(T+'tilled_soil.png').crop((0,0,96,96)),(352,192)); cv.save(R+'game/art/caves.webp',lossless=True); print('soil',im(T+'tilled_soil.png').size)
o=Image.new('RGB',A.size,'#6f8f5f'); o.paste(A,(0,0),A); o.save(R+'shots/props.png')
