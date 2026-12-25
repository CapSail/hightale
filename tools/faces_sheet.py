import sys,glob,os
from PIL import Image,ImageDraw
w=sys.argv[1]; fs=[f for f in sorted(glob.glob(f'shots/faces/{w}_*_*.png')) if '509343149' not in f]
W=Image.new('RGB',(5*390,((len(fs)+4)//5)*390)); d=ImageDraw.Draw(W)
for k,f in enumerate(fs): W.paste(Image.open(f).resize((390,390)),((k%5)*390,k//5*390)); d.text(((k%5)*390+5,k//5*390+5),os.path.basename(f)[:-4],fill='white')
W.save(f'shots/faces/sheet_{w}.png'); print(len(fs))
