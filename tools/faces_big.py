# Look at the chosen faces up close, six to a sheet. python tools/faces_big.py out.png name name ...
import sys
from PIL import Image
n=sys.argv[2:]; W=Image.new('RGB',(3*640,((len(n)+2)//3)*640))
for k,f in enumerate(n): W.paste(Image.open(f'shots/faces/{f}.png').crop((190,250,830,890)),((k%3)*640,k//3*640))
W.save(sys.argv[1])
