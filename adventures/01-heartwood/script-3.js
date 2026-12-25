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
: She gets out the honey, and the clean cloth, and the glass that was her gran's. Ami lifts her shirt as far as the ribs, and looks hard at the ceiling.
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
juni.laugh: We did it! Did you see, I hit it, and then you were the bear, and it went...
ami.laugh: You threw a cabbage at it!
juni.laugh: It was a tactical cabbage!
: They have got hold of each other. It happened somewhere in the shouting. Neither of them has let go, and now nobody's shouting.
: Ami's hands are in the back of Juni's shirt. Juni's hands are in Ami's hair. They are both out of breath with the same breath.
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
[!visited] ami.soft: Tell me about your house.
[visited] ami.warm: Tell me about your house. Go on. As if I hadn't seen it.
juni.soft: It's small. It leans. There's one chair, because... well, there's one chair. In the morning the sun comes in on the table, and it gets to the jam first.
ami.look: What do you do in the evenings?
juni.look: Talk to the fire.
ami.dry: What does it say?
juni.look: It mostly agrees with me.
> wait 400
? Ask her to come home with you => come
? Ask her where she'll go, after => after
= come
[!visited] juni.shy: You could come and look at it. If you were passing.
[visited] juni.shy: You could come back to it. If you were passing.
ami.shy: I could be passing.
> go on
= after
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
wick: Oh, no. Oh, you poor little fools. Who let you?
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
juni.worry: I can't tell what you're feeling.
> wait 1100
: She could go anywhere now. There's nothing tied to her. There's the whole night, with no doors in it.
> wait 700
: Ami takes one step. It's not away.
> move ami 21 25 slow
ami.grave: Then ask me.
> wait 600
? What are you feeling? => ask
? Ami. Is it still there? => still
? Can I kiss you? => kiss
= ask
juni.soft: What are you feeling?
ami.worry: Terrified. And it's all *mine*. I've looked everywhere, and there's nobody in here but me.
ami.soft: And I still want to.
> go on
= still
juni.worry: Is it still there? Now it's only you?
ami.look: I've been standing here looking for where it stops.
ami.soft: It doesn't stop.
> go on
= kiss
juni.shy: Can I...
ami.warm: *Yes*. Juni. Obviously. *Yes.*
> go on
= on
> move ami 20 25 slow
> hide juni ami
> card lanterns
: It isn't doubled. That's what surprises her. It goes just the one way, out from her, and she has to trust that it lands.
: And then Ami's hand comes up to the side of her face, and she is smiling so hard that it's difficult to kiss her properly, and Juni finds out that it lands.
: It lands and it lands. It goes on until the petals have to go round them.
juni.warm: Hello.
ami.laugh: Hello.
juni.soft: That was you.
ami.warm: That was *me*.
juni.shy: Do it again. I wasn't... I need to check.
: She checks very thoroughly.
> see lanterns_wood
: Down through the wood there are lights coming. It's all of Sill, with every lantern they own, and Pella running ahead of them, shouting that the pears are sweet.
> card off
> show juni ami
> place juni 19 25 up
> place ami 20 25 up
> look 20 21
> see twig
: And something touches the backs of their hands. It's a twig, very green and new. There's a thread wound round it, gold and silver.
: It isn't tied to anything. She's just holding it out, the way you'd hold out a plate.
juni.shock: Oh! She's asking. She's *asking*, this time.
ami.look: They asked for it back. Nan said. I thought they must have been mad.
> face juni ami
> face ami juni
juni.soft: You don't have to. You know that? I'd want you just the same with my own two eyes. You could be halfway up a mountain, and I'd still want you.
ami.grave: I know what happens at the end. I was just in it.
> wait 700
ami.warm: You go first, though. You're the loud one.
juni.laugh: Yes. *Yes*, please.
ami.soft: Yes.
> twine
> flash #fff0e0
> burst juni gold
> burst ami moon
> burst 20 20 petal
> wait 700
: And there she is. There she is. Like somebody coming in from the garden.
> set kissed
> set forty
> music tavern
> spawn hesper 14 29 up
> spawn pella 26 28 left
> spawn nan 11 27 right
> spawn dorrit 12 28 right
> look 20 26
pella: Did it work? Is it over? Did you... oh! *Oh.* Never mind! I can see!
nan: I said so. I said Thursday.
dorrit: You said *Friday*.
nan: Does it matter?
dorrit: It matters to the cheese, Nan. I bet a cheese.
> wait 400
: They dance until the moon goes down. Hesper has brought the good cider and says it's the bad cider. Wick knows all the words, and sings every one of them wrong.
> fade out 1500
> unspawn hesper pella nan dorrit wick
> then nights

