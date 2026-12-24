import json;from PIL import Image
R='D:/_work/Hightale/'
M=json.load(open(R+'game/art/npcs.json'));I=Image.open(R+'game/art/npcs.webp');F=json.load(open(R+'game/art/foes.json'));Q=Image.open(R+'game/art/foes.webp')
o=Image.new('RGB',(7*140,480),(46,84,100))
for i,k in enumerate(['mask1','mask2','mask3','usher','auctioneer','hanne','maris']):
  for j,(a,r) in enumerate((('idle',2),('idle',3),('spellcast',3))):
    y,_,_,X=M[k][a]; c=I.crop((X,y+r*64,X+64,y+r*64+64)).resize((128,128),0); o.paste(c,(i*140,j*110),c)
x=0
for k in ('eel','shark'):
  for b in F[k]['idle'][:3]: c=Q.crop((b[0],b[1],b[0]+b[2],b[1]+b[3])); o.paste(c,(x,325),c); x+=b[2]
o.save(R+'shots/newcast.png')
