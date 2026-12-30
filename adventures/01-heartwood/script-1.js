export default String.raw`
# pear
> face juni up
juni.warm: There you are, gorgeous. Give us one.
> anim juni slash 9
> sound squish 0.4
> wait 500
> idle juni
> emote juni ...
juni.worry: Hm.
> see blackpear
: The pear is black all the way through. It tastes of salt, and old coats, and a house the day after a funeral.
juni.worry: I've had sour ones. I've had ones with somebody living in them.
juni.sad: Margaret, love. Why do you taste *sad*?
> shake 1
> spawn bram 44 24 left
> move bram 34 20 run
> face bram juni
> face juni bram
bram: Juni! Don't eat the pears!
juni.dry: ...You might have come five minutes ago.
: Bram has the next orchard along. He's got a bad hip, and he doesn't run for anybody. He's just run the whole length of the Row.
bram: It's all of us. Every tree. It came up in the night. I've come straight from Hollister's, and that's the far end.
juni.worry: What came up? Bram, breathe.
> shake 0.8
> sound blunt 0.5
: Under their feet, in the pear cellar, something heavy goes over. Then something squeals.
bram: That did.
juni.shock: My winter pears are down there!
> set pear
> goal orchard 28 35 See what's in the pear cellar

# bram_rats
bram: Go on. I can't do ladders, with this hip. But be quick, and come straight back up. There's worse, and you'll want to hear it.

# o_cellar
[showpear !dawn] juni.look: That's where the winter pears are. They'll keep. They're good at it.
[showpear !dawn] > end
[!pear] juni.dry: The cellar can wait. Pear first. There's an order to things.
[!pear] > end
[!cellar] > goal cellar 9 9 See what's eating the winter pears
> goto cellar 9 13 up
[!cellar] juni.dry: Hello? If you're a rat, I've had a disappointing breakfast and I'm holding a stick.

# rats
> look 9 8
> move juni 9 11
: Two rats, big as terriers. Black juice runs off their teeth.
juni.soft: You've been eating the bad ones. Oh, you poor daft things.
> emote juni !
juni.dry: And now you'd like to eat me. Right.
> fight pears
> set cellar
juni.soft: There. Sleep it off.
> look 10 7
> see blackroot
: Behind the crates a root as thick as her leg has pushed through the wall. It is black, and it is wet, and it was not there yesterday.
juni.worry: So it isn't in the pears. It's coming up *into* the pears. From underneath.
> look off
> goal orchard 27 21 Tell Bram it's coming up from underneath

# c_root
juni.grave: Not one of mine. Mine know better than to come through a wall.

# bram1
> face bram juni
juni.worry: It's not my trees, Bram. There's a root come through the wall, black as a boot. It's coming up from under them.
bram: Same at my place. Same at Hollister's. All the way down the Row, since about two this morning.
juni.worry: That's forty orchards. Nothing gets through forty orchards in a night.
bram: One thing touches all forty. Did your gran ever tell you about Grandmother?
juni.look: The big tree, up in the old wood. Gran used to say goodnight to it out of the window. I thought she was being sweet.
bram: She was being polite. That's the oldest tree in the Vale. Every root in the country is holding hands with hers. She gets sick, we get sick. And if she dies...
> wait 500
bram: Well. I hope you like carpentry.
juni.grave: Then somebody has to go up there. Now. Today.
bram: And quick. The Pack'll have had the same night we've had. You know what the Pack do about a sick tree.
juni.cross: They burn it.
bram: They'll send somebody.
juni.cross: They'll send *her*.
bram: That's what the Row said. We met at Hollister's, soon as it was light enough to see. Everybody in their nightshirts. There was a vote.
juni.sad: Nobody knocked for me.
> emote bram sweat
bram: No. They sent me to do it after.
bram: You're the best grafter in the Vale, Juni. You could stick a branch on a boot. That's most of the reason.
juni.dry: What's the rest of it?
bram: Hollister's got the twins. Marrow's got his wife. I've got this hip.
juni.look: And I've got nobody holding supper for me.
bram: I never said that.
juni.dry: You're saying it with your ears. They've gone pink.
? It's all right. It's even true. => true
? You could have asked me yourselves. => asked
= true
+ > set c_true
juni.warm: It's all right. It's true. I'm very available.
bram: That's not the joke you think it is.
> go on
= asked
+ > set c_asked
juni.sad: I'd have said yes, you know. If somebody had just come and asked me.
bram: I know. So did they. That's why they were all looking at their slippers.
> go on
= on
juni.grave: I'll get my bag. Water my beans.
bram: I'll water your beans. Go on, quick, while she's still standing. And Juni? Come back. The gate's no good without you on the other side of it.
> set voted
> goal farmhouse 9 7 Pack a bag in the farmhouse

# bram2
[!met] bram: Grandmother's clearing is east, through the Fernway. Look for the tree that makes you feel short.
[!met] > end
[alone !home] bram: She's well! The whole Row's out dancing! What are you doing here on your own?
[alone !home] juni.grave: I'm very tired, Bram. Thank you for the beans.
[alone !home] > end
[!henquest !home !hour1] bram: You're back! And you've brought... oh. You've brought *Ami*. Is there going to be shouting?
[!henquest !home !hour1] ami.dry: We've done today's.
[!henquest home] bram: There you both are. I've been meaning to say something, and I've been hoping you wouldn't ask.
[!henquest] bram: I've been minding the place. Mostly minding it. I may have left the coop open.
[!henquest] juni.cross: Bram.
[!henquest] bram: There's three of them out there somewhere. They answer to nothing. They're hens.
+ [!henquest c_true] bram: And that thing you said. About being very available. You want to stop telling people that.
+ [!henquest c_true] juni.shy: *Hens*, Bram.
+ [!henquest c_asked] bram: And next time the Row wants you for something, they can come and ask you themselves. I've told them.
+ [!henquest c_asked] juni.soft: In their slippers?
+ [!henquest c_asked] bram: In their slippers.
[!henquest] > set henquest
[!henquest] > end
[hen1 hen2 hen3 !hensdone] juni.dry: Three hens, Bram. One of them bit Ami.
[hen1 hen2 hen3 !hensdone] ami.dry: We came to an understanding.
[hen1 hen2 hen3 !hensdone] bram: You found them! Here, take this, I've been saving it for somebody clever.
[hen1 hen2 hen3 !hensdone !fix_coop] bram: And I'll walk them home to your coop myself. Once it's got a door.
[hen1 hen2 hen3 !hensdone fix_coop] bram: And I'll walk them home to your coop myself. I saw it's got a door. I'll shut it, this time.
[hen1 hen2 hen3 !hensdone] > coins 60
[hen1 hen2 hen3 !hensdone] > heartseed
[hen1 hen2 hen3 !hensdone] > set hensdone
[hensdone] bram: Best hens in the Vale, those. Terrible conversation.
[!hensdone] bram: Three hens. One's on the Fernway, I'd bet. One always fancied the mill road. The last one's got a taste for village life.

# notyet
[alone] juni.sad: No. Not tonight. I just want to go in and shut the door.
[alone] > move juni 42 24
[alone] > end
[!showpear] juni: Pear first. Then the wide world.
[showpear !acre1] juni.look: I haven't said good morning to Gran's last trees. They're down the south path. I always go.
[acre1 !show] juni.warm: It's four miles to Sill. I'm not walking when Bram's got a cart.
[!pear !supped show] juni.cross: I'm not going anywhere tonight. I'm going to have some soup, and be furious.
[!pear !dawn] > move juni 42 24
[!pear !dawn] > end
[!pear] juni: Pear first. Then breakfast. Then the wide world.
[pear !cellar] juni.grave: There's something with teeth in my cellar. I'm not leaving it the house.
[cellar !voted] juni.look: I should talk to Bram before I go anywhere.
[voted] juni.grave: I'm not walking to the old wood with half a pear in my pocket. Bag first.
> move juni 42 24

# pack
> see onebowl
: One bowl. One spoon. One chair.
juni.look: Twine. Pencil. Other pencil. Grafting knife. Cheese.
> anim juni thrust 8
> sound chest 0.4
juni: Gran's glass, so I can see what I'm doing. Three pears that aren't haunted.
> give pear 3
> give tonic 1
juni.warm: Back by Friday. Don't have a party without me.
: The chair does not say anything.
> set packed
> goal clearing 20 22 Take the Fernway east, and get to Grandmother before Ami does

# f_table
juni.look: One bowl. It's not sad, it's efficient.

# f_hearth
juni: Banked and safe. Good fire. Best listener in the house.

# f_bed
[!home] juni.look: No. If I sit down I'll think about it.
[home !fix_bed] ami.dry: It's a narrow bed.
[home !fix_bed] juni.warm: It's a cosy bed.
[home !fix_bed] ami.dry: My leg was in the hearth, Juni.
[fix_bed] : It is a very wide bed. They still wake up in the middle of it.

# o_well
juni.warm: Gran won it in a card game, off a duke. Nobody knows how she got it home. She'd only ever say downhill.

# o_margaret
juni.worry: I'll find out what's wrong with you. Don't you dare fall over while I'm gone.

# o_beatrice
juni.warm: Beatrice. Good girl. Never any trouble, Beatrice.

# o_tom
juni.dry: Stand up, Tom.

# o_coop
[!met] > see henrow
[!met] : Three hens, in a row, in the straw. One of them opens an eye, sees that it's only Juni, and shuts it.
[met !henquest] juni.dry: Empty. Bram said he'd watch them. Bram.
[henquest] juni: It needs a new door before anybody moves back in. I can mend it from the kitchen table.

# fw_chest
> note
: Somebody left this for travellers, with a note. *Take one. Leave one when you can.*
> give honeycake 1
> give cider 1
> set fw_chest

# fw_saint
> see saint
: A little stone figure, worn soft. Travellers have rubbed its head for luck until it has no face.
[!ami_rub met] ami.dry: You have to rub it. It's rude not to.
[!ami_rub met] > set ami_rub
juni.warm: Morning. Keep an eye on the hens.

# ridge
> look 46 10
> see ridge
: From the ridge you can see the top of the old wood, and one tree standing up out of it like a hill.
juni.shock: Oh. Oh, you're so much bigger close to.
: Half of her branches are bare. And right down beside her there's a thin blue line of smoke.
> emote juni !
juni.cross: No. No, no, no. Don't you *dare*.
> look off
> move juni 48 11 run
> set ridge
[!tamtold] > then wolf0
> fade out 700
> goto clearing 8 24 right dark
> then meet

# h_fire
[!met] ami.dry: Tam's stew. It's mostly hope.
[met] juni.worry: What's in this?
[met] ami.dry: Don't ask. It can hear you.

# h_north
ami.grave: Wolf Hollow. That's where they den. You don't walk in on them without a reason.
> move ami 20 6

# h_leave
[tamtold !met] > fade out 700
[tamtold !met] > goto clearing 8 24 right dark
[tamtold !met] > then meet
[!wolves] ami.grave: Not yet. The wolves first.
[wolves] ami.look: I should tell Tam. He'll only follow me otherwise.
> move ami 4 26

# h_sheep
[n_start] > then n_road
> note
: The old sheep road, going up on to Lantern Fell. There's a hurdle across it, and a sign. *LAMBING. NOT NOW.*
[!met] > move ami 38 30
[met] > move juni 38 30

# wolves
> move ami 20 12
> look 20 9
ami.worry: Grey? It's only me.
> see blackwolf
: The old wolf lifts his head. His eyes are black, right across, like two holes in the snow.
ami.worry: You know me. You've had half my dinners.
> shake 0.6
> sound wolf 0.6
ami.sad: Grey. You *know* me.
+ : Something pushes in against the back of Ami's knee. It's Nettle, last spring's, who is mostly ears. Her eyes are still yellow.
+ ami.soft: Stay by me, then. Do what I do.
> fight hill
> set wolves
> anim ami sit 6
ami.soft: Easy. Easy, you old rug. I've got you.
: He is breathing. She counts ten breaths to be sure, and then ten more.
> see blackspring
: There is black water round his mouth. It comes out of the ground, just there, where a great root breaks the hill.
ami.cross: Who's hurting you?
> idle ami
> goal hills 15 34 Go back and tell Tam

# tam1
> face tam ami
tam: You're bleeding.
ami.sad: Grey bit me.
tam: Grey used to carry your shoes.
ami.grave: There's something in the water. It comes along the roots, under the hill.
tam: It's in the stream as well. The elders came down while you were up there. They're all shouting. It's everywhere the old tree's roots go.
> emote ami ?
ami.shock: The old tree? Since when?
tam: Since the sun went down. She's gone rotten, and it's running out of her into everything she touches. Somebody has to go tonight, now, and burn it out of her. Right down to the stump, if that's what it takes.
ami.grave: Green comes back after fire.
tam: Green comes back after fire. So.
ami.look: So they said me.
tam: You're the fastest. And the Row'll send somebody to stop you.
ami.dry: They'll send her. She'll have string.
tam: Now you're smiling.
ami.cross: I'm not. Now say the other bit.
> wait 400
tam: They said you're always half gone anyway.
? Good thing I packed. => packed
? Is that what you think? => think
= packed
+ > set c_packed
ami.dry: Good thing I packed, then.
tam: Don't be funny. I hate it when you're funny.
> go on
= think
+ > set c_think
ami.sad: Is that what you think?
tam: I think you've never let anybody finish a sentence that starts with *stay*.
> go on
= on
tam: We move at dawn, but I'll leave marks on the trees. You can follow us. I'll leave hundreds of marks.
ami.look: Never two nights, Tam. That's the rule.
tam: That's the rule for sleeping. It was never the rule for people.
: Ami is very busy with a strap on her bag that does not need doing up.
> set tamtold
> look 5 26
> move ami 6 26 run
: She runs all night. She's good at it. She doesn't look back, because she never does.
[packed] > goto clearing 8 24 right dark
[packed] > then meet
> then dawn

# tam2
tam: Go on, then. Before I say something nice.

# tam3
[!tamquest !m_tam !freed !letter] tam: You're alive! And you've brought... Ami. Why have you brought *her?*
[!tamquest !m_tam !freed !letter] ami.dry: She's stuck to me.
[!tamquest !m_tam !freed !letter] juni.cross: *You're* stuck to *me*.
[!tamquest !m_tam freed] tam: You're alive! We heard the old tree's well. We heard it was the pair of you. Grey laughed, and Grey's a wolf.
[!tamquest !m_tam] tam: You came back. You've never come back.
[!tamquest !m_tam] ami.shy: I was passing.
+ [!tamquest !m_tam c_packed] tam: And you're being funny again. I don't hate it so much, today.
+ [!tamquest !m_tam c_think] tam: I've been working on one of those sentences. The ones that start with *stay*. I'll wait till you've sat down.
+ [!tamquest !m_tam c_think] ami.look: ...I might let you finish it.
[!tamquest !m_tam] tam: You were passing. Up a hill. Listen, Grey's better, but there's another one in the hollow to the north, a big one, and she's gone bad. I can't get near her.
[!tamquest m_tam] tam: I'm glad it's you two. Grey's better, but there's another one in the hollow to the north, a big one, and she's gone bad. She won't come down to the fire. I can't get near her.
[!tamquest] > set tamquest
[!tamquest] > end
[tamquest !won_alpha] tam: She's up in Wolf Hollow, past the north rise. Be kind. Be quick, but be kind.
[won_alpha !tamdone] tam: I heard her singing. From here. You did it.
[won_alpha !tamdone] tam: Have this. I found it in a fox's nest and I've been pretending it was for my own use.
[won_alpha !tamdone] > heartseed
[won_alpha !tamdone] > coins 80
[won_alpha !tamdone] > set tamdone
[tamdone] tam: She laughs more, you know. Your one. Since you.
[tamdone] juni.warm: She laughs at me.
[tamdone] tam: Still counts.

# h_chest
> see tinbox
: A tin box, half buried. Inside is somebody's emergency supper.
> give honeycake 1
> give tonic 1
> coins 15
> set h_chest

# meet
> party ami juni
> place juni 5 24 right
> place ami 20 23 up
> title The Twining | Together
> fade in 700
> look 20 21
> see brushwood
: Somebody has stacked dry brush all the way round Grandmother's roots, very neatly. There's a small fire off to one side, waiting.
: And there's somebody standing with both hands flat on the bark. She's got her back to the road. She isn't moving.
> look off
> move juni 17 23 run
> look 20 21
juni.cross: Get *away* from her!
> face ami juni
> emote ami ...
ami.look: Of course it's you.
juni.cross: Of course it's me! Who did you think they'd send?
ami.dry: I was hoping for the one with the hip.
juni.look: You got here first.
ami.look: Yes.
juni.look: And you haven't lit it.
ami.cross: I was *about* to.
> wait 400
ami.grave: It's in my wolves, Juni. It's in the water. You burn it out, down to clean wood, and she grows again.
juni.cross: In four hundred years!
ami.dry: Trees are slow. I thought you liked that about them.
juni.grave: There's a strip up this side that's still green. It's about a hand wide. I can graft on to that, and bridge the rot, and see her through to summer.
ami.grave: By summer there won't be anything left.
juni.grave: Yes. That's just what you'd have said about the last lot. Twenty trees, Ami.
ami.look: Nineteen.
juni.cross: What?
ami.grave: Nothing.
> move juni 20 22
> face juni down
: Juni gets in between Ami and the tree. She's gone very quiet, and very polite.
juni.grave: I'd be so grateful if you'd step away from my grandmother.
ami.cross: She's not *your* grandmother.
juni.cross: She's everybody's grandmother! That's what's good about her!
> shake 1.2
> burst 20 16 dark
> see bigbranch
: High up, something enormous cracks. A branch the size of a barn comes down behind the tree.
ami.grave: There's no time. Move.
juni.grave: No.
> move ami 22 23
> face ami up
> face juni up
> anim ami spellcast 7
> glow ami #bcd0ff
ami.grave: Moon, see the hurt and cut it out.
> anim juni spellcast 7
> glow juni #ffd98a
juni.grave: Root, find the living and hold on.
: Two druids put their hands on one frightened tree, one of them to cut and one of them to mend.
: Grandmother has had a terrible time of it. She grabs hold of both of them.
> flash #ffffff
> shake 1.4
> burst juni gold
> burst ami moon
> twine
> glow juni off
> glow ami off
> idle juni ami
> wait 900
> face juni ami
> face ami juni
ami.shock: What did you do?
juni.cross: What did *you* do? I was grafting! I was minding my own— ow.
ami.cross: Ow.
> emote juni ?
> emote ami ?
juni.shock: You bit your lip.
ami.cross: No I didn't.
juni.shock: You did. I know you did. I felt it, and it isn't my lip.
? Pinch your own arm => pinch
? Scratch your own back => back
= pinch
+ > set c_pinch
> anim juni thrust 9
: Juni pinches herself, hard, above the elbow.
ami.cross: *Ow!* Do that again and I'll bite you.
juni.laugh: Then you'd have to feel it! Oh, that's horrible. That's *wonderful*. Eleven years I've wanted to do that.
> go bud
= back
+ > set c_scratch
> anim juni emote 6
: Juni reaches behind her and scratches between her own shoulder blades.
> emote ami ...
ami.shy: Left a bit.
juni.laugh: *Ha!*
ami.dry: That didn't happen.
> go bud
= bud
> idle juni ami
> shake 0.8
> look 20 25
> see blight
: Behind them the ground splits. What comes up was a flower, once.
juni.grave: You go left.
ami.cross: *You* go left!
> set met
> fight bud
> then after_bud

# after_bud
> face juni ami
> face ami juni
juni.shock: It hit you, and *I* fell over.
ami.dry: You fell over because it was funny, or because it hurt?
juni.look: Hurt. A quarter as much, maybe. And when I mended myself...
ami.soft: It was warm. Right down to my feet.
> emote ami ...
ami.shy: It was fine. It was medically fine.
+ juni.worry: There's a wolf sitting on my foot.
+ ami.dry: That's Nettle. She goes where I go. If you want more of them, you've only got to howl.
+ juni.dry: *I* haven't.
> look 20 20
> see fiveflowers
: Low on the bark, five white flowers have opened in a row. While they watch, a sixth tries, and can't.
juni.look: Five. The moon's five nights off full.
ami.worry: She's counting.
juni.worry: She's telling us how long she's got.
> look off
ami.dry: Then good luck with your twine.
> face ami right
> move ami 30 24
> look 26 24
: Ami walks away. She is good at it. She gets forty steps.
> flash #ff5a4a
> shake 1
> anim ami hurt 9
> anim juni hurt 9
> wait 900
juni.worry: Come back! Come back, come back, *ow*, come back!
> idle ami juni
> move ami 23 24
> move juni 21 24
> face ami juni
> face juni ami
ami.dry: Forty steps. I've known dogs on longer ropes.
ami.worry: Your gran had a song about this. She used to sing it in the barn. Two druids, one dying thing...
juni.look: They both pour themselves into it, and it ties them together. What one feels, both feel. The Twining.
ami.worry: How does it end? I never heard the end.
juni: Nobody did. She always stopped to check on the bread.
> wait 400
: For a moment they're both thinking of the same kitchen. They both notice. They both stop.
juni.grave: Well. Somebody old will know how you get it off. Nan and Dorrit, down in Sill. They know everything.
ami.worry: And her?
> face juni up
juni.soft: She's leaning on us. Can you feel it? Like somebody asleep on your shoulder. While we're tied, she can hold on. Until the full moon.
: Ami can feel it. She nods. For Ami, that is a speech.
ami.dry: Five nights. Tied to a gardener.
juni.cross: Tied to a *firework*. And I should warn you that I snore.
ami.dry: I know. I had the next blanket for four winters.
> set ways
> goal sill 27 14 Take the south road to Sill, and ask Nan and Dorrit
: You can now use Rootways. Touch an old tree, or open the menu, and step home whenever you like.

# g_touch
juni.soft: Hold on, love.

# stone1
> see wolfone
: A round stone with a wolf cut into it. It is warm on one side, as if somebody had just been leaning there.
> set stone1
[stone1 stone2 stone3] > then stones

# stone2
> see wolftwo
: A wolf, cut in stone, looking up. Ami puts her palm on it without thinking, the way you would touch a doorframe at home.
> set stone2
[stone1 stone2 stone3] > then stones

# stones
: Somewhere far off, three wolves sing the same note at once. Something small and warm drops into your hand.
> heartseed
> heartseed
> set stones

# hs1
> see heartseed
: Under the blue flower there is a seed that beats, very slowly, like a heart.
> heartseed
> set hs1

# hs2
> see heartseed
: A blue flower, on its own in the dark. Under it, a seed with a pulse.
> heartseed
> set hs2

# hen1
> see proudhen
: The hen looks at you. The hen has been expecting you, and is not impressed.
> give egg 1
> set hen1
`;
