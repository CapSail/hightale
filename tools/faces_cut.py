# Puts the chosen faces in the game. python tools/faces_cut.py juni_sad_123 ami_shy_456 ...   (names from shots/faces)
import sys
from PIL import Image
for n in sys.argv[1:]:
    who,mood,_=n.split('_'); Image.open(f'shots/faces/{n}.png').convert('RGB').resize((420,420),Image.LANCZOS).save(f'game/art/p_{who}_{mood}.webp',quality=86); print(who,mood)