# nights
> goto farmhouse 7 8 up dark
> title Two Nights | Fairweather Orchard
: Some time after that there's a small house that leans, and a door shut behind them, and one candle.
[!visited] juni.shy: That's the table. That's the chair. That's... I had a whole tour.
[visited] juni.shy: So that's the table, still. And the chair. I've tidied. I had a whole tour.
ami.warm: Show me in the morning.
> card dusk
> fade in 1200
: There is nothing between them now but choice. Ami takes the pencils out of Juni's hair, one after another, and puts them on the table in a row. There are five.
juni.shy: You can *feel* what that does to me.
ami.warm: Yes.
juni.shy: So you're doing it on purpose.
ami.warm: Yes.
: Then her mouth, just below the ear, where the pulse is. Juni's knees go. Ami's nearly go too, because they're tied, and they both have to hold on to the table.
> then firstnight

# firstnight
> hot
> fade out 1200 candle
: Juni's overalls have two brass buckles. Ami undoes the first one. She stops, with her thumb on the second.
ami.soft: Tell me if you want me to stop.
juni.warm: I'll tell you if you do stop. I'll be furious.
: The second buckle goes. The overalls hit the floor with a clank. There are shears in the pocket, and a trowel.
ami.dry: Were you expecting trouble?
juni.warm: I was hoping for some.
> wait 400
: The shirt has seven buttons. Ami takes them one at a time, from the top, and puts her mouth to every new inch as it comes out into the candlelight.
: Juni has freckles where the sun has never been. Ami wasn't ready for that. She starts to count them.
juni.shy: How... how many is it?
ami.warm: You keep moving. I'll have to start again.
: She starts again. This time she starts from lower down.
: Juni's heart is going so hard that Ami has it too, behind her own ribs, half a beat late. After a minute it isn't late.
> wait 500
juni.warm: Wait. Wait, it's my turn. Turn round.
: The red dress laces up the back. Juni grows trees from pips, and she has never hurried anything in her life. She draws the lace out hole by hole, and kisses her way down the gap as it opens.
: By the last hole Ami has both hands flat against the wall, and her forehead between them.
ami.shy: You're doing that slowly to be cruel.
juni.warm: I'm doing it slowly to be thorough.
: The dress goes down round her feet. The black ribbon at her throat stays where it is. Juni has had thoughts about that ribbon since Tuesday.
juni.soft: Oh, look at you.
: Ami has been looked at before. It's never gone in. This time she feels it from the other side as well, exactly what Juni sees and what it does to her, and she goes hot all the way down to her feet.
ami.shy: Is that... is that what I look like?
juni.warm: Come here, and I'll show you.
> wait 600
: The sheets are freezing. They both yelp. Then there's skin, all of it, warm from the shoulder to the ankle, and nobody minds about the sheets.
: Here's what no one told them about the thread. Juni runs her palm down the whole long curve of Ami's side, over the hip, and along the thigh. She feels the thigh under her hand. She feels the hand.
: She puts her mouth to Ami's breast, and it's Juni who cries out.
ami.shy: Oh, that's not fair. That's not fair on either of us.
juni.warm: Shall I stop?
ami.dry: If you stop, I'll bite you.
juni.warm: And if I don't?
: Ami thinks about it.
ami.warm: I'll bite you nicely.
> wait 400
? Make her wait for it => slow
? Let her have her way => fast
= slow
: So Juni takes the long way. The inside of a wrist. The back of a knee. She learns her like a new piece of ground, on her hands and knees, with great attention, and wherever the breath catches she goes back and does it twice.
ami.shy: Juni. *Please*.
: She's never said that word to anybody. They both feel it land, low down, like a dropped coal.
juni.warm: Since you ask.
> go on
= fast
: So Juni lies back in her own hair, and lets herself be run down. Ami doesn't hunt like a wolf. She hunts like a fox. She keeps nearly arriving. There are teeth at the hip, very light, and breath where there ought to be a mouth, and then, a long time after it stopped being bearable, the mouth.
juni.shy: Ami... *please*, you horrible woman...
ami.warm: There. That's all you had to say.
> go on
= on
: After that it's hands. Freckled ones with earth in the creases, and quick brown ones that shake a little. They hardly have to look for anything. Each of them can feel exactly when the other gets it right.
juni.shy: There...
ami.soft: I know. I know, I've got it too...
: They find the pace of it together, hip against hip. The bed joins in. It's a very old bed, and it has opinions. Juni starts to laugh, and then she's got no breath to laugh with.
: Whatever one of them gives, the other one feels, and gives it back with something added. It goes round, and round again, and it's higher every time. Ami's nails are in her back. Juni has her face in that dark hair, saying her name, over and over, and she can't tell now whose heart it is or whose mouth.
ami.soft: Wait. Stay there. Don't move.
: They stop dead, right on the lip of it, forehead to forehead. Nobody breathes. It's like carrying a cup that's too full, in the dark, between the two of them.
> wait 700
juni.shy: I can't... Ami, I can't hold it...
ami.soft: Then don't.
: It's the smallest movement. It's hardly anything. It's all it needed.
ami.soft: Don't let go.
juni.soft: I won't. I've got you. Go on, love. Go on.
> twine
> flash #ffd9b0
> shake 0.6
: And Ami goes, all at once, with her back like a drawn bow. Juni feels it coming the way you'd feel a wave through the floor of a boat, and has time to say *oh*, and it takes her too.
: It takes its time, and it takes everything. And when Juni thinks it's finished with her, she feels Ami feel it, and round it goes again.
> wait 1300
: Outside, all down the hill, every pear tree in the row lets go of its blossom at once. Bram will put it down to frost.
> wait 900
: For a good while there's only breathing.
juni.warm: I think I can hear the sea.
ami.laugh: That's you. That's your ears.
ami.dry: Hesper's got books with this in. They call it the *climax*.
juni.warm: What do they call the bit after?
ami.dry: There isn't one. They stop there.
juni.dry: Well, that's just bad writing.
juni.warm: You've got a petal on your... no. Lower. Hold still, I'll get it.
: She doesn't use her hands.
ami.warm: I thought tree people went in for resting.
juni.warm: Only in the winter.
> wait 700
: The second time is slow. Ami wants to see. She holds herself up on her arms, with her hair coming down all round them like a tent, and she moves, and she watches Juni's face to find out what each thing does.
juni.shy: You're staring.
ami.soft: Yes.
: She finds a place in the crook of the hip that makes Juni say her name in two pieces. She finds out what happens if she goes back there, and stays, and doesn't let up. Juni's got one hand wound in the dark hair. The other's hanging on to the bedpost, which was never built for this.
juni.shy: Ami, I'm... I can't...
ami.warm: You can. I can feel that you can.
> flash #ffd9b0
: She can.
> wait 900
: The third time they don't get as far as lying down. It's against the wall, with Ami's legs round Juni's waist, because Juni carries crates all day and Ami weighs about as much as a good harvest. The plaster's cold all down her back. Juni isn't cold anywhere.
ami.soft: Don't put me down. Don't you dare put me down.
juni.warm: Wasn't going to.
: They're a good deal too loud for a house with one wall in common with the hens. Ami bites down on a freckled shoulder, to be polite, and it doesn't help in the least.
> shake 0.5
> sound blunt 0.3
: A jar goes off the shelf and rolls away under the bed. There used to be twelve kinds of jam.
> wait 700
: The candle gives up long before they do.
: Some time towards dawn Ami gets up for water, and finds that her legs have stopped working. She sits down on the floor, very surprised. Juni laughs so much that she has to come down and join her.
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
> place juni 10 7 down
> hide ami
> fade in 1800
: Morning.
: The sun has got as far as the table. It's got to the jam.
: The other side of the bed is empty.
> emote juni ...
juni.worry: ...Ami?
: Her blanket's gone. Her boots are gone. The door's not quite shut.
> wait 900
juni.sad: Well. That's all right. She stayed one. That's more than... that's all right.
> wait 1100
> sound chest 0.3
> card bread
ami.dry: You've got no bread.
> wait 500
ami.dry: I looked everywhere. You've eleven kinds of jam and not one bit of bread. I had to go to Bram's. He cried on me. I've put the blanket out on the line, it smelled of worm.
> wait 500
ami.worry: ...What? What is it? You've gone all... I can feel that, you know. What did I do?
juni.soft: Nothing. You went for bread.
ami.dry: Somebody had to.
> card off
> show ami
> place ami 8 8 right
> face juni ami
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
