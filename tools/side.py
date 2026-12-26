# side by side: python tools/side.py <folder> <out.jpg> name name ...
import sys
from PIL import Image
S,o,*n=sys.argv[1:]; I=[Image.open(f'{S}/{k}.jpg') for k in n]; O=Image.new('RGB',(sum(i.width for i in I)+8*(len(I)-1),max(i.height for i in I)),'#f0f'); x=0
for i in I: O.paste(i,(x,0)); x+=i.width+8
O.save(o,quality=90)
