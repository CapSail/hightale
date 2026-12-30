# Bakes the little move pictures (Painterly Spell Icons, J. W. Bjerk, CC-BY 3.0) into one sheet. python -I tools/icons.py
from PIL import Image,ImageEnhance
import glob,os
R='D:/_work/Hightale/';M=dict(staff='rock-orange-2',thornwall='vines-acid-3',peartree='leaf-acid-2',burstpod='fireball-acid-3',snare='vines-eerie-2',graft='heal-jade-2',timber='rock-acid-3',mulch='wind-grasp-acid-2',cider='fog-orange-2',bark='protect-orange-2',brier='needles-acid-2',windfall='leaf-orange-3',oldgrowth='vines-jade-3',
tide='light-sky-3',moonbath='heal-sky-2',packsong='wild-eerie-2',dagger='enchant-royal-2',moonlance='beam-sky-3',lull='wind-grasp-magenta-2',bite='slice-orange-2',pickpocket='wind-grasp-air-2',feint='air-burst-magenta-2',pounce='wild-orange-3',vanish='fog-sky-2',hush='light-blue-3',see='evil-eye-eerie-2',gust='wind-sky-3',talons='slice-sky-3',feather='heal-royal-2',rend='rip-water-2',maul='rip-magenta-3',roar='horror-red-3',hug='link-spirit-2',
hands='link-royal-3',thicket='vines-eerie-3',trade='runes-royal-2',harvest='light-royal-3',heart='explosion-magenta-3',guard='protect-sky-2',reach='link-royal-2',owl='haste-sky-2')
def find(n):
    b=n[:-2]
    for k in (n[-1],'3','2','1'):
        g=glob.glob(R+f'vendor/icons/*/{b}-{k}.png')
        if g: return g[0]
    raise SystemExit('no '+n)
C=8;K=list(M);S=Image.new('RGB',(C*72,-(-(len(K)+2)//C)*72))
for i,k in enumerate(K): S.paste(Image.open(find(M[k])).convert('RGB').crop((8,8,248,248)).resize((72,72),Image.LANCZOS),(i%C*72,i//C*72))
# two that no icon set has: the wolf and the bear themselves, from their sprites (run tools/pack.py first)
import json
from PIL import ImageDraw,ImageFilter
def beast(sheet,name,key,i,glow,zoom):
    b=json.load(open(R+f'game/art/{sheet}.json'))[name][key][i];q=Image.open(R+f'game/art/{sheet}.webp').convert('RGBA').crop((b[0],b[1],b[0]+b[2],b[1]+b[3]));q=q.crop(q.getbbox());q=q.resize((q.width*zoom,q.height*zoom),0)
    I=Image.new('RGB',(72,72),(12,9,24));L=Image.new('L',(72,72),0);ImageDraw.Draw(L).ellipse((8,6,64,62),fill=235);I.paste(Image.new('RGB',(72,72),glow),(0,0),L.filter(ImageFilter.GaussianBlur(11)));I.paste(q,(4,72-q.height+(14 if name=='bear' else 8)),q);return I
for k,I in (('howl',beast('pack','wolf0','cast',2,(150,170,240),2)),('bear',beast('foes','bear','idle',0,(225,140,70),2))):
    if k in K: continue
    i=len(K);K.append(k);S.paste(I,(i%C*72,i//C*72))
S.save(R+'game/art/icons.webp',quality=88);S.save(R+'shots/icons.png')
open(R+'game/content/icons.js','w',newline='\n').write("// made by tools/icons.py: where each move's picture sits on art/icons.webp\nexport const ICONS = '"+' '.join(K)+"'.split(' ');\nconst C = "+str(C)+", ROWS = Math.ceil(ICONS.length / C);\nexport const icon = (id) => { const i = Math.max(0, ICONS.indexOf(id)); return `<i class=\"ic\" style=\"background-position:${((i % C) * 100) / (C - 1)}% ${(Math.floor(i / C) * 100) / (ROWS - 1)}%;background-size:${C * 100}% ${ROWS * 100}%\"></i>`; };\n")
print(len(K),S.size,os.path.getsize(R+'game/art/icons.webp')//1024,'KB')
