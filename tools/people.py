"""Portraits of everybody who speaks, soft and natural like Ami's and Juni's. Runs on this PC's own painter (Qwen through ComfyUI, port 8188; nothing is uploaded).
python tools/people.py <seeds each> <who> <who> ...   writes shots/people2/<who>_<seed>.png    ('all' for everybody)
python tools/people.py cut <who>_<seed> ...           puts the chosen ones in the game as game/art/n_<who>.webp   (who_seed:x,y,size chooses the square)
Cap, Dec 25: the first set (dramatic oil light, thick strokes) looked scary and fake. What works: soft window light, a plain dark taupe wall, 'an ordinary likeable real face, slightly uneven', and NO picture shown to the painter: shown Ami, it gave everybody her features."""
import sys,random,time
from pathlib import Path
from PIL import Image
OUT=Path('D:/_work/Hightale/shots/people2')
DAY='plain dark warm taupe-brown background'; SEA='plain soft dark sea-green background, a faint cool ripple of light'; NIGHT='plain soft dark blue-grey background'; CITY='plain soft slate-grey background'; RED='plain soft dark wine-brown background'
ALIVE='An ordinary likeable real face, slightly uneven. '
P=dict(
 tam=(NIGHT,"a lean man of thirty, light tan skin, clean shaven, messy black hair over his forehead, dark eyes, plain worn blue-grey wool tunic, a leather cord at his neck. A lopsided joking half smile, warm loyal eyes, a little worried"),
 hesper=(DAY,"an innkeeper of fifty, a sturdy handsome Black woman with warm brown skin and long straight dark hair under a thin red ribbon band, a plain cream linen blouse. Friendly, amused closed-mouth smile, kind eyes that miss nothing"),
 nan=(DAY,"a tiny woman of eighty, brown softly wrinkled skin, white hair with a straight fringe and a small bun on top, a pale blue knitted cardigan. Bright mischievous eyes and a pleased little smile, as if she has just won an argument"),
 dorrit=(DAY,"a broad woman of eighty, brown weathered skin, grey hair and a long thin grey plait over one shoulder, a dusty pink knitted shawl. Dry and tender, a fond sideways look, the corner of her mouth fighting a smile"),
 bram=(DAY,"an orchard neighbour of seventy, pale ruddy skin, bald on top with grey hair at the sides, a short grey beard, a moss-green wool jumper. Kind, sheepish, a small apologetic smile"),
 pella=(DAY,"a market stallkeeper woman of twenty-eight, fair skin, very short cropped tousled straw-blonde hair, a plain rust-orange wool tunic. Eager bright eyes, raised brows, an open friendly smile as if she is about to tell you something"),
 wick=(NIGHT,"a woman of sixty-five who has grieved for a long time, pale lined skin, long loose ash-grey hair with one small dry leaf in it, a dark plum high-necked dress. Tired gentle dark eyes, deeply sad and tender, not frightening"),
 queen=("plain soft dark violet background","an elegant woman of about fifty with smooth soft lilac-tinted skin, long straight silver hair parted in the middle, a thin silver circlet with two small round garnets, dark garnet-red eyes, a high black lace collar. Regal, calm, a slight wistful smile. Like a fine actress in delicate stage make-up"),
 ghost=("plain soft dark grey-green background","a hooded cloak of pale misty green-white cloth, empty, with only soft dark shadow inside the hood, and deep in the shadow two small round soft glowing warm lights side by side. Wisps of mist. Quiet and lonely, like a lantern in fog"),
 corin=(NIGHT,"a ferry woman of fifty-five, brown weathered skin, a big cloud of curly grey hair, a mustard-yellow fisherman's jumper. Plain-spoken and dry, steady eyes, almost a smile"),
 maris=(SEA,"a young woman of twenty-four with very pale faintly blue-tinted skin, very long smooth white-blonde hair, clear blue-green eyes, a simple white high-necked dress with one pearl. Curious and wonderstruck, lips just parted, soft wide eyes"),
 registrar=(SEA,"a thin bald clerk of seventy, fair clean-shaven skin in cool sea light, light blue tired eyes, small round spectacles, a buttoned black coat and white collar. Very polite, very weary, a trace of a kind smile"),
 merrow=(SEA,"a big soft-faced gentle man of twenty-five, faintly sea-green skin, a mass of dark teal curly hair, green-hazel eyes, a plain dark teal tunic. Painfully shy and sweet, a hopeful small smile"),
 osk=(SEA,"a lamplighter of sixty, fair skin in cool sea light, untidy silver-white hair, a short white beard, blue eyes, an old brown wool coat and a grey knitted scarf. Proud of a small job done well, crinkled eyes, a gruff warm smile"),
 pell=(SEA,"a shopkeeper widow of sixty-five, fair skin in cool sea light, blue-grey hair with a straight fringe and a small tight bun on top, a lilac blouse and purple shawl. Prim, with twinkling eyes and a smile that has escaped anyway"),
 annick=(SEA,"a gentle ghost of a woman of thirty, very pale, softly luminous and slightly see-through at the edges, long loose fair hair, an old-fashioned lace collar and thin veil, faint silvery green light. Well brought up, a polite sweet apologetic smile"),
 vow=("plain soft dark grey background","an old white bridal veil and hood of soft yellowed linen, empty, standing by itself with only soft dark shadow inside, one small round red wax seal at the throat. Still and sad, like clothes left on a chair"),
 mask1=(RED,"a friendly market stallholder, a man of forty with a short dark beard, wearing a small plain ivory half mask over the eyes and nose only, warm brown eyes, a playful smile, a soft plum velvet hood"),
 mask2=(RED,"a market stallholder in a softly worn gold theatre mask with a calm carved smile, drowsy human eyes seen through the eye holes, a dark blue velvet hood. Soothing, sleepy, kind"),
 mask3=(RED,"a market stallholder in a pale rose porcelain half mask with a small painted rose on one cheek, gentle human eyes seen through the eye holes, her own soft closed mouth below it, long straight dark red hair, a cream blouse. Wistful and wry"),
 usher=(RED,"a doorkeeper, a slim person of fifty wearing a small plain white half mask over the eyes and nose only, calm grey eyes, a neat black coat with a high collar and a soft black hood. Courteous, patient, a very small polite smile"),
 collector=(RED,"a tall rich collector in a finely cracked old ivory theatre mask with a small closed mouth, dark hungry human eyes seen through the eye holes, a deep purple velvet hood edged with a few old buttons and one small brass key. Grand and lonely"),
 auctioneer=(RED,"a showman of fifty-five, sallow golden skin, swept-up white hair, dark eyes, a crimson coat and a cream silk cravat. A practised charming smile, and tired eyes that do not quite join in"),
 hanne=(NIGHT,"a net maker of seventy, East Asian, golden weathered skin, silver-white hair and a long white plait over one shoulder, a sand-coloured linen shirt. Stern because she missed you, lips pressed, soft damp eyes full of love"),
 ottoline=(NIGHT,"an astronomer of seventy-eight, a Black woman with deep brown lined skin, a soft cloud of short curly white hair, a deep blue velvet coat. Proud and clever, chin up, eyes bright with feeling"),
 bess=(NIGHT,"a very old woman of ninety, pale thin finely wrinkled skin, soft white hair pinned back, a white cotton nightgown with a buttoned collar and a grey shawl. Frail and laughing, naughty loving eyes"),
 longnight=("plain soft night-blue background","a deep blue velvet hooded cloak, empty, and inside the hood only dark night sky with a few small faint stars and exactly two equal round soft glowing pale blue lights, level, side by side in the middle like a pair of eyes. Quiet and lonely, gentle"),
 chaff=(DAY,"an old grey mother rat, a real animal, head and shoulders, soft grey fur, one notched ear, black shining eyes, a small faded brown shawl. Tired, brave and gentle, like a portrait of somebody's grandmother"),
 inkcap=(DAY,"a small shy mushroom creature: a real pale mushroom stalk with a tiny simple gentle face, two small dark eyes and a little hopeful smile, a big soft drooping slate-blue inkcap mushroom cap, a tiny grey knitted scarf. Real mushroom texture, tender, like a fine storybook painting"),
 aunt1=(DAY,"a plump jolly woman of seventy with rosy cream skin and laughing eyes nearly shut, wearing a real big red toadstool cap with white spots as her hat, a small white lace collar. A warm hearty laugh. A natural human head and neck"),
 aunt2=(DAY,"a thin dry-witted woman of seventy-five with pale cream skin and small round spectacles, wearing a real wide brown honeycombed morel mushroom cap as her hat, a black ribbon at her collar. One eyebrow up, a weary fond sideways look. A natural human head and neck"),
 fen=(DAY,"a cheerful worn-out Black woman of forty, deep brown skin, round full face, a cloud of natural dark auburn curls pushed back with a blue cloth, a plain teal wool tunic. Very tired and very fond, a warm crooked smile"),
 ivy=(CITY,"a junior city clerk, a woman of twenty-eight, East Asian, light golden skin, black hair with a neat straight fringe and a small bun on top, a white blouse buttoned to the top and a narrow dark ribbon tie. Trying to look calm: anxious wide eyes, brows lifted, a brave little smile"),
 alder=("plain soft dark moss-green background","an old man of seventy who is really an elm tree: brown skin with a faint grain like smooth bark, short grey hair with a few small green elm leaves growing in it, a short beard with a little moss, calm grey-blue eyes, a rough brown coat. Slow, wry, patient, kind underneath"),
 cobb=(CITY,"a landlady of seventy, dark brown skin, grey hair pulled back under a thin red band, a plain steel-blue cotton blouse buttoned to the throat. Pretending to be strict: chin tucked in, one eyebrow up, very kind eyes"),
 provost=(CITY,"a city official of sixty-five, tan brown skin, bald on top with grey at the sides, a neat short grey beard, a dark red wool coat and a small chain of office. Overworked and gentle, bags under his eyes, a shy grateful smile"),
 sprig=("plain soft fresh green background","a young woman of twenty-five who is really a sapling tree, fair skin with a faint green tint and a few freckles, short tousled hair with small bright spring leaves and one white blossom growing in it, blue-green eyes, a high-necked coat of overlapping green leaves. Delighted by everything, an open happy smile"),
 asking=("plain soft slate-grey background","a hooded coat sewn from scraps of old cream paper, empty, with only soft dark shadow inside the hood, and in the shadow two small round soft glowing light blue lights side by side. Hopeful, gentle"),
 city1=(CITY,"a busy city man of forty-five, pale skin, thinning short dark hair, a grey jacket and a crooked tie. Harassed and apologetic, brows up, about to say sorry"),
 city2=(CITY,"a city woman of forty, brown skin, dark brown hair pulled back, a grey-blue coat and scarf. Hopeful, a slightly embarrassed coaxing smile"),
 city3=(CITY,"a city man of thirty, dark brown skin, short messy black curls, a pale grey work jumper. Easy-going, relaxed lopsided smile, sleepy friendly eyes"),
 city4=(CITY,"a little old city lady of eighty-five, pale rosy wrinkled skin, grey hair with a fringe and a small bun, a dark grey coat. Remembering something lovely, eyes far away, a soft secret smile"),
 city5=(CITY,"a city man of sixty, brown skin, bald on top with short greying hair at the sides, a brown wool jumper. Quiet, gentle lowered eyes, a small relieved smile"),
)
HEAD=("A quiet studio portrait, a softly painted realistic oil portrait, almost a photograph: very soft even daylight from a big window, gentle shadows, natural skin with real pores and small flaws, fine soft paint, muted natural colours. The portrait shows ")
END=(". {a}Background: {l}. Facing us, head and shoulders, close: the head fills more than half the height of the picture. No hands.")
END0=". {a}Background: {l}. Seen from the front, only the hood and the shoulders, close: the hood fills most of the height of the picture."
EMPTY=("A softly painted realistic oil still life of an empty garment on a stand, nobody is wearing it: no person, no face, no head, no skin. Very soft even daylight, gentle shadows, real cloth texture, muted natural colours. The painting shows ")
HOLLOW='ghost vow longnight asking chaff inkcap'.split()
NEG='harsh light, hard shadow, high contrast, orange light, thick brush strokes, posterized, shiny skin, plastic skin, wax, 3d render, cartoon, digital art, glamour, heavy makeup, horror, creepy, text, letters, signature, border, frame, hands, extra people'
def main(a):
    if a[0]=='cut':
        for n in a[1:]:
            n,_,b=n.partition(':'); x,y,z=map(int,b.split(',')) if b else (112,10,800); who=n.split('_')[0]
            Image.open(OUT/f'{n}.png').convert('RGB').crop((x,y,x+z,y+z)).resize((420,420),Image.LANCZOS).save(f'D:/_work/Hightale/game/art/n_{who}.webp',quality=86); print(who)
        return
    sys.path.insert(0,'D:/_work/Drakehold/Tools/gpu'); import gen; gen.NEG=NEG; gen.STYLE=''; OUT.mkdir(parents=True,exist_ok=True)
    for _ in range(int(a[0])):
        for w in (list(P) if a[1]=='all' else a[1:]):
            l,t=P[w]; s=random.randint(1,2**31); t0=time.time()
            p=gen.run(gen.graph([],(EMPTY if w in HOLLOW[:4] else HEAD)+t+(END0 if w in HOLLOW[:4] else END).format(l=l,a='' if w in HOLLOW else ALIVE),s,1024,1024,8),OUT,f'{w}_{s}'); print(p.name,f'{time.time()-t0:.0f}s',flush=True)
if __name__=='__main__': main(sys.argv[1:])
