export default String.raw`
# g_return
> move juni 19 25
> move ami 21 25
> face juni up
> face ami up
> look 20 21
> see threeflowers
: Three white flowers left, low on the bark, so three nights. The other two have fallen.
juni.soft: We've got it, love. We've got her ring. Will you let us in?
> anim juni spellcast 6
> burst 20 21 gold
> shake 0.9
> see rootdoor
: Grandmother thinks about it. Then, with a noise like a very old door, two roots draw apart.
ami.dry: That's a hole.
juni.warm: That's a welcome.
ami.worry: It smells like the inside of a coffin.
juni.warm: You can hold my hand.
ami.dry: I don't need to hold your hand.
> wait 400
: She takes it anyway.
> set down
> goal clearing 21 22 Go down under Grandmother's roots

# g_down
[freed] juni.soft: Let her be. She's sleeping properly, for once.
[freed] > end
juni.dry: Everything we need? There's no shops down there.
? Go under => go
? Not yet => no
= no
ami: Then let's eat something first.
> end
= go
> fade out 500
> goto under1 20 7 down
[!u_in] > then u_in

# u_in
> set u_in
> title Under the Roots | Where Wick lay down
juni.look: It's warm.
ami.worry: It's breathing.
> see rootwall
: The walls are all root, old as hills, twisted round each other like people asleep. Black water runs down the grain. It sounds very like somebody trying not to be heard.
juni.sad: She's crying. All the way down here, she's just been crying.
> goal under2 21 10 Find the way down through the roots

# u_wait
ami.grave: There's something moving behind us. I'd rather it was in front.
> move juni 23 40

# u_wait2
juni.worry: They're between us and the door. Both of them. Of course both of them.
> move juni 21 42

# beetles
> look 21 28
> see beetles
: Three beetles, each the size of a barrow, are eating the root wall as if it were toast.
juni.cross: Stop that! That's somebody's grandmother!
> fight roots
> set roots
> face ami left
: The last one catches Ami as it goes over. She turns away quickly, with one arm held against her side.
> face juni ami
juni.worry: What was that? Something pulled. Under my ribs.
ami.look: Nothing. I turned my foot.
juni.worry: That's not where people keep their feet.
ami.grave: Come on, Juni.
: She is holding her breath. She has worked out that if she breathes very small, less of it gets across.

# u1_chest
> see candlebox
: Forty years ago somebody packed this for a journey down. They only ever used the candles.
> give tonic 2
> give honeycake 1
> coins 40
> set u1_chest

# u2_chest
> see cloak
: A travelling cloak, folded for two. Under it, a good knife and a bad poem. The poem is signed *L.*
> heartseed
> coins 40
> give cider 2
> set u2_chest

# wound
> move ami 21 10
> move juni 21 8
> anim ami hurt 8
> sound oof_f 0.4
> emote juni !
juni.shock: Ami!
> move juni 20 10
> face juni ami
> anim ami sit 6
> see bandage
: There is blood all down her side, under the arm she has been holding there. Quite a lot. Some of it is old.
juni.worry: That's from the beetles. That was hours ago.
ami.look: It's not deep.
juni.cross: You said you turned your foot.
ami.look: I didn't want to stop.
juni.sad: You lied to me. You lay there in the dark breathing like a mouse so I wouldn't feel it, and you lied.
ami.cross: Because you stop! You stop for everything! You stopped for a snail!
juni.cross: He was going the wrong way!
> wait 500
ami.sad: I don't... people look after you, and then you owe them. You have to stay where they put you. I've always just... bled on the way.
? Then owe me nothing => free
? Do you know why they sent me? => sent
= free
juni.grave: Then don't owe me. You can get up straight after and call me names. But you don't get to bleed in private any more. That's my side, too.
> go on
= sent
juni.sad: Do you know why they sent me up here? Because I've got nobody at home. If I fell down a hole it'd be a week before anybody knocked.
juni.grave: You'd know. You're the only person in the whole world who'd know straight away. So don't you dare fall down a hole and tell me it's your foot.
> go on
= on
> emote ami ...
ami.sad: ...It hurts.
juni.soft: I know it does, sweetheart. I've had it all day. I thought it was the cheese.
: She gets out the honey, and the clean cloth, and the glass that was her gran's. Ami undoes the side of her dress, as far as the ribs, and looks hard at the ceiling.
: Honey is good for a cut. It is cold going on. Juni warms it first, between her fingers.
: And this is the trouble with the Twining. Ami can feel the wound. She can feel Juni's hand on it. And she can feel what it is like to *be* Juni's hand, going so carefully, and what it is like in there, behind the hand, looking at her.
> emote ami sweat
ami.shy: You're... it's very loud. What you're feeling.
juni.shy: Sorry. I can't turn it down.
ami.soft: No. Don't.
: The bandage takes a lot longer than a bandage takes.
> idle ami
> heal
ami.look: I won't do that again.
juni.grave: Which bit?
ami.shy: The lying bit.
> set wound
> goal under2 21 45 Find the bottom of the dark
+ > then u_night

# knot1
> look 30 20
> see knoteye
: The roots here have grown into knots. One of the knots opens, and looks at them.
ami.worry: I hate that.
: The other one opens.
juni.worry: Oh, I hate that as well.
> fight knot
> set knot
> move juni 28 19
> move ami 29 19
> face juni ami
> face ami juni
juni.laugh: We did it! Did you see, I hit it, and then Nettle had it by the ankle, and it went...
ami.laugh: You threw a cabbage at it!
juni.laugh: It was a tactical cabbage!
: They have got hold of each other. It happened somewhere in the shouting. Neither of them has let go, and now nobody's shouting.
: Ami's hands are in the laces at the back of Juni's bodice. Juni's hands are in Ami's hair. They are both out of breath with the same breath.
> wait 600
: Closer, and it doubles. Closer, and it doubles. Juni can feel her own mouth, waiting. She can feel Ami feeling it.
: There is room between them for one word, if it's a short one.
ami.shy: Juni. Wait.
> wait 700
ami.worry: Not because of a thread.
> emote juni ...
juni.soft: I want to.
ami.worry: Somebody does. One of us, or both of us, or it's just gone round and round so many times it's made itself up. I can't find the end of it.
ami.grave: I've never stayed for anything. If I do this, I want it to be me. I want to know who's doing it.
: She puts her forehead down against Juni's. She is shaking. They are both shaking. It's impossible to say who began.
juni.soft: All right.
ami.worry: All right?
juni.soft: When it's off. When you're only you and I'm only me. You ask me then.
ami.worry: And if you've gone quiet?
juni.warm: Ami. When have I ever gone quiet?
> goal under2 13 29 Rest by the embers. You've been going all day

# camp
> set camped
> move juni 12 30
> move ami 14 30
> face juni ami
> face ami juni
> see oldfire
: Somebody made a fire here, forty years ago. The stones still know what to do.
> anim juni sit 6
> anim ami sit 6
juni.dry: Two nights we've slept on roots. I'm going to be this shape for good.
ami.look: The moon's full tomorrow. I can feel it from here. Like a hand on my hair.
juni.look: So tomorrow she lets us go. Or we lose her, and the thread goes with her.
ami.grave: Yes.
juni.look: Either way it's the last night.
> wait 500
> emote ami ...
: Ami gets something out of her bag. It's wrapped up in her spare shirt.
> see showpear
juni.shock: That's my *PEAR!*
ami.shy: It fell off the table.
juni.cross: You said it was mealy!
ami.shy: I hadn't tried it.
juni.cross: You've had it for *five days!* You've walked past me with it! You let me go through my *pockets!*
ami.look: I wasn't going to eat it. I just liked having it.
> wait 700
: Juni had something very sharp to say. It's gone.
juni.soft: Well, it won't keep. Give me the knife.
: It's the last sweet pear in the Vale. They have half each. They're quiet for a good long while.
ami.soft: ...It's not mealy.
juni.warm: Say that again. Say it *louder*.
ami.dry: No.
> wait 500
> see littlefire
: Ami puts a few sticks on the embers. She lays them crosswise, one pair and then another, and turns the last one over, so that the bark's facing down.
: Juni stops chewing.
juni.look: That's how he did it. Bram, with my wood. Cross, and cross, and the bark down.
ami.look: Is it?
juni.worry: Bram's got a bad hip. Bram can't *bend*.
> emote juni !
> wait 900
juni.sad: That was you. The Pack had been gone for seven years. That was you, all that month?
ami.look: You weren't answering the door. I thought you might be cold.
> wait 900
: Juni looks at the fire, because it's easier. She made Bram a cake.
juni.soft: Tell me one more. While you're at it. That morning at the tree. How long had you been standing there, before I came?
ami.look: Since three.
juni.look: And you hadn't lit it.
ami.sad: I'd burned nineteen. I know what it does to you. I kept thinking, somebody's going to come and stop me. I was rather hoping it'd be you.
> wait 600
? Ask her to come and see the house => come
? Ask her where she'll go, after => after
= come
+ > set c_come
juni.shy: You could come home with me. After. Just to look at it. If you were passing.
ami.shy: I could be passing.
> go on
= after
+ > set c_after
juni.worry: Where will you go? After?
: Ami opens her mouth to say *north*. It's what she always says. She looks at it, and it isn't there.
ami.look: I'll think of somewhere.
> go on
= on
> see blanket
: She doesn't roll up her blanket. She sees that she hasn't, and she leaves it, just like that, lying out flat like anybody's.
> fade out 1000
> wait 700
> heal
> fade in 1000
> goal under2 21 45 Go down to the heartwood. The moon is full tonight

# worms1
[!camped] ami.grave: Something big, further down. We ought to rest first.
[!camped] juni.look: There were embers back there. In the wide bit.
[!camped] > move juni 13 31
[!camped] > unset worms
[!camped] > end
> look 21 41
> see worms
: The floor heaves. The last forty years come up out of it, with teeth.
juni.shock: *Two* worms.
ami.grave: You go left.
juni.cross: You can't tell me to go left, I'm tied to you!
ami.cross: Then we'll *both* go left!
> fight worms
> set worms
> goal heartwood 15 16 Go in to the Heartwood

# wick1
> move juni 14 17
> move ami 16 17
> face juni up
> face ami up
> look 15 12
> music off
> see wickroom
: At the bottom of the tree there is a room, and in the room there is an old woman. The roots have grown up round her like a blanket somebody keeps tucking in.
wick: Shh. She's only just gone off.
> wait 600
juni.soft: Wick? You're Wick, aren't you?
wick: Linnet's sleeping. You'll have to come back in the morning, loves.
ami.sad: She doesn't know.
juni.sad: She does. That's what the trouble is.
: Wick lifts her head. She looks at the space between the two of them, where there is nothing to see. She sees it.
wick: Row and Pack. Oh, no. Oh, you poor little fools. Who let you?
juni.worry: It was sort of an accident.
wick: You're going to lose her. Do you know that? Not today. But there'll be a day. One of you goes, and the other one's holding the thread. And you'll feel all of it. You'll go down with her as far as they let you, and then they'll make you come back.
> wait 500
: Juni feels Ami go cold, right through. It is the thing she has been walking away from, all her life, in every direction. Here it is. It's an old woman in a chair.
ami.soft: We came to help you.
wick: I'm the only one who can help *you*. I'll do it quick. It's better now. It's so much better *now* than after.
> shake 1.2
> flash #6a2a4a
wick: Hold still, loves.
> fight wick
> set wickdone
> face juni up
> face ami up
> anim wick hurt 7
: Wick goes down on her knees among the roots. She isn't angry. She was never angry.
wick: I can't... I can't put it down. I don't know where you put it.
> look 15 14
> move juni 14 14
> move ami 16 14
> face juni wick
> face ami wick
> see ring
: Juni gets down on the floor beside her. She takes the old hand, and turns it over, and puts the ring in it.
> take ring 1
> wait 900
: A thumb finds the worn place. It goes round, once. It has gone round there ten thousand times.
> idle wick
wick: ...Where did you...
juni.soft: The Lady kept it polished.
wick: I threw it away.
ami.sad: I know. I'd have thrown it too.
> wait 600
juni.soft: Wick, what was she like?
: And nobody has asked her that. In forty years, whoever got this far came to talk about the tree.
wick: Loud.
> wait 500
wick: She was so loud. She sang in the bath. She got every word wrong. She'd put her cold feet on you, and she'd say, *there, now you've got them.* She'd...
: She's laughing. It's a terrible noise. It turns into the other thing halfway through.
ami.soft: Give us some.
wick: What?
: Ami holds out her hand. The one who never stays holds out her hand, and sits down on the floor.
ami.grave: It's too heavy for one. It was always too heavy for one. We're three.
> glow juni #ffd98a
> glow ami #bcd0ff
> glow wick #ffc2cf
> anim juni spellcast 5
> anim ami spellcast 5
> flash #ffffff
> music camp
: So they carry it. Just for a minute, the three of them. All the way down. The fever, and the small cold hand, and the morning after, with two cups still on the table.
: And under that, where nobody had looked for forty years, the *year*. Wet boots by the door. Bad singing. Flour everywhere. A whole year of being known right through, by somebody who liked what she found.
> wait 900
> glow juni off
> glow ami off
> glow wick off
> idle juni ami
wick: There you are. There you are, you noisy thing. I'd lost you under all that.
> wait 500
: She looks at the two of them, for a long time, with her own eyes.
wick: Was I right? What I said? It does end, you know. It always ends.
? Ami says: I know. I'm staying anyway => stay
? Juni says: Would you give the year back? => year
= stay
ami.grave: I know. I heard you.
> wait 400
ami.sad: I've left every place I ever loved, so I wouldn't have to find out what it's like to lose it. That's just... losing it early.
: Juni doesn't say anything. She couldn't if you paid her.
> go on
= year
juni.soft: Would you give it back? The year? If it meant you never had to have the rest?
: Wick turns the ring round, once.
wick: Not one *Tuesday* of it.
> go on
= on
> shake 0.8
> burst 15 9 petal
> burst 15 9 gold
: Over their heads, something that has been clenched for forty years lets go.
> set freed
> fade out 1400
> goto clearing 20 25 up dark
> then loosed

# loosed
> hush
> place juni 19 25 up
> place ami 22 25 up
> spawn wick 15 27 up
> look 20 19
> fade in 1600
> burst 20 14 petal
> see inflower
: It is the middle of the night, and the moon is full. And Grandmother is in flower, every branch, right up to the top, all of it at once, with the light coming through.
> burst 20 16 petal
wick: She always did show off.
> move wick 8 25 slow and
: Wick walks off by herself to the edge of the trees, to have a word with somebody.
> look 20 24
juni.laugh: She's well. Ami, she's well! We did it, we... Ami?
> wait 900
> emote juni ?
: It's gone quiet.
: Not out there. Inside. There's a place in her chest where somebody else has been living for five days. It's just a chest. The thread is gone.
> face juni ami
> face ami juni
> wait 700
: Ami is standing three steps away, with petals in her hair. She could be thinking anything.
> wait 900
ami.worry: So. That's... that's that, then.
: She says it like somebody leaving a door open an inch. Juni hears somebody shutting one.
> emote juni ...
: *She's never stayed for anything,* thinks Juni. *Don't you dare make her say so.*
juni.grave: Yes. Well. Thank you ever so much for all your help.
> emote ami !
: Oh, it's the voice.
> wait 600
ami.look: ...You're welcome.
> see lanterns_wood
: Down through the wood there are lights coming. It's all of Sill, and half the Row, with every lantern they own.
> music tavern
> spawn pella 26 30 up
> move pella 22 27 run
pella: They're SWEET! The pears are sweet! You did it! You both did it!
> spawn hesper 14 29 up
> spawn nan 11 27 right
> spawn dorrit 12 28 right
> spawn bram 25 28 left
: Everybody wants to shake them by the hand. They want to do it in opposite directions.
> move juni 14 25 and
> move ami 27 25
> fade out 900
> wait 500
> see lanterndance
: They dance until the moon's halfway down. Juni dances with Bram, and with Bram's hip, and with both of Hollister's twins. Every time she turns round there's somebody else in between.
> place ami 31 24 left
> place juni 28 24 right
> look 29 24
> wait 900
> fade in 900
> face juni ami
> face ami juni
: Ami's at the edge of the trees. She's got her bag on.
ami.dry: Full moon.
juni.grave: So it is.
ami.dry: I can go back to not being able to stand you.
juni.grave: So can I. I've been looking forward to it.
> wait 1000
: One of them's meant to laugh. That's how it goes. One of them says the thing, and the other one laughs.
> move pella 25 25 run
pella: Juni! Juni, come on! Bram's going to do the *splits!*
> face juni pella
> move ami 36 24 and
> wait 900
> hide ami
> face juni right
> emote juni ?
> move nan 24 24 and
> move dorrit 23 25 and
> look 31 24
> see emptywood
: There's nobody by the trees.
> wait 900
juni.sad: She didn't say.
> move nan 24 24
> move dorrit 23 25
> look 26 24
> face juni left
nan: Well, go *after* her, you daft article.
juni.grave: No, no. She's got places to be. I'm very happy for her.
dorrit: She's doing the voice, Nan.
nan: I can hear it, Dorrit.
> fade out 1200
> set alone
> party juni
> goto orchard 41 23 left dark
> then alone

# alone
> hush
> music camp
> fade in 1400
: It comes on to rain just as she gets to the gate.
> look 30 20
: Every tree on the Row is in flower, all the way down, white in the dark. It's the best night there's ever been. She'd just like it to be over.
> look off
juni.sad: Don't start, Margaret.
> goal orchard 17 18 Go in, and shut the door

# gohome
> fade out 700
> goto farmhouse 7 10 up dark
> then knock

# knock
> place juni 6 6 up
> title Nobody Goes Home Without Saying | Fairweather Orchard, after midnight
> fade in 1000
> see onebowl
: One bowl. One spoon. One chair. She's never noticed before how tidy that is.
juni.cross: Nine things! I had nine good things to say to her! And I said *thank you ever so much!*
> wait 500
: She puts her hand flat on her own chest, for about the twentieth time. There's only her in there.
> shake 0.7
> sound boom 0.3
> wait 1000
> sound blunt 0.5
> emote juni ?
: That's not thunder.
> sound blunt 0.6
> wait 350
> sound blunt 0.6
> face juni down
: Somebody's knocking. Nobody knocks, on the Row. Bram just shouts.
> wait 700
: She heard knocking once before, on a bad night. She turned over.
> move juni 7 9 run
> sound chest 0.4
> spawn ami 7 10 up
> see opendoor
: She nearly takes the door off. Ami's on the step, soaked to the skin, with her bag on her shoulder. She's *furious*.
ami.cross: I came to say I'm going.
juni.shock: What?
ami.cross: Number four. *Nobody goes home without saying.* I got right to the top of the hill, and I couldn't... So. I'm saying. I'm *going*.
> wait 700
juni.grave: Well. That's very thoughtful of you. Mind how you go.
> wait 900
: Ami doesn't go.
ami.cross: *Mind how you go?*
juni.grave: It's wet.
> emote ami anger
> move juni 6 8 and
> move ami 8 8
> face juni ami
> face ami juni
ami.cross: I've had you in here, behind my ribs, for five days! And now there's nothing, it's like a tooth's come out, and you thank me for my *help?*
juni.cross: You said *that's that!*
ami.cross: I was leaving you room!
juni.cross: It sounded like you were *leaving!*
ami.cross: I asked you! I said, what if you've gone quiet? And you *laughed!*
> emote juni anger
juni.cross: I was being kind! You've never stopped two nights anywhere in your life! I wasn't going to be one more person with a hand on your collar!
ami.cross: I stopped four years for a *tree!*
> shake 0.9
> sound boom 0.3
> wait 900
: That one lands. Neither of them was ready for it. Ami wasn't, and she's the one who said it.
juni.cross: You stole my pear!
ami.cross: I *liked* your pear!
juni.cross: You stacked my wood for a month, and you let me bake Bram a *cake!*
ami.cross: What was I meant to say?
juni.cross: Anything! You could have said *anything!* You could have knocked!
ami.cross: I *AM* KNOCKING!
> wait 1200
> move ami 7 8
> face ami juni
: It goes very quiet in the kitchen. The rain's coming in. They're a good deal closer together than they were.
ami.grave: I can't feel you. You'll have to tell me. You'll have to say it out loud, like everybody else does.
? Don't go => stay
? I can't stand you => stand
? Shut the door, Ami => door
= stay
+ > set c_stay
juni.sad: Don't go. I'm not being kind. I'm not being polite. *Don't go*.
> go on
= stand
+ > set c_stand
juni.cross: I can't stand you. I think about you all day long. I've thought about you since the show, and the show before that, and if you go up that hill I'm coming after you with a *shovel*.
> go on
= door
+ > set c_door
juni.grave: Shut the door, Ami.
: It isn't the polite voice. It's one that nobody's heard before.
ami.look: Which side of it shall I be on?
juni.grave: This one.
> go on
= on
> wait 600
> sound blunt 0.6
: Ami kicks the door shut behind her, without looking. The bag hits the floor.
ami.grave: Say yes.
juni.cross: *You* say yes!
ami.cross: I said it first!
juni.cross: Then *yes!* Yes! *Obviously* yes!
> fade out 500 candle
> hide juni ami
: Nobody could tell you who started it. They'll be arguing about that for years.
: It isn't gentle. It's nose, and teeth, and rain, and Juni's back against the door, and two people who've each made up their minds to have the last word.
> wait 700
> card lanterns
ami.soft: ...Hello.
juni.shy: Don't you *hello* me. Come here.
> then firstnight

# firstnight
> hot
> fade out 1200 candle
: There's a chair in the way, and a table, and a good deal of wet wool. Ami's got hold of a brass buckle. It won't come.
ami.cross: What *is* this?
juni.shy: It's a buckle. It's so that things stay up.
ami.cross: I take it all back. I *do* hate you.
: It comes. The belt goes down with a clank. There are shears in the pouch, and a trowel.
ami.dry: Were you expecting trouble?
juni.warm: It was on my doorstep.
> wait 500
: There's no thread. For five days they've each known exactly what the other one was feeling. Now there's only skin, and guessing.
ami.worry: Is that... do you like that?
juni.shy: Mm.
ami.shy: You'll have to say. I can't tell.
juni.shy: I'm *saying*. Yes. There. Not... *there*. Oh.
: It turns out to be worse, having to say it. It turns out to be a great deal better.
: Juni goes red right down to the elbows when she asks for things. Ami makes it her business to find out how much further it goes.
> wait 400
juni.warm: Wait. My turn. Turn round.
: The red dress laces up the back, and the laces are soaked. Juni's good with knots. She takes them slowly, one at a time, with her mouth against the back of that wet neck, and in between she tells her everything that's wrong with her.
juni.warm: You're rude.
juni.warm: You're smug. You've got a horrible little smile when you win.
ami.shy: *Juni*.
juni.warm: I think about it when I'm meant to be pruning.
: By the last knot Ami has both hands flat against the wall, and her forehead between them. The dress goes. The black ribbon at her throat stays just where it is. Juni's had thoughts about that ribbon.
ami.shy: Stop looking at me, and *do* something.
juni.warm: Ask me nicely.
ami.cross: I'd rather eat a bee.
: So Juni does nothing at all. She does it very close, and very slowly, with her breath, for about as long as anybody could stand.
> wait 900
ami.shy: ...*Please*.
: She's never said that to anybody. It goes through Juni like a dropped coal.
juni.warm: That's one to the Row.
? The Row keeps the lead => row
? The Pack gets its own back => pack
= row
: She keeps it, too. She's a farmer. She knows about patience, and she learns Ami like a new piece of ground, and wherever the breath catches she goes back and does it twice.
juni.warm: There?
ami.shy: You *know* it's there.
juni.warm: How would I know? You'll have to tell me.
ami.shy: There. *There*, you horrible woman, there, *there*...
> go on
= pack
: It lasts about as long as it takes Ami to get a knee behind hers. They go over together. The bed says something rude. And there's Ami on top, with her wet hair coming down round them both like a tent, and that horrible little smile.
ami.warm: First one to lie down loses.
juni.shy: That's *cheating*.
: Ami doesn't hunt like a wolf. She hunts like a fox. She keeps nearly arriving. There are teeth, very light, at the hip, and breath where there ought to be a mouth, and then, a long time after it stopped being bearable, the mouth.
juni.shy: All right! All *right!* One all!
> go on
= on
> wait 400
: After that nobody's keeping score. It's hands, freckled ones and quick brown ones, and the slap of the rain. Nobody's being polite. Nobody's being quiet, either. Everything they never said is coming out at once, and most of it's just the other one's name.
juni.shy: Don't stop. If you stop, I'll... I'll...
ami.soft: You'll what?
juni.shy: I'll write you a *letter!*
: Ami laughs so hard that she nearly loses her place. She doesn't lose her place.
: They find the pace of it between them, hip against hip, and it climbs. The bed joins in. It's a very old bed, and it has opinions.
ami.soft: Look at me. I can't feel it. I want to *see* it.
: So Juni looks. She's fought a spider the size of a cottage this week, and this is braver.
> wait 700
juni.shy: Ami. I'm... I can't...
ami.soft: Go on. I've got you. I'm not going anywhere.
> flash #ffd9b0
> shake 0.6
: And that's what does it. It isn't the hands. It's that.
> wait 1300
: It takes its time, and it takes the whole of her. She's holding on so tight that Ami goes after her, half a breath behind, with a noise that they'll hear about from Bram.
> sound blunt 0.3
: A jar goes off the shelf, and rolls away under the bed. There used to be twelve kinds of jam.
> wait 900
: For a good while there's only breathing, and the gutter.
juni.warm: I won that.
ami.shock: You did *not*.
juni.warm: I was ahead on points.
ami.warm: Best of three.
> wait 700
: The second time nobody's cross any more. That's almost the frightening part. It's slow, and the candle's low, and when Ami wants to know something she asks, very quietly, with her mouth against Juni's ear. And Juni tells her. By the end there isn't one thing left that they haven't said.
> flash #ffd9b0
> wait 800
: The third time they don't get as far as lying down. It's up against the wall, because Juni carries crates all day, and Ami weighs about as much as a good harvest. The plaster's freezing all down her back. She doesn't mention it.
ami.soft: Don't put me down. Don't you *dare* put me down.
juni.warm: Wasn't going to.
: They're a good deal too loud for a house that shares a wall with the hens. Ami bites down on a freckled shoulder, to be polite. It doesn't help in the least.
> shake 0.5
> wait 700
: Outside, all down the hill, every pear tree on the Row lets go of its blossom at once. Bram will put it down to the rain.
: The candle gives up long before they do.
: Some time towards dawn Ami gets up for water, and finds that her legs have stopped working. She sits down on the floor, very surprised. Juni laughs so much that she has to come down and join her.
ami.warm: That's two to the Pack.
juni.warm: You're on the *floor*.
> cool
> fade out 900 candle
> card off
: Much later there's a cold foot on Juni's calf, and a dark head on her shoulder, heavy as a cat. Ami has never fallen asleep first in her life. Juni lies very still, so as not to spoil it.
> wait 1300
[home] > set tired
[home] > fade in 1200
[home] > end
> then firstmorning

# firstmorning
> party juni ami
> place juni 10 7 down
> place ami 8 9 up
> hide ami
> fade in 1800
: Morning. It's stopped raining.
: The sun has got as far as the table. It's got to the jam.
: The other side of the bed is empty.
> emote juni ...
juni.worry: ...Ami?
: Her bag's gone. Her boots are gone. The door's not quite shut.
> wait 900
juni.sad: Well. That's all right. She stopped one. That's more than... that's all right.
+ [c_stay] juni.sad: I did say it. I said *don't go*. I couldn't have said it any louder.
+ [c_stand] juni.look: There's a shovel in the shed.
+ [c_door] juni.sad: I did say *this* side of it.
> wait 900
> emote juni !
: There's a bit of paper on the table. It's propped up against the jam.
> note
: *GONE FOR BREAD. COMING BACK. I AM SAYING. A.*
> wait 1200
: Juni reads it four times. It isn't long.
> sound chest 0.3
> card bread
ami.dry: You've got no bread.
ami.dry: I looked everywhere. You've eleven kinds of jam, and not one bit of bread. I had to go to Bram's. He *cried* on me.
> wait 500
ami.worry: ...What? You've gone all... I can't tell what that is. You'll have to say.
juni.soft: You left a note.
ami.dry: I put it on the jam, this time. You always start with the jam.
+ [c_hit] juni.warm: I shan't hit you with this one.
+ [c_hit] ami.warm: You can if you like.
> card off
> show ami
> place ami 8 9 up
> face juni ami
ami.look: And there's something on your step. I didn't like to touch it.
> see twig
: It's come up in the night, through the crack in the doorstep. It's a twig, very green and new. There's a thread wound round it, gold and silver.
: It isn't tied to anything. It's just being held out, the way you'd hold out a plate.
juni.shock: Oh! It's Grandmother. She's *asking*, this time.
ami.look: They asked for it back. Nan said. I thought they must have been mad.
juni.soft: You don't have to. We managed all right without it.
ami.shy: We managed *very* all right without it.
> wait 700
ami.grave: I know what happens at the end. I was just in it.
> wait 700
ami.warm: You go first, though. You're the loud one.
juni.laugh: Yes. *Yes*, please.
ami.soft: Yes.
> twine
> flash #fff0e0
> burst juni gold
> burst ami moon
> wait 700
: And there she is. There she is. Like somebody coming in from the garden.
> set kissed
> set forty
> unset alone
juni.soft: Ami. That'll be two nights. If you stop tonight.
> wait 600
: Ami thinks about it. She puts the bread down in the middle of the table, where bread goes.
ami.warm: I'm bad at counting. You'd better keep going, and I'll say when.
> set home
> set visited
> heartseed
> card orchard
: The pears come in sweet that year, all down the Row, forty orchards. People say it's the weather.
: Juni still talks to her trees. She says it helps them grow. But now and then, up the end by the fountain, she stops halfway through and laughs at nothing, because somebody indoors has just burned her tongue on the soup.
> card off
> title The Heartwood | The end of the first adventure
> then credits_end

# credits_end
> set done1
> party juni ami
: The orchard is yours now, and so is the whole Vale. Mend the place up. Finish what you promised people. There are evenings to be had by the hearth, whenever you like.
> goal none
+ [!wk_done] > then wk_0
> then letter

# letter
: Spring goes over into summer, and summer into pears, and the pears into jars. Then, one morning near the end of the year, there's a bang on the door.
> spawn bram 7 10 up
> sound blunt 0.3
bram: Only me! Don't get up! There's a letter come. It's wet.
juni.look: It's not raining.
bram: No. It isn't, is it?
> note
: The envelope smells of salt. The writing has run. What's left says, *to the two who are tied.*
> note
: *There is to be a wedding under the sea, on the longest night. The bride does not want it. She says you'll understand. Please bring a strong light.*
> emote ami !
ami.warm: We'd better pack.
juni.warm: Breakfast first. Then the wide world. There's an order to things.
> unspawn bram
> set sealetter
> backup
`;
