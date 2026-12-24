import subprocess,sys,os,shutil
from PIL import Image
R='D:/_work/Hightale/';A=R+'game/art/';G='D:/_work/Drakehold/Novel/09 Gallery/Focused Oil Library - Local Only/'
u=Image.open(R+'vendor/oga/submission_daneeklu/submission_daneeklu/ui/scrollsandblocks.png').convert('RGBA')
for n,b in dict(btn=(0,0,32,32),btnd=(0,32,32,64),wood=(0,128,96,224),paper=(224,224,320,320),tag=(224,192,320,224)).items(): u.crop(b).save(A+f'ui_{n}.png')
def por(n,f,b): Image.open(G+f).convert('RGB').crop(b).resize((420,420),Image.LANCZOS).save(A+f'p_{n}.webp',quality=86)
por('ami','Ami - Bio Headshot.png',(160,0,1100,940)); por('ami_warm','Ami - Soft Oil.png',(180,10,860,690)); por('ami_look','Ami Looking Right - Soft Oil.png',(70,0,920,850))
por('juni','Juni Fairweather - Bio Headshot.png',(190,0,1090,900)); por('juni_warm','Juni Fairweather - Soft Oil.png',(200,20,870,690)); por('juni_look','Juni Tends the Orchard - Soft Oil.png',(390,0,770,380)); por('both','Juni and Ami Under Lanterns - Soft Oil.png',(150,90,950,890))
for n,f in dict(orchard='Juni Tends the Orchard',ami='Ami Looking Right',junicup='Juni Fairweather',amicup='Ami',lanterns='Juni and Ami Under Lanterns',bread='Ami Carrying Bread').items():
    i=Image.open(G+f+' - Soft Oil.png').convert('RGB'); i.thumbnail((900,1300),Image.LANCZOS); i.save(A+f'c_{n}.webp',quality=84)
B='D:/_work/Drakehold/Novel/10 Legacy/Before the new Ami face and Juni curves (Dec 11) - Local Only/' # red-haired Juni only; feet cropped off, the toes are soft
for n,f,b in(('dusk','Juni and Ami/Juni and Ami - Under the Lanterns.png',(0,0,896,1130)),('pear','Juni and Ami/Juni and Ami - Pear for Two.png',(0,130,896,1030)),('cider','Juni/Juni - Cider Toast.png',(0,0,880,1328))): Image.open(B+f).convert('RGB').crop(b).save(A+f'c_{n}.webp',quality=86)
i=Image.open(G+'Juni and Ami Under Lanterns - Soft Oil.png').convert('RGB').crop((130,60,1010,940))
for s in (192,512): i.resize((s,s),Image.LANCZOS).save(R+f'game/icon{s}.png')
os.makedirs(R+'game/fonts',exist_ok=True)
for s,d in (('Alegreya_wght','alegreya'),('Alegreya-Italic_wght','alegreya-i'),('Jersey15-Regular','jersey')): subprocess.check_call([sys.executable,'-m','fontTools.subset',R+f'vendor/fonts/{s}.ttf','--unicodes=U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018-201D,U+2022,U+2026,U+2192,U+2190','--flavor=woff',f'--output-file={R}game/fonts/{d}.woff'])
shutil.copytree('D:/_work/LittleHeroes/snd',R+'game/snd',dirs_exist_ok=True); print({f:os.path.getsize(A+f)//1024 for f in os.listdir(A)},[os.path.getsize(R+'game/fonts/'+f)//1024 for f in os.listdir(R+'game/fonts')])
o=Image.new('RGB',(420*4,840))
for k,n in enumerate(['ami','ami_warm','ami_look','both','juni','juni_warm','juni_look']): o.paste(Image.open(A+f'p_{n}.webp'),((k%4)*420,k//4*420))
o.resize((1120,560)).save(R+'shots/por.png')
