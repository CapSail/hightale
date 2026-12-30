export default String.raw`
# start
> title The May Show | Juni, the day before
> card orchard
: Fairweather Orchard, the first warm morning of the year.
: Juni Fairweather talks to her trees. She says it helps them grow. Mostly it helps Juni.
> card off
juni.warm: Morning, Beatrice. Morning, Long Tom. You're leaning again, Tom. We've talked about the leaning.
juni.laugh: And up the end there, Margaret. Ninety years old and she still fruits before anybody else, just to be rude.
juni: One pear off Margaret, for the show. The best one she's got. Then breakfast. That's the rule.
> goal orchard 31 17 Pick the best pear on Old Margaret, by the fountain

# showpear
> face juni up
juni.warm: There you are, gorgeous. I need a big one. I need one that'll make a grown woman cry.
> anim juni slash 9
> sound squish 0.3
> wait 500
> idle juni
> see showpear
: It's as big as two fists, and gold, with a blush all down one side.
juni.laugh: Oh, that'll do. Let's see her say something clever about *that*.
> emote juni ...
juni.dry: I'm not talking about anybody, Margaret. I'm just saying.
> set showpear
> goal acre 22 17 Say good morning to Gran's last trees, down the south path

# acre1
> look 22 16
> see stumps
: There were twenty of them. Gran planted them the spring before she died. She couldn't lift the spade by then, so she pointed.
juni.soft: Morning, you lot.
: There are nineteen stumps now, black as boots, and a hole. She burned one so hard that there isn't even a stump. It's been four years.
> look off
> move juni 22 17
> face juni up
> anim juni thrust 7
juni.look: Number nine. We'll have another go, shall we? Good green wood. Nice bit of string.
: She tries it every spring. It takes for about a week.
> idle juni
+ juni.dry: Twenty-eight years old, and I'm talking to a stick. Good morning, Juniper.
juni.grave: She came down that hill in the night, and she burned the lot, and she'd gone by the time I got home. Not a note. Not a word. I've known her since I was twelve.
> wait 400
juni.dry: Anyway. That's who I'm not talking about.
> set acre1
> goal orchard 40 23 Bram's at the gate with the cart. Go to the show

# acre_gate
> note
: *NO PACK. THIS MEANS YOU.*
[!met] juni.grave: Good nails, those. Nobody's come through there since.
[met !letter] ami.dry: I've seen it, thanks.
[letter] juni.sad: I did the letters twice. To get them neat.

# acre_wall
[!truce] > see oldwall
[!truce] : A low stone wall, with two smooth places on the top, side by side.
[!met] juni.look: It only comes up to my knee. We thought it was a castle. We used to throw the cores at Bram.
[met !truce] : Neither of them says anything about it.
[truce !freed] juni.look: I remember it a lot taller.
[truce !freed] ami.dry: You were a lot shorter. We had a lot of cores.
[home] : They still fit. It's more of a squeeze.

# acre_barn
[!met] juni.look: The low barn. They used to winter in it, the whole Pack, wolves and all. It smelled dreadful. It was lovely.
[met !truce] : Ami looks at the barn for a moment, and then at her feet.
[truce] ami.look: Forty of us, in there. And eleven wolves. And your gran, coming down every night with a pot, saying she'd *made too much*.
[truce] juni.soft: She started cooking it at noon.

# bram_cart
bram: Is that the pear? Good grief. Is it having a *baby?*
juni.warm: Six ribbons, Bram. I can feel it.
bram: It's five all, isn't it? You and that Ami. From the Pack.
juni.dry: I haven't been counting.
bram: It's chalked up on your shed.
> wait 300
bram: The Pale Pack come down out of those hills with their wolves, see a sick tree, and fetch a match. You Row druids fetch a bandage.
+ juni.dry: And whose trees are still standing?
+ bram: *Civil*, Juni.
bram: You will be civil, won't you? It's the one day in the year we've all got to get on. Your gran started that show so nobody'd forget how.
juni: I'm always civil.
bram: I know. That's what frightens people.
> fade out 700
> set cart
> goto maygreen 20 27 up dark
> then show0

# show0
> title The May Show | The green at Sill
> spawn bram 22 27 left
> fade in 800
> look 20 14
: All of Sill's out on the grass.
> look 29 17
: Hesper's brought a barrel over from the inn.
> look 11 17
: Pella's got her stall, and she's shouting, because she always is.
> look 20 11
: Up at the long table there's old Nan, and there's Dorrit, who's married to her. They're the judges. They haven't agreed about anything yet this year.
> look 20 14
> look off
bram: I'll mind the cow. You go and put that thing down before it hatches.
> goal maygreen 20 12 Put the pear on the judges' table

# sh_bram
[!r2 !sh_b1] bram: Go on. I'm only watching the cow. The cow's watching me.
[!r2 !sh_b1] > set sh_b1
[!r2 !sh_b1] > end
[!r2] bram: You've still got the pear, Juni. The judges are up there. I'm down here. I can't make it any plainer.
[!r2] > end
[sh_guess !sh_b3] bram: Was that you, with the cabbage? There's a hen going round telling everybody.
[sh_guess !sh_b3] juni.dry: What's she saying?
[sh_guess !sh_b3] bram: Mostly *buk*.
[sh_guess !sh_b3] > set sh_b3
[sh_guess !sh_b3] > end
[!sh_b2] bram: One all! I can't look. I'll look through my fingers.
[!sh_b2] juni.cross: Hers was *ash*, Bram.
[!sh_b2] bram: It was very good ash.
[!sh_b2] > set sh_b2
[!sh_b2] > end
bram: Go and hit her with a stick, then. Civilly.

# sh_pella
[!r2 !sh_p1] pella: Juni! JUNI! Is that it? Is that the PEAR?
[!r2 !sh_p1] pella: Can I hold it? I won't drop it! I might drop it!
[!r2 !sh_p1] > set sh_p1
[!r2 !sh_p1] > end
[!r2] pella: Why have you still GOT it? Take it to Nan! I can't bear it!
[!r2] > end
[!sh_p2] pella: Best in Show! I shouted! Did you hear me shout?
[!sh_p2] juni.warm: They heard you at the coast.
[!sh_p2] pella: And then she set FIRE to hers! And it GREW! I've got two coins on you! And two on her! I can't lose! ...Can I?
[!sh_p2] > set sh_p2
[!sh_p2] > end
pella: It's one all! It's the bout next! I've sold out of buns and I don't even care!

# sh_hesper
[!r2 !sh_h1] hesper: Cider's on the house till somebody cries. After that I charge.
[!r2 !sh_h1] juni.look: Has she been in?
[!r2 !sh_h1] hesper: Who?
[!r2 !sh_h1] juni.dry: Nobody.
[!r2 !sh_h1] hesper: She had the small cider. She asked me if *you'd* been in.
[!r2 !sh_h1] > emote juni !
[!r2 !sh_h1] hesper: I told her what I'm telling you. Drink up.
[!r2 !sh_h1] > set sh_h1
[!r2 !sh_h1] > end
[!r2] hesper: Nobody's cried yet. It's early. There's a whole pear to go.
[!r2] > end
[!sh_h2] hesper: Well, you've won one, and she's won one, and you've both been over here to tell me you don't care.
[!sh_h2] juni.look: What did she have?
[!sh_h2] hesper: The small cider. She asked me what *you'd* had.
[!sh_h2] > emote juni !
[!sh_h2] hesper: I'll start charging after the bout. I've a feeling.
[!sh_h2] > set sh_h2
[!sh_h2] > end
hesper: No more till you've been in the ring. I don't serve people who are about to be hit.

# sh_fen
[!sh_f1] fen: Juni! Hold this one. No, the other one, that one's sticky.
[!sh_f1] > see twins
[!sh_f1] : Hollister's twins are four. They look at Juni the way weather looks at washing.
[!sh_f1] juni.warm: Haven't they got big?
[!sh_f1] fen: I look at them, and I think, four years. It was that same night, wasn't it? You were up to your elbows in hot water at mine, and then we saw the light on the sky.
[!sh_f1] juni.sad: I thought it was the sun coming up.
[!sh_f1] fen: I'd never have got through it without you there. I've never liked to say so. Not with what it cost you.
[!sh_f1] > set sh_f1
[!sh_f1] > end
[!r2] fen: They've asked me if they can eat the pear. I said it's for the judges. They've asked me if they can eat the judges.
[!r2] > end
[!sh_f2] fen: That was a lovely flower you got out of that stick. They want to know if the other lady will do the fire again.
[!sh_f2] juni.dry: I expect she will. She generally does.
[!sh_f2] fen: Oh, Juni. I didn't think. I'm sorry.
[!sh_f2] juni.soft: It's all right. It *was* good fire.
[!sh_f2] > set sh_f2
[!sh_f2] > end
fen: We'll come and clap, whoever sits down. I'll try and keep them quiet.

# sh_tam
[!sh_t1] : Tam's Pack, and he's the only one of them who ever waves.
[!sh_t1] tam: Juni Fairweather! You look well. I'm not supposed to say so.
[!sh_t1] juni.warm: Hello, Tam. How's the foot?
[!sh_t1] tam: Eight out of ten.
[!sh_t1] : It seems to be a joke. He waits, to see if she's got it. She hasn't.
[!sh_t1] > set sh_t1
[!r2 !sh_t3] juni.look: Is she here, then?
[!r2 !sh_t3] tam: She's right behind you.
[!r2 !sh_t3] > emote juni !
[!r2 !sh_t3] > face juni down
[!r2 !sh_t3] tam: She isn't. You should see your *face*.
[!r2 !sh_t3] > set sh_t3
[!r2 !sh_t3] > end
[!r2] tam: She's about. She's walked past that table four times, and she says she hasn't seen a pear.
[!r2] > end
[!sh_t2] juni.look: Where's she gone?
[!sh_t2] tam: Round the back of the hay, to practise not caring. She's very good at it. She only needs another hour or so.
[!sh_t2] juni.dry: Tell her I said good luck.
[!sh_t2] tam: She'll want to know what you meant by it.
[!sh_t2] > set sh_t2
[!sh_t2] > end
tam: I'm not allowed to cheer for you. I'll be doing it very quietly.

# sh_judges
[!showpear] > end
[!sh_j1] nan: Go and have a drink, dear. The ring's in the middle, when you're ready.
[!sh_j1] dorrit: She can stay here and bribe me. I'm not proud.
[!sh_j1] > set sh_j1
[!sh_j1] > end
[sh_guess !sh_j2] nan: Somebody's let the cabbage out, Dorrit.
[sh_guess !sh_j2] dorrit: Good. I was running out of things to feed it.
[sh_guess !sh_j2] > set sh_j2
[sh_guess !sh_j2] > end
nan: One each. I do like it when it comes down to the bout.
dorrit: You like it when they're cross.
nan: I like it when they shake hands, dear.

# sh_board
> note
: *THE GREEN RIBBON. Fairweather, five. Ami of the Pack, five.*
[r2 !show] : Somebody's chalked underneath: *Today. One all.* Somebody else has drawn a pear on fire.
> note
: Right up at the top, in very old paint: *Linnet of the Row and Wick of the Pack, together. They wouldn't say which of them did what.*

# sh_guess
> move juni 30 21
> face juni right
> see bigcabbage
: There's a cabbage on a stool, the size of a sheep. There's a card. *GUESS.*
? Eleven pounds => a
? Forty pounds => a
? There's something in it => c
= a
> spawn dorrit 34 22 left
> face juni dorrit
dorrit: No. And you a farmer.
> unspawn dorrit
> end
= c
> set sh_guess
> burst 32 21 leaf
: It opens one eye. There's a hen in there. She seems to have been there for some time.
> coins 12

# show_table
> move juni 20 13
> face juni up
> anim juni thrust 7
> set pearout
> wait 300
> idle juni
: Juni puts it down in front of the judges. It makes a small, expensive sound.
nan: Oh, my *word*.
dorrit: Now that's a pear.
> spawn ami 28 15 left
> move ami 23 13
> face ami juni
ami.dry: I've seen bigger.
> emote juni !
> face juni ami
: That's Ami. She's got flowers in her hair, and she's looking at the pear as if it owed her money.
juni.dry: Have you? Where?
ami.dry: On smaller trees.
juni: And what did you bring?
ami.look: Me.
juni: And what do we enter that in? Root vegetables?
> wait 300
nan: Best in Show, pears, Fairweather. That's one to the Row.
ami.dry: It'll be mealy.
juni.cross: It will not be *mealy!*
dorrit: Sticks!
> set r1
> then stick0

# stick0
> move juni 17 16 and
> move ami 23 16
> face juni down
> face ami down
> look 20 17
: Every druid gets a dead stick. They're all off the one dead tree, so it's fair. The judges want to see who can make it live.
nan: Row first.
> anim juni spellcast 6
> glow juni #ffd98a
: Juni takes a green twig out of her hair, cuts it on the slant, and binds it into the dead wood. Then she tells it that it's doing very well.
> burst juni leaf
> see stickbloom
: It takes a while. Somebody coughs. Then there's one leaf, and there's another, and right at the end, showing off, a flower.
> idle juni
> glow juni off
pella: OOH!
nan: And now the Pack.
: Ami doesn't say anything to hers at all. She sets fire to it.
> anim ami spellcast 8
> flash #dfe8ff
> burst ami moon
pella: She's BURNED it!
> idle ami
> see stickash
: It goes up white, all at once, and it's out. She holds out her hand. There's only ash. And in the ash there's something thin as a hair, and very green, and it's coming up by itself.
> face ami juni
> face juni ami
ami.look: Hers is a dead stick with a live one tied on. This one's alive.
juni.cross: Mine's got a *flower* on it!
ami.dry: It's got your flower on it.
> wait 500
dorrit: Pack. That's one all.
juni.cross: You great... *firework*.
> emote ami !
nan: Ten minutes, and then the bout. Go and have a drink, the pair of you. *Separate* drinks.
> set r2
> move ami 28 13
> unspawn ami
> goal maygreen 20 20 Look round the show. When you're ready, step into the ring

# bout0
: The last round's the old one. Two druids, and two hazel rods. First one to sit down loses.
? Step into the ring => yes
? Not yet => no
= no
> end
= yes
> move juni 23 21
> spawn ami 14 21 right
> move ami 17 21
> face juni ami
> face ami juni
ami.dry: You could sit down now. Save your knees.
juni: That's very thoughtful of you. No, thank you.
ami.look: You're doing the voice.
juni: What voice?
ami.dry: The polite one. You only do it when you want to hit me with something.
juni.warm: Then it's a good job they've given me a stick.
> fight bout
> set bout
> then bout1

# bout1
> place juni 21 21 left
> place ami 19 21 right
[!bout_lost] > anim ami sit 6
[!bout_lost] : Ami sits down. Nobody's more surprised about it than Ami.
[!bout_lost] dorrit: Row! That's the ribbon!
[bout_lost] > anim juni sit 6
[bout_lost] : Juni sits down. She hadn't planned to. The sky's a very nice blue from here.
[bout_lost] dorrit: Pack! That's the ribbon!
> wait 400
> idle juni ami
: Afterwards you have to shake hands. It's only manners.
> anim juni thrust 5
> anim ami thrust 5
> wait 500
: It's a warm hand, and rougher than you'd think. Neither of them lets go at quite the right time.
> idle juni ami
ami.look: You hit harder than you used to.
juni.shy: I carry a lot of crates.
> spawn fen 20 25 up
> move fen 20 23
> wait 300
> see twins
: Hollister's come over to clap, with a twin under each arm.
: *Why did you burn her trees?* says one of the twins.
> emote fen sweat
: You could have heard a marrow drop.
fen: I'm so sorry. I am *so* sorry. Come here, you.
juni: No, no. It's a fair question. I've been wondering for four years.
ami.grave: You know why.
juni: I don't believe that I do.
ami.cross: I *told* you why.
juni.cross: You never said one word to me!
> wait 500
: Something goes across Ami's face. She looks like somebody who's put her foot on a stair that isn't there.
ami.worry: I...
> wait 400
ami.grave: Fine. If that's how you want it. How's your *gate?*
juni.worry: What about my gate?
ami.cross: Ask it how cold it got.
> spawn tam 16 20 right
> move tam 17 20
tam: Ami. Come on. Come away.
ami.dry: Lovely show. Mealy pear.
> move ami 12 20 and
> move tam 11 21
> unspawn ami tam
> look 20 12
juni.cross: It is NOT...
> see emptyplate
: She's turned round, to point at the pear. There isn't one.
> emote juni !
juni.shock: She's had my *pear!*
> look off
[!bout_lost] nan: Never mind, love. Here's your ribbon.
[bout_lost] nan: And she's gone off without her ribbon. You'd better have it, dear. You'll see her before I do.
[bout_lost] juni.cross: I'll make her *eat* it.
> set show
> fade out 900
> goto orchard 40 23 left dark
> then carthome

# carthome
> spawn bram 42 24 left
> face juni bram
> fade in 900
bram: Well. Nobody died.
juni.cross: *Mealy!* She hadn't even bitten it!
bram: You've been on about her since the bridge, you know.
juni.cross: I've been *complaining* about her.
bram: It's four miles.
> emote juni sweat
bram: You were thick as thieves once, you two. Sat on that wall, all winter. Your gran had to call you both in for supper.
juni.look: That was a long time ago.
bram: I never did hear what happened.
juni.look: Gran had a row with their elders. There was a lot of shouting in the barn. In the morning they'd gone, the whole Pack. They'd swept the floor.
bram: She'd have been, what, fifteen? Somebody'll have just told her to pack.
juni.sad: She could have thrown a stone at the window.
> wait 500
bram: Get some sleep. It's only me, if you want anything.
> goal farmhouse 9 7 Go in, and have some supper

# supper
> face juni up
: Soup, standing up. It saves getting the chair dirty.
juni.dry: *Mealy*.
> wait 400
> anim juni sit 6
: She has the hearth to herself, and the bed, and the whole evening. She spends it being furious. It's the most company she's had all week.
> set supped
> idle juni
> fade out 1000
> then wolf0

# wolf0
> fade out 700
> party ami
> goto hills 12 36 up dark
> title The Wolf | Ami, that same night
> card ami
: The Pale Pack are moon druids. They sleep wherever the moon finds them, and never two nights in one place.
: Ami has never owned a door.
> card off
> move ami 14 35
> fade in 700
> face tam ami
> face ami tam
tam: What's that in your bag?
ami.dry: What's what?
tam: It's round. It's *glowing*.
ami.dry: It's a pear.
> wait 300
tam: Is it her pear?
ami.dry: It fell off the table.
tam: Into your bag.
ami.dry: It's a very clumsy pear.
tam: Are you going to eat it?
> see showpear
: Ami looks at it. There's a blush all down one side. Then she puts it away again, quite carefully, with her spare shirt round it.
ami.dry: It'll be mealy.
> wait 400
tam: You've rolled up your blanket.
ami.dry: It's nearly tomorrow.
tam: It's *supper*.
ami.dry: Then I'm early.
tam: One day you're going to sit all the way down, and none of us will know what to do with you.
> wait 400
ami.worry: She said I never told her, Tam. In front of everybody.
tam: So she's fibbing.
ami.look: She's a terrible liar. She goes red right down to the elbows. She didn't go red.
> wait 500
tam: Go and say goodnight to Button. You'll feel better.
> goal hills 17 38 Say goodnight to Button. His stone's just below the camp

# tam0
[!button1] tam: Button's stone is just down there. He's not going anywhere.
[button1] tam: Take a coat. You won't take a coat. I don't know why I say these things.

# button1
> move ami 17 38
> face ami up
> note
: *BUTTON. FOURTEEN WINTERS. A GOOD NOSE AND NO MANNERS.*
> anim ami sit 6
ami.soft: Evening, you old villain.
+ ami.dry: Twenty-seven years old, and this is my night out.
> see showpear
: She gets the pear out, and holds it up, so that he can see.
ami.look: She grew that. Out of mud. She stands there with half a hedge in her hair, and she puts it on the table as if it was nothing.
> wait 500
ami.grave: Don't look at me like that. I haven't forgotten what she did.
ami.sad: Three winters. I still look for you, when it snows.
ami.sad: We knocked, didn't we? We knocked like anything.
> wait 900
> idle ami
> face ami up
> emote ami ?
ami.worry: ...Listen.
tam: I can't hear anything.
ami.worry: No. The wolves always sing by now.
tam: Maybe they've had a row.
ami.worry: Sixteen years, Tam. They've never once been late.
> set button1
> goal hills 20 10 Find the wolves on the north rise

# button3
: *BUTTON. FOURTEEN WINTERS. A GOOD NOSE AND NO MANNERS.*
[!truce] ami.look: He was a good dog. He'd have bitten me for saying dog.
[truce !home] juni.soft: It's come up. Look! It's hardly had time to lie down.
[home] > see shoot
[home] : The pear pips have come up, all four of them. Somebody has put a small fence round it, to keep the wolves off. The wolves have put a bone inside.

# dawn
> fade out 700
> party juni
> goto orchard 20 21 down dark
> title The Pear | Juni, the next morning
> set dawn
> fade in 800
: Juni's slept for about an hour. She's thought of nine really good things to say, and there's nobody here to say them to.
juni.cross: *Ask it how cold it got.* What does that even mean? It's a *gate*, Beatrice!
> wait 300
juni: No. I'm not doing this. One pear, and then breakfast. There's an order to things.
> goal orchard 31 17 Pick a pear from Old Margaret, by the fountain

# fw_pairs
> note
: *KEEPERS OF THE OLD TREE. Two by two, one of the Row and one of the Pack.*
: The names go all the way down, hundreds of years of them, in pairs. The last two are *Linnet and Wick*. Under that the stone's quite clean.
[!met] juni.look: There used to be two of them, every time. I thought that was just Gran being romantic.
[met !home] ami.dry: They look cramped.
[home] ami.look: There's room at the bottom.

# sh_leave
juni.warm: I can't go yet! I haven't won anything.
> move juni 5 25

# notyet_s
[alone] juni.sad: No. Not tonight.
[!alone] juni: Margaret first. Then the rest of the round. There's an order to things.
> move juni 22 36

# o_margaret0
juni.warm: You did very well, Margaret. Ninety. I hope I look like you.
`;
