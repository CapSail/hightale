# The app icon, cut from the painted cover (tools/cover.png, painted by tools/cover.py). python tools/icon.py
from PIL import Image,ImageDraw
R='D:/_work/Hightale/'; I=Image.open(R+'tools/cover.png').convert('RGB').crop((40,0,1300,1260)); print(I.size)
for z in (192,512): I.resize((z,z),Image.LANCZOS).save(R+f'game/icon{z}.png',optimize=True)
P=Image.new('RGB',(1000,600),'#ddd'); P.paste(I.resize((512,512),Image.LANCZOS),(20,20)); c=Image.new('L',(768,768),0); ImageDraw.Draw(c).ellipse((0,0,767,767),fill=255); q=Image.new('L',(768,768),0); ImageDraw.Draw(q).rounded_rectangle((0,0,767,767),180,fill=255)
for j,(z,m) in enumerate(((192,c),(192,q),(96,c),(48,c))): P.paste(I.resize((z,z),Image.LANCZOS),((560,770,560,680)[j],(20,20,240,240)[j]),m.resize((z,z),Image.LANCZOS))
P.save(R+'shots/icon_sheet.png')
Image.open(R+'tools/cover.png').convert('RGB').resize((1200,1200),Image.LANCZOS).save(R+'game/art/cover.webp',quality=88) # the title screen
