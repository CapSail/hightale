export default String.raw`
# board_shut
[!slept] > note
[!slept] : A noticeboard. *Lost, one hat. Found, one hat, not that one.* Pella's calling from the stall, and it's nearly dark.
[!slept] > end
[m_pella !m_done] : There are cards on it for everybody in Sill. There used to be some for the two of them. Somebody's taken them down, and left the pins.
[m_pella !m_done] > end
> note
: It's too dark to read. Somebody has pinned up one new card, very large. *IS IT JUST ME.*

# board0
> set board0
: It's the village noticeboard. People pin up what they need, and somebody comes along who has it.
juni: Oh, it's all food. Look. That's not a noticeboard, that's a menu.
ami.dry: They pay you?
juni.warm: They pay you, and then they tell you about their knees.
> board

# t_card
> set t_card board0
: The cards on Sill's noticeboard are pinned four deep. Juni is looking for somebody who wants cabbages. She lifts up a corner, and a whole slab of old paper comes off in her hand.
juni.shock: Oops.
ami: There's one at the bottom. It's gone brown.
: It's the first card anybody ever pinned there. The writing is big and round, and it slopes uphill, like somebody running.
> note
: *SUPPER. EVERYBODY. BRING A CHAIR.*
> wait 600
juni.look: There's a name.
ami.look: *Linnet.*
> wait 700
: Forty years ago she was married to Wick, and then she died, and Wick lay down under a tree and couldn't get up. They helped Wick up. They've never seen Linnet's writing before.
juni.soft: She's drawn a chicken on it.
ami.dry: Is that a chicken?
juni.warm: I'd like to know her. That's a horrible chicken.
: You can take people what they need from this board now. And somebody in Sill must remember that supper.

# t_nan
> set t_start
: Juni puts the card on the table, between the teacups.
> wait 500
nan: Well. There's a thing.
dorrit: That's her chicken.
: Dorrit picks it up by the edges.
nan: She held it every harvest, up at your orchard, dear. One long table. She'd go round and ask people herself. All of them. She asked the tax man.
dorrit: He cried.
juni.worry: What happened to it?
> wait 500
dorrit: She died in the September. The table was already out.
nan: Nobody liked to be the one to take it in. And then the next year nobody liked to be the one to ask.
> wait 600
: Down the thread comes a feeling Ami knows very well by now. It's Juni, having an idea, and it's like a dog hearing its lead.
ami.worry: Oh, no.
juni.warm: I didn't say anything!
ami.warm: You want to cook for the whole Vale.
dorrit: It isn't the cooking. Anybody can cook. It's the asking. She said there's nobody who won't come to supper. There's only people with something in the way.
nan: So you find out what it is, and you shift it.
juni.worry: How many chairs is everybody?
nan: Oh, you never know, dear. That's why you bring one.
: She and Dorrit look at each other, and then at the ceiling, and then at nothing in particular.
> goal orchard 25 31 Find Linnet's old table, at home in the orchard

# t_lay
> set t_laid
> place juni 24 28 down
> place ami 27 28 down
> goal none
> see ivytable
: It was under the ivy behind the cellar, in three pieces, and Juni had been stacking pots on it for nine years.
juni.shock: I thought it was a wall.
> see carved
: They wash it. It's oak. All the way along there are rings from cups, and in one place somebody's cut *L + W*, and somebody else has cut underneath, *STOP CUTTING THE TABLE*.
ami.warm: That'll be Wick.
> move juni 23 28
> move ami 27 28
: There are two stools. Juni takes one. Ami walks round the whole table before she picks hers up, and puts it down on the far side, where she can see the lane.
juni.look: Do you always sit where you can see the way out?
ami.soft: I sit where I can see who's coming.
: It's a good answer. It might even be true. Juni looks down eleven yards of empty table.
juni.grave: Right. Everybody.
? Where do we start? => who
? What if nobody comes? => none
= who
ami.dry: Pella. She'll say yes before you've finished asking.
juni: Hesper. And that person in the mushroom house.
ami.worry: Tam. The wolves. Will there be enough soup for sixty wolves?
juni.warm: There'll be some soup.
> go on
= none
ami.look: Then it's the two of us, and a very long table.
juni.look: I'd have to shout to ask for the salt.
ami.warm: You wouldn't. I'd know.
> go on
= on
: The people to ask are in **Odd jobs**, in the menu. As more of the world opens up, there'll be more of them. Every one who says yes will send a chair ahead.

# t_table
: Linnet's table. It's been scrubbed twice.
[!t_pella !t_hes !t_ink !t_tam] ami: Two chairs. It's a start.
[t_pella] : Pella's sent a kitchen stool, with a cushion, and a note on the cushion to say it's only a loan.
[t_hes] : Hesper's sent a barrel. *It's got a back if you lean it on something.*
[t_ink] : There's a mushroom growing by the table leg. It wasn't there last night. It's about the right height for somebody.
[t_tam] : Two logs. The wolves carried them. You can see where they had a disagreement.
[t_net] : Hanne's stool has been mended so often that it's nearly all string.
[t_osk] : A chair from Lantry. It's still dripping.
[t_mer] : One bucket. Empty, for now, but it's been polished.
[t_ott] : A tall stool, for looking through things. It has *Do not touch* on it, crossed out.
[t_pella t_hes t_ink t_tam t_net t_osk t_mer t_ott n_egg] > then t_eve
juni.soft: It's filling up.

# t_table2
[!t_after] > set t_after
[!t_after] : Nobody has taken it in. Nobody's going to.
[!t_after] ami.dry: You've got gravy on Linnet's initials.
[!t_after] juni.warm: She'd have wanted that.
[!t_after] > end
: Fifteen chairs, and no two the same. A wolf is asleep under the far end.

# mill_later
> note
: A cart track, going down to some water. There's a board by it that says *MILL*, and under that, in chalk, *Stopped. Sorry.*
# mill_shut
: The door's stuck. Something on the other side of it is laughing, in a very high voice.
# mill_chest
> note
: A tin box, with *Flour money, do not tell Dad* on the lid.
> coins 60
> give flour 2
> set mill_chest

# t_pel0
> set t_pel0
pella: Yes!
juni.shock: I haven't asked yet.
pella: Whatever it is! Yes! What is it?
juni: Supper. At ours. Everybody. We thought you might do the bread.
pella: *Bread!* For everybody! I'd love to! How many is...
: You can see her counting. You can see her get to the end of Sill, and start on the wolves.
pella: ...That's a lot of flour.
> wait 400
pella: It's my dad's mill, up the Mill Road. It's a lovely mill! It's just that it stopped. In the spring. And when I went in to look, something said *get out*.
ami.grave: Something said it?
pella: In a voice! I sold a man a turnip afterwards and I don't even remember it!
juni.grave: We'll come and look.
pella: I'll meet you there! I'll bring a broom! I'll stand behind you with it!

# t_pel1
[t_pel1] pella: I'm right behind you! From here!
[t_pel1] > end
> set t_pel1
pella: There! Isn't it lovely? Listen!
: They listen. There's the water, and the reeds. There ought to be a wheel going round.
juni.look: It's very quiet.
pella: That's what I *mean!*
: Ami puts her head on one side. Juni gets it through the thread a moment later, a sort of tickling, like a sleeve full of crumbs.
ami.look: It isn't quiet. There's about two hundred of them in there.
pella: Two hundred what?
ami.dry: Do you want me to say?
pella: ...No! I'll hold the door!

# t_mice0
> look 8 6
> see flourmice
: Flour on everything, like snow indoors. And sitting in the flour, in rows, washing their faces, mice.
juni.warm: Oh, they're tiny. Hello. We've just come to...
: Two hundred faces turn round.
ami.dry: They've got a system. They've got shifts.
> fight t_mice
> set t_miced
> look off
: The mice go up the walls. One small white one stops on a beam to be rude to them, and falls off it into Juni's pocket.
juni.shy: I seem to have a mouse.
ami.dry: She says you've been claimed.

# t_chaff0
> look 8 5
> place juni 7 8 up
> place ami 9 8 up
chaff: Get out.
> see nestrat
: She's as big as a sheepdog, and as old as the door. She has got herself into the works of the mill, right in under the wheel, and pulled half a ton of straw in after her.
ami.grave: She's jammed the gear. We'll have to smoke her out.
juni: Or we could ask her what she wants!
ami.cross: She wants the mill, Juni. That's why she's in it.
? Light a bit of straw. Just for the smoke => smoke
? Offer her something => ask
= smoke
+ > set c_smoke
: Ami lights one straw, a small one. She holds it up, so the smoke goes in under the wheel.
> emote chaff !
ami.shock: ...Oh. No. Put it out. *Put it out*, there's something in there with her, they're...
: She's stamping on it before she's finished the sentence. But Mother Chaff has already smelled it.
> go fight
= ask
+ > set c_barn
juni.worry: Mrs Chaff! We don't want any trouble! You could have a barn. We know a very nice barn!
: Juni takes one step forward, with her hands out, in the friendliest way. It's one step too many.
ami.grave: Juni. She's not looking at your hands. She's looking at your feet. What are you nearly standing on?
> emote juni !
> go fight
= fight
chaff: Not one step nearer!
> shake 0.7
> fight t_chaff
> look 8 5
: She's beaten, and she still won't move. She's lying across the gap with her arms out. Behind her in the straw something squeaks, and is told to shush.
> wait 700
juni.soft: Oh. How many?
chaff: ...Eleven.
> see babyrats
: Eleven, bald as thumbs, and the whole nest packed in round the axle, because that's the warmest place in the building.
ami.look: You stopped the wheel.
chaff: I put my back against it. Since April.
> wait 800
: Neither of them was right, then. Ami would have burned it, and Juni would have trodden on it. They look at each other over the top of a furious old rat.
juni.soft: It's warm by our stove.
ami.look: She won't leave. I wouldn't. But the flour store's dry, and it's behind the chimney. It's six feet away. They could be carried.
> wait 500
ami.soft: I know somebody with a very soft mouth. You could keep hold of her ear.
> see foxrat
: Ami whistles, and it's a fox who comes. A fox carries things in its mouth. It takes eleven trips. Mother Chaff walks next to her every time, holding on to one ear.
> flash #fff3d6
> sound rumble 0.5
> see millwheel
: And the wheel says something long and rusty, and thinks about it, and goes round.
pella: It's going! I can hear it going! What did you DO?
juni.warm: You've got a tenant. The rent's one sack a month, and she'll keep the weevils out.
pella: Does she bite?
ami.dry: Only if you're wrong.
> set t_pella
> give flour 5
> heartseed
> xp 60
: They come out into the sun as white as two loaves. Pella looks at them. She opens her mouth. She looks at the back of Ami's trousers, where there are two clear handprints, in flour, the size of Juni's hands.
pella: ...I'll go and see to the bread!
> wait 500
ami.look: What was she looking at?
juni.shy: I couldn't say.
: Pella sells flour now. You can bake.

# chaff_after
+ [c_smoke] ami.shy: I'm sorry about the straw.
+ [c_smoke] chaff: You stamped on it before I'd even shouted. I saw you.
+ [c_barn] chaff: That barn you said about. Was it a nice barn?
+ [c_barn] juni.warm: It's a very nice barn.
+ [c_barn] chaff: Hm. There's a draught in a barn.
chaff: They've got their eyes open. They look like their father. I'll love them anyway.

# t_hes0
> set t_hes0
juni.warm: You'll come, won't you? Harvest supper. At ours.
hesper: I'll send a barrel.
ami.grave: We asked for you.
hesper: Somebody's got to mind the Goose, love. I've stood behind this bar nineteen years. I've poured at forty weddings. I've never sat down at one.
> wait 500
juni.soft: Never?
hesper: I sat on a step once. It was a good step.
: She wipes a glass that's already clean.
ami.grave: Then somebody minds the Goose, and you see if it falls down. One evening. Tonight.
hesper: Who?
> wait 400
: Hesper looks from one of them to the other.
hesper: *You* two?
juni.warm: I'm very good with people!
ami.dry: I'm good with stairs.
hesper: They tell you what they want, and you take it to them. That's all it is. The trick's in remembering who.
? We'll do it => go
? Give us a minute => no
= no
hesper: Take your time. I've been here nineteen years.
> unset t_hes0
> end
= go
: She hangs up her apron. She walks round to the other side of her own bar. She sits down, on the front two inches of a chair.
> serve
> then t_hes1

# t_hes1
> set t_hes
[serve_good] > see jar
[serve_good] : The last one goes home singing. There's money in the jar, and nothing's on fire.
[!serve_good] : Nobody got what they asked for. By nine o'clock they were all swapping plates, and by ten it was the best night the Goose has had since the cheese fair.
hesper: Hm.
juni.worry: Was it all right?
[serve_good] hesper: You were better at it than me. I didn't enjoy that part.
[!serve_good] hesper: You were terrible. I've never seen people so happy. I'll have to think about that.
> wait 500
ami: How was the chair?
: Hesper has moved back in it. She's got her feet up on the rung. It looks as if that happened while nobody was watching.
hesper: You can see the fire from here. Did you know that? All these years I've been telling people it's the best seat in the house, and it *is*.
> wait 600
hesper: I'll come. I'll shut the door, and hang a sign on it. *Gone to supper.*
> heartseed
> xp 40
> coins 40
: It's late. Ami's got a tray in one hand. She goes behind the bar for a cloth, and it's a narrow bar, and Juni doesn't move out of the way.
ami.dry: Behind you.
juni.warm: I know. I can tell.
: You can mind the bar again, whenever you like. It's by the barrels.

# mind_bar
[served] hesper: You've done your turn. Win a fight or something, and come back with your sleeves rolled up.
[served] > end
hesper: You want another go at it? I'll be in my chair.
? Tie on the apron => go
? Not tonight => no
= no
> end
= go
> serve
[serve_good] hesper: You could do this for a living. You'd hate it.
[!serve_good] hesper: One gentleman ate a candle. He's asked me for the recipe.

# t_ink0
> set t_ink0
> see mushdoor
: It's a small red door, in a large red mushroom. Juni knocks with one finger.
: A very small voice says, *No, thank you.*
juni.shock: I haven't asked you anything!
: *No, thank you*, says the voice, *in advance.*
ami.warm: I like him.
? Tell him there'll be lots of people => lots
? Tell him he'd be doing us a favour => favour
? Tell him he doesn't have to => free
= lots
juni.laugh: It's a supper! There'll be everybody there! And singing!
: There's a click. That was a lock. There's a second click. He has two.
> go again
= favour
juni: You'd be doing us an awfully big favour.
: *Oh dear*, says the voice. *Would I? Oh dear.* It sounds like somebody putting a chair against a door.
> go again
= again
> set t_ask3
ami.soft: Let me.
> go free
= free
: Ami sits down on the step, with her back to the door, so as not to be looking at it.
ami.soft: You don't have to come. There's a supper, that's all. If you came, you could stand at the end, by the hedge. You could go home in the middle and nobody would make a fuss. I always want to know that, when people ask me places.
> wait 900
> see mushajar
: Click. Click. The door opens, about as wide as a letterbox.
> spawn inkcap 12 34 down
inkcap: Is there a hedge?
juni.soft: There's an excellent hedge.
[t_ask3] inkcap: Nobody's asked me three times before. They generally stop at the one.
[!t_ask3] inkcap: Nobody's ever told me I could go home in the middle. They generally say it's no trouble, and shut the gate.
> wait 400
inkcap: I'd like to. I would. But I couldn't go out and enjoy myself. Not with my aunts the way they are.
ami.worry: What's the matter with your aunts?
inkcap: They're dancing.
juni.warm: That sounds nice!
inkcap: Since *May.*
> wait 500
: He tells them, a bit at a time. There's a ring in the wood, off the south side of the Fernway. His aunts went for one dance. It's one of those tunes that goes round and joins on to its own beginning.
inkcap: If somebody could just get them to sit down.
> unspawn inkcap

# ring_shut
[!met] juni.look: There's somebody playing down there. Very small, and very quick.
[!met] : Her foot has started tapping. She takes hold of her own belt, and turns round.
[!met] juni.worry: No. Trees first, dancing after.
[!met] > move juni 22 22
[!met] > end
: A little path, going down between the ferns. There's music at the bottom of it, very small and very quick. Juni's foot has started tapping. Ami takes hold of the back of her belt.
> move juni 22 22

# t_ring
> look 14 14
> place juni 13 11 down
> place ami 15 11 down
> see ringdance
: Two very large toadstools are going round and round in the middle of a ring. They've got hold of each other. They look dreadful.
aunt1: And *one*, and two, and... good evening, dears... three!
aunt2: We'd stop! We'd love to stop! It never gets to the end!
juni: It's all right! We'll just get you to... oh.
> emote juni !
: She's only stepped over the edge. It's only one foot. The other foot goes after it, and does something clever.
juni.shock: Ami? I appear to be waltzing.
ami.worry: Come out of there.
juni.laugh: I can't! It's really good!
> wait 600
? Pull her out => pull
? Go in after her => in
= pull
: Ami gets her by both hands, and pulls. It's a mistake. It turns out that's exactly how the second verse begins.
> go in2
= in
: Ami doesn't dance. She's told everybody so. She looks at the ring, and says a short word to it, and steps in, and takes Juni by the waist.
> go in2
= in2
ami.worry: Which way does it go?
juni.warm: Round. You're leading.
ami.cross: I'm not leading, I'm holding on.
: They go round. The tune gets in under their ribs. There's no gap in it anywhere, no place to breathe, so they end up sharing what breath there is. Juni's hair comes down. Ami's hand is flat in the small of her back, and it stays there a good deal longer than the step calls for.
> wait 600
juni.shy: We're supposed to be stopping them.
ami.warm: In a minute.
> wait 900
: It's quite a long minute.
ami.grave: Right. It never ends because nobody ever treads on it. Aunties! Mind your feet!
> fight t_aunts
> set t_ink t_ring
> music off
> wait 700
: And there it is. A gap. The first quiet the wood has had since May, and one owl, saying what it thinks of the tune.
> music camp
aunt1: Oh. Oh, my feet!
aunt2: You haven't got feet, Agaric.
aunt1: I've never been so tired of something I haven't got!
> spawn inkcap 14 8 down
inkcap: Auntie. Auntie, you've gone all grey underneath.
aunt2: We're going to have a sit down, pet. We may have it for a week.
juni.warm: There's a supper. You'd be very welcome. There'll be chairs.
> wait 400
inkcap: Can I ask what there'll be to eat?
juni.warm: Oh, lots of things! Bread, and pies, and there'll be a big pot of soup...
inkcap: What sort of soup?
> wait 1100
: Juni goes back over every soup she's ever made.
juni.grave: ...*Leek*.
ami.grave: It's always been leek.
> unspawn inkcap
> heartseed
> xp 60
: You can make Not Mushroom Soup now. It seemed only polite.

# aunts1
aunt1: We're just sitting, dear. It's marvellous. You should try it.
aunt2: She's humming, you know. She's humming it. Agaric, stop it.

# hs11
> see heartseed
: A blue flower, just outside the ring. It has been keeping time.
> heartseed
> set hs11
`;
