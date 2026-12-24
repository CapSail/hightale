# The painted cover: Juni, The Night That Stayed, Ami. Runs on this PC's own painter (Qwen-Image-Edit through ComfyUI, port 8188). python tools/cover.py <a|b|c> [n]
import sys,random,time
sys.path.insert(0,'D:/_work/Drakehold/Tools/gpu')
from pathlib import Path
import gen
G=Path('D:/_work/Drakehold/Novel/09 Gallery/Focused Oil Library - Local Only')
WHO=("The woman on the LEFT is the woman from image 1: Juni, exactly the same face, warm freckled skin, big copper-red curly hair with a pencil and white apple blossom tucked in it, a small golden pear earring, a cream blouse under a green patched pinafore, full figured. "
     "The woman on the RIGHT is the woman from image 2: Ami, exactly the same soft sweet East Asian face, light freckles, long dark wavy hair with pink cherry blossoms in it, a thin black ribbon at her throat, bare shoulders, a sleeveless deep red dress. ")
NIGHT=("BETWEEN AND BEHIND them, in the exact middle and much bigger than they are, looms the villain, The Night That Stayed: a giant hooded figure made of midnight, a deep blue-black hood and cloak dissolving into dark smoke and stars, the face inside the hood is empty starry darkness with two narrow glowing pale blue-white eyes looking straight at us. ")
END=("Head and shoulders of both women, cropped at the chest, no hands visible, no arms raised. Square fantasy game cover, bold simple shapes that read clearly when small, strong contrast: warm amber candle-gold light on the two women, cold blue moonlight from the villain. "
     "Rich oil painting, soft painterly brushwork, natural realistic faces, fine detail, one single continuous painting. No text, no letters, no signature, no border, no frame, no other people.")
P=dict(a="A new square painting. "+WHO+"They stand back to back, turned outward, both looking at the viewer with calm brave faces. "+NIGHT+END,
       b="A new square painting. "+WHO+"They stand side by side facing the viewer, shoulders angled toward each other, Juni with a crooked fearless smile, Ami with a cool steady look. "+NIGHT+END,
       c="A new square painting. "+WHO+"They face each other in profile across the picture, Juni looking right, Ami looking left, eyes on each other, tender and determined, with a wide gap between them. "+NIGHT+"One thin glowing golden thread runs from one woman's heart to the other's, straight across the dark figure. "+END)
CLOSE=("Tight close-up portrait: the two women's faces are LARGE, each head nearly half the picture tall, heads and necks and the tops of their shoulders only, cropped just below the collarbones, one at the lower left and one at the lower right. Juni's cream sleeves are plain and fitted, not puffy. Ami's shoulders are bare, smooth and clear with no freckles on them, freckles only on her cheeks. ")
STAR=NIGHT.replace('the face inside the hood is empty starry darkness','the inside of the hood is a deep night sky full of tiny soft stars')
SOFT=END.replace('bold simple shapes','classic soft oil portrait, gentle blended skin, bold simple shapes')
P['d']="A new square painting. "+WHO+CLOSE+"They stand back to back a little apart, faces turned three-quarters toward the viewer, calm and brave, a small knowing smile. "+STAR+SOFT
P['e']="A new square painting. "+WHO+CLOSE+"They lean in toward each other and look at the viewer, Juni with a crooked fearless grin, Ami with a cool steady look. "+STAR+SOFT
gen.NEG="hands, fingers, extra arms, extra people, duplicate face, blonde hair, white hair, grey hair, puffy sleeves, balloon sleeves, freckled arms, laser, beam, text, watermark, signature, border, cartoon, anime, 3d render, plastic skin, blurry, lowres, cropped head, nudity"; gen.STYLE=''
if __name__=='__main__':
    k=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 2
    refs=[gen.upload(G/'Juni Fairweather - Bio Headshot.png'),gen.upload(G/'Ami - Bio Headshot.png')]
    for _ in range(n):
        s=random.randint(1,2**31); t=time.time(); p=gen.run(gen.graph(refs,P[k],s,1328,1328,8),Path('D:/_work/Hightale/shots/cover'),f'{k}_{s}'); print(p.name,f'{time.time()-t:.0f}s',flush=True)
