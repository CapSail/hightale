# More feelings on the speaking cards. Each one is Cap's own headshot of Ami or Juni with ONLY the expression repainted, on this PC's own painter (see cover.py).
# python tools/faces.py <juni|ami> <mood,mood|all> [n]   -> shots/faces/<who>_<mood>_<seed>.png   Then look at every one, and tools/faces_cut.py puts the chosen ones in the game.
import sys,random,time
sys.path.insert(0,'D:/_work/Drakehold/Tools/gpu')
from pathlib import Path
from PIL import Image
import gen
G=Path('D:/_work/Drakehold/Novel/09 Gallery/Focused Oil Library - Local Only'); O=Path('D:/_work/Hightale/shots/faces'); O.mkdir(parents=True,exist_ok=True)
CROP=dict(ami=('Ami - Bio Headshot.png',(160,0,1100,940)),juni=('Juni Fairweather - Bio Headshot.png',(190,0,1090,900)))
KEEP=dict(
 ami="Keep everything else exactly the same: the same woman, the same soft sweet East Asian face and face shape, same nose, same light freckles, same long dark wavy hair, same pink blossoms, same black choker, same grey background, same lighting, same oil painting brushwork, same framing and head size.",
 juni="Keep everything else exactly the same: the same woman, the same tanned skin with every freckle on her nose and cheeks just as clear, the same round face and face shape, same hazel eyes, same nose, same full lips, same copper curly hair with the pencils, apple blossom and twine, same pear earring and leaf earring, same brown background, same lighting, same oil painting brushwork, same framing and head size.")
SUB=" Subtle, natural and believable, a small change, like a real person in a quiet moment. Young skin, relaxed forehead, no wrinkles, no tears running."
MOOD=dict(
 laugh="Change only her expression: she is laughing, a real happy open-mouthed laugh with her upper teeth showing, eyes crinkled nearly shut, cheeks lifted.",
 soft="Change only her expression: tender and gentle, warm soft eyes with the lids a little lowered, lips closed, only a faint loving smile. Plain matte skin, dry eyes, no glitter, no sparkles.",
 look="Change only her gaze and expression: she is thinking, her eyes look away to one side and slightly down, not at the viewer, lips closed, calm and serious, not smiling.",
 sad="Change only her expression: a little sad. Her eyes look down softly, her lips are closed, the smile is gone. Relaxed smooth brow, dry cheeks.",
 cross="Change only her expression: mildly annoyed. The smile is gone, her eyes are a little narrowed at the viewer, her lips are closed. Relaxed smooth forehead.",
 shock="Change only her expression: surprised. Her eyes are open wider and her lips are parted in a small round oh. Relaxed smooth forehead.",
 worry="Change only her expression: uneasy and concerned. The smile is gone, her eyes are a little wider and look at the viewer, her lips are just parted. Relaxed smooth forehead.",
 shy="Change only her expression: bashful, her eyes look down and away to one side, a small shy closed-mouth smile. Her cheeks are only slightly warmer in natural skin tone, no makeup, no pink paint.",
 grave="Change only her expression: serious and determined, steady level gaze at the viewer, brows slightly lowered, lips closed in a straight line, not smiling.",
 dry="Change only her expression: keeping a perfectly straight face while making a joke. Her eyes are open and look straight at the viewer, one eyebrow is lifted, her lips are closed and level with no smile. Relaxed, calm, a little amused, no frown.")
MOOD={k:v+SUB for k,v in MOOD.items()}
gen.STYLE=''; gen.NEG="different person, different hair, hands, fingers, extra people, blonde hair, text, watermark, signature, border, cartoon, anime, 3d render, plastic skin, blurry, lowres, cropped head, grotesque, exaggerated caricature, wrinkles, old, tears, deformed teeth, pink paint, heavy blush, frown lines, forehead lines"
if __name__=='__main__':
    who=sys.argv[1]; ms=list(MOOD) if sys.argv[2]=='all' else sys.argv[2].split(','); n=int(sys.argv[3]) if len(sys.argv)>3 else 2
    f,b=CROP[who]; base=O/f'{who}_base.png'; Image.open(G/f).convert('RGB').crop(b).resize((1024,1024),Image.LANCZOS).save(base); ref=gen.upload(base)
    for m in ms:
        for _ in range(n):
            s=random.randint(1,2**31); t=time.time(); p=gen.run(gen.graph([ref],MOOD[m]+' '+KEEP[who],s,1024,1024,8),O,f'{who}_{m}_{s}'); sys.stdout.reconfigure(encoding='utf8'); print(p.name,f'{time.time()-t:.0f}s',flush=True)
