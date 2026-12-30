export default String.raw`
# visit1
> set visit1
> place juni 7 9 up
> place ami 8 9 up
juni.shy: So. Here it is. You know where everything goes.
: Ami hasn't stood in this kitchen for twelve years.
ami.look: It's got smaller.
juni.dry: You've got bigger.
ami.dry: Not by much.
+ [c_come] juni.shy: You did say you'd be passing.
+ [c_come] ami.shy: I am passing. I'm passing very slowly.
+ [c_after] ami.look: I said I'd think of somewhere.
+ [c_after] juni.shy: And have you?
+ [c_after] ami.shy: I'm still thinking.
> move ami 9 8
> face ami up
ami.look: There was a bench. All along that wall. You could get nine people on it.
juni.shy: I burned it. The winter after Gran. There was only me.
ami.look: One bowl.
juni.shy: Yes.
ami.look: One spoon. One chair.
juni.dry: I'm very organised.
> face ami juni
: Ami looks at the chair. Then she sits down on the floor beside it, with her back against its leg.
> anim ami sit 6
ami.look: There. Now you've got two.
[!truce] juni.look: Are you being *nice?*
[!truce] ami.dry: No. My feet hurt.
> idle ami
> set visited
: You can cook at the pot, mend things from the table, and spend an evening by the hearth. The beds outside will grow whatever you plant, and faster if you sleep. There's an old book on the stool that might be worth a look.

# evening
[m_pella !m_done] juni.worry: We could just stop in. Bolt the door.
[m_pella !m_done] ami.look: And in the morning there'd be nobody who knew whose door it was.
[m_pella !m_done] juni.grave: ...Boots on, then.
[m_pella !m_done] > end
[m_moon !n_moon] juni.soft: An evening in?
[m_moon !n_moon] ami.dry: It's been evening since yesterday. I've had enough of it.
[m_moon !n_moon] juni.grave: Then let's go and get the moon back.
[m_moon !n_moon] > end
[d_quarrel !d_done] : The fire's lit. They sit down at the two ends of the hearth, and look at it. It isn't any good.
[d_quarrel !d_done] ami.cross: There are people drowning down there.
[d_quarrel !d_done] juni.cross: Yes. Come on.
[d_quarrel !d_done] > end
[tired] juni.soft: Give me a minute to sit down first. We'll do something tomorrow.
[tired] : *Turn in at the bed, or win a fight out in the Vale, and there'll be another evening.*
[tired] > end
[!home slept !ev_soup] > then ev_soup
[!home ring !ev_graft] > then ev_graft
[!home] : The fire's low. They sit and look at it for a bit, forty steps apart at the very most, and a good deal less than that.
[!home] > end
[!ev_dance] > then ev_dance
[fix_chair !ev_chair] > then ev_chair
[!ev_moon] > then ev_moon
[fix_bed !ev_bed] > then ev_bed
[!ev_storm] > then ev_storm
[fix_bath !ev_bath] > then ev_bath
[ate_tart !ev_tart] > then ev_tart
[!ev_dream] > then ev_dream
[ev_dream !ev_ribbon] > then ev_ribbon
[!ev_all !fix_bath] juni: You know what this house needs? A bath.
[!ev_all !fix_bed] ami.dry: It needs a bed my feet fit in.
[!ev_all !fix_chair] juni.look: We could mend that second chair.
[!ev_all !ate_tart] ami.dry: You said there'd be a tart. You said strawberries.
: The fire's lit, and the door's shut, and nobody wants them for anything till morning.
? Just sit together => sit
? Turn in early => early
[spice] ? Remember the first night => again
= sit
: Ami lies with her head in Juni's lap. Juni reads aloud from a book about soil. It's the best book in the world.
> set tired
> end
= again
> card cider
juni.warm: I was thinking about that first night.
ami.warm: I know you were. You've been stirring an empty pot.
> card off
> then firstnight
= early
juni.shy: It's not even dark.
ami.warm: No.
> fade out 900 candle
> hot
: They leave a trail. One boot, one boot, an apron, a red dress over the back of the good chair. Ami gets as far as the bedpost, and is held up there for some time.
juni.warm: I've been looking at the back of your neck since breakfast.
ami.warm: I know. It's been very hard to chop onions.
juni.warm: You did it on purpose. You put your hair up.
ami.dry: It was hot.
juni.warm: It was *raining*.
: She lifts the hair out of the way and puts her mouth where she's been looking. She doesn't do anything else. Ami waits for the something else. It doesn't come.
> wait 500
ami.shy: Is that all?
juni.soft: That's the first bit. I had all day to think. I made a list.
: It's a slow list. There's nothing to hurry for. The sun's still gold on the wall, and it's got a whole wall to cross. One shoulder gets seen to, and then the other one, so it won't feel left out.
ami.shy: How long is this list?
juni.warm: I ran on to the back of the seed order.
: Ami's never been any good at slow. She gets hold of Juni's shirt to hurry things up. Juni takes the hand off, kisses the middle of it, and puts it back round the bedpost.
juni.soft: Leave it there. I'm not done looking.
> wait 700
: Nobody's ever wanted just to look. It goes over Ami like the sun does, a bit at a time, and wherever it's been she stays warm.
ami.soft: Come here. Please. I want your weight.
: So she gets it, all of it, and the bed says *oof*. For a while that's enough: skin, and breath, and two hearts trying to agree on a speed.
: Then Juni moves, and it isn't enough at all.
> wait 500
: Ami watches the gold go up the wall. She feels herself being taken up with it, one step and then one more, by somebody who knows every stair.
juni.soft: Not yet. There's a landing.
ami.shy: I don't *want* a landing...
juni.soft: It's a nice one. Look out of the window.
: She waits there with her. She's shaking as much as Ami is. It comes down the thread like a hand held tight. Then they go on up.
> wait 700
: Near the top she hears a voice telling the whole empty house that it's close, oh, it's so close. It's hers.
juni.soft: I know, love. I'm right behind you.
> wait 900
> flash #ffd9b0
: Then the gold goes everywhere.
> wait 1300
: It's a long time going. Juni keeps hold of her until the last of it's out of her fingers, and then a good while after that.
ami.soft: ...It's not even dark.
juni.warm: No.
ami.warm: What's on the back of the seed order?
> cool
: It gets dark eventually. Neither of them could tell you when.
> set tired
> fade in 900

# ev_soup
> set ev_soup tired
> place juni 6 8 right
> place ami 8 8 left
> card junicup
> see onebowl
: One bowl, and one spoon. They take it in turns. It's only sensible.
juni.soft: Your go.
ami.look: It's odd. Tasting it twice. Once when it's mine, and once when it's yours.
juni: Which is better?
: Ami thinks about it, with the spoon in her mouth. Juni wishes she wouldn't. Juni feels Ami notice her wishing it.
ami.warm: Yours.
juni.shy: You've got... there's soup on your...
ami.dry: Where?
: She doesn't wipe it off. She sits there with soup at the corner of her mouth, and waits, with great interest, to see what Juni is going to do about it.
juni.shy: *Eat your supper*, Ami.
> card off

# ev_graft
> set ev_graft tired
> place juni 6 8 right
> place ami 7 8 left
ami: Show me what you do. With the knife.
: So Juni gets a cutting from outside, and a bit of old stock, and stands behind her at the table, with her arms round either side, because that is how her gran did it.
juni: You make a cut in each. Long, and slanting. Then you put the two raw places together, and you bind them, and you leave them be.
ami.worry: You hurt them both.
juni.soft: Only a little. It's got to be open, or it won't take.
: Ami's hands are very steady. It's her breathing that isn't.
juni.soft: And then they don't know which is which. It's just one tree, that's a bit different on one side.
ami.look: How long does it need?
juni.shy: They mostly know by the third night.
: Ami counts on her fingers, behind her back. This is the third night.

# ev_dance
> set ev_dance tired
> place juni 6 8 right
> place ami 8 8 left
> music tavern
ami.dry: There's no music.
juni.warm: I'm humming.
ami.dry: You're humming something with five beats in it.
juni.warm: It's a very old dance. You have to stand closer than that.
ami.shy: How much closer?
juni.shy: ...I'm making it up. But closer.
: They go round the table, and then there isn't room to go round the table. The dance gets smaller. It gets down to about one floorboard.
: Ami leads. She's never followed anybody in her life. Then Juni puts her lips against her throat, still humming, and Ami finds she's quite willing to be led.
ami.shy: That's cheating. I can feel the tune.
juni.warm: Where?
: Ami takes her hand, and shows her where. It's just under the breastbone. Then it's a good way further down.
juni.laugh: And you call *me* loud.
> card dusk
: The fire's burned down to red. They can hardly be said to be moving at all.
> card off
> fade out 1000 candle
> hot
: It goes up against the dresser, for a while. All the plates chatter.
juni.warm: Mind the gravy boat.
ami.shy: Mind it *yourself*.
: Juni's still keeping time, the wretch. Five beats, slow, over and over. There's one for a kiss, and one for the next kiss, and three for thinking about it.
ami.shy: What happens in the three?
juni.warm: Nothing happens in the three. That's how you know it's a dance.
> wait 600
: She means it, too. One, and her mouth's on Ami's throat. Two, and it's an inch lower. Three, four, five, and there's only her breath, humming, on the place where she isn't.
: The buckles go on a one. The red laces go on a two. It takes most of a verse.
ami.shy: I could just take it off.
juni.warm: You could. You'd be out of time.
: So Ami takes the lead back. She turns them round, and it's Juni who has the dresser in her back, and nowhere to put her hands. Ami does the counting now. She does it with her hips.
> wait 500
juni.shy: That's... you've missed a beat out.
ami.warm: Have I? Which one?
juni.shy: I don't... I can't remember what comes after three.
: Ami shows her what comes after three. The humming cracks straight down the middle. She'd like to have that sound in a jar.
ami.warm: Keep singing. I was enjoying it.
: Juni does. She's stubborn. She gets a knee between Ami's, and a hand in the small of her back, and she finds the tune again somewhere under Ami's ear, and she finds the beat.
> wait 600
: Every fifth beat it climbs one stair, and stops there, and waits. Ami has never hated a number before. She hates four.
ami.shy: Juni. If you hum *one more verse*...
juni.soft: There's only the chorus left. It repeats.
: It repeats. It gets simpler as it goes. First the words fall out of it, and then the tune does. By the end there's only the beat, and that's in both of them, and neither one is keeping it.
ami.soft: Don't count. Don't count any more. Just...
> wait 900
: So Juni stops counting.
> flash #ffd9b0
: Ami's forehead comes down on her shoulder, and she shakes, and she holds on, and she makes a noise that isn't in any key at all. Juni doesn't say a word. She couldn't.
> wait 1200
: Two plates and a gravy boat are lost. It was an ugly gravy boat.
juni.warm: That was the big finish.
ami.warm: It was *your* big finish, too. I felt it.
juni.shy: ...I hid it in the tune.
> cool
: The dance never does get finished. Bram, going by with a lantern, sees two shadows on the curtain turn into one. He goes home the long way round, whistling.
> music map
> fade in 900

# ev_chair
> set ev_chair tired
> place juni 6 8 right
> place ami 10 8 left
> see secondchair
: The second chair stands by the table, still smelling of glue.
juni.warm: Go on, then. It's yours. I did the legs twice.
: Ami walks all the way round it. She's sat on rocks, and logs, and wolves. She sits down as if it might go off.
ami.sad: Nobody's ever made me one.
juni.shy: It's only a chair.
ami.soft: It's got my name on it. Underneath. I can feel you being embarrassed about it.
juni.shy: I wasn't going to mention that.
: Ami gets up out of her very own chair, comes round the table, and sits down on Juni instead.
juni.laugh: I made you a chair.
ami.warm: And I'll use it. When you're out.

# ev_moon
> set ev_moon tired
> place juni 6 8 up
> place ami 7 8 up
> fade out 900 moonlit
: Ami takes her outside, up on the shed roof, with the blanket. The slates are still warm from the day.
ami.look: When the moon's full it pulls. It goes up the backs of my legs. I've never been able to tell anybody what it's like.
juni.soft: You don't have to tell me.
: So Ami lies back, and lets it come. And Juni, who has only ever belonged to the ground, feels the whole sky take hold of her by the spine and lift.
juni.shock: Oh. Oh, my God. Is it always like that?
ami.soft: Only when I let it.
: She's never let it with somebody there. She's shaking a bit. Juni gets an arm across her, to keep her on the roof.
juni.soft: I've got you. Go as high as you like. I'll be the bit that stays down.
> hot
: She doesn't go straight away. It's one thing to be pulled. It's another to be watched while it happens.
ami.shy: I make noises.
juni.soft: Good.
ami.shy: I might not be very... I'm not always a *person*, at the top.
juni.soft: I've met all of you. I like the lot.
> wait 600
: So Ami lets out a bit of rope. The first pull's hardly anything. It lifts the hair on her arms, and goes out again. Juni's never felt a thing arrive from so far off.
juni.shy: There's another one coming.
ami.soft: There's always another one coming.
: Juni kisses her throat while the moon has hold of the rest of her. She gets her hands inside the red dress, on skin that's silver and shivering and hot as a stove. She waits. She's a farmer. She can wait for weather.
: The next pull comes in further up the beach. She can feel where it's going to break, and she's there already, with her mouth.
> wait 600
ami.shock: How did you *know*?
juni.warm: You told me. You've been telling me for a minute and a half.
: After that Ami stops trying to be polite with it. She gets both hands in Juni's curls, and her heels against the slates. The overalls go off the edge of the roof, and nobody hears them land.
ami.soft: You too. I'm not going up there by myself in front of you.
: There's not much room on a shed roof. There's enough. They lie the whole length of each other, and the tide has to come through both of them now, and it isn't any smaller for being shared.
: Each one draws back a little further. Each one takes longer to come. The gaps are the worst part. In the gaps they lie quite still, and look at each other, and *wait*.
> wait 900
ami.shy: That one nearly...
juni.shy: I know. I felt it. Don't talk.
: The last one's the size of a hill. They can both see it coming. There's time to be a little bit frightened of it, and time to want it more than breath.
ami.soft: Juni. Hold me down.
juni.soft: No. You go up. I'm coming with you.
> wait 1000
> flash #cfd8ff
: And for as long as a held note there isn't any roof, or any hill, or any telling which of them is which.
> wait 1300
: Ami howls. She doesn't decide to. All over the hills, a long way off, wolves answer.
: Then there's a slate in her back, and Juni collapsed on top of her, laughing, with no bones left.
ami.shy: They'll have heard that in the village.
juni.warm: They'll think it's wolves.
ami.warm: It *was* wolves.
> cool
: They're up there until the dew comes. They lose the blanket. A slate comes off, and nobody goes to look for it until Thursday.
> fade in 900

# ev_bed
> set ev_bed tired
> place juni 9 7 up
> place ami 10 7 up
juni.shock: Look at the size of it. We'll need a map.
ami.dry: That's my side.
juni: Which?
> see bigbed
: Ami lies down in the exact middle, and spreads out her arms and legs like a starfish.
ami.warm: Mine.
juni.dry: And where do *I* go?
: Ami considers the question. She looks at the bed. She looks at Juni. She doesn't move over by one inch.
ami.dry: You're clever. You'll think of something.
> fade out 1000 candle
> hot
: Juni thinks of something. She goes round to the foot of the bed, where there's room, and kneels down.
ami.dry: What are you doing?
juni.warm: I'm looking for a space.
: She starts with one ankle. She gives it her whole attention. Then she does the other one, so as to be fair.
ami.dry: That's not a space. That's a foot.
juni.warm: I'm only asking it to budge up.
: She takes the inside of the knee very seriously. Ami says that it doesn't tickle. She says it through her teeth, with her face in the pillow.
> wait 500
: Ami's plan is to lie there and look bored. She keeps hold of her half of the bed for as long as she can, which is about as far as the thigh.
ami.shy: All right. All right, you can have a side. Have *both* sides...
juni.warm: No, no. You stay where you are. I'm very comfortable here.
: And she does stay. She stays *exactly there*, with her cheek against that brown skin, and breathes in and out, and hums a bit, and doesn't go one inch further up.
> wait 800
ami.shy: Juni.
juni.warm: Mm?
ami.shy: You've stopped.
juni.warm: I'm admiring the bed.
: Ami finds out what it's like to be wanted by somebody patient. It's dreadful. When Juni does go on, it's so slowly that Ami could name every hair on her head as it goes by.
: She gets to the edge, with her toes curled and her eyes shut. Juni stops.
juni.warm: Are you comfortable?
ami.cross: *No!*
: She gets there again. It's higher, this time, and the drop looks further. Juni stops, and kisses her hip bone, and asks if she'd like another pillow.
ami.shy: I'll give you the *house*.
juni.warm: It's my house.
> wait 600
: The third time Ami doesn't say anything clever. She puts her hand down, and finds Juni's, and holds on to it. She's shaking right down to the fingers.
ami.soft: Please. I'll move over. I'll always move over.
> wait 700
: Juni had another joke ready. She doesn't want it any more.
juni.soft: Come on, then. Come here to me.
> wait 700
> flash #ffd9b0
: This time she doesn't stop.
> wait 1300
: She stays there until Ami has pulled every one of the new sheets off its corners, and has said a number of things in Wolf.
juni.warm: What did that last one mean?
ami.shy: It's a word for snow. When it comes off the roof all at once.
: Then she gets her breath back, and gets hold of Juni, and turns her over. It takes them twice, because of the width. There's a use for the width of it after all.
ami.warm: Now, then. Let's see how *you* like being asked about pillows.
> cool
: In the morning they find out that it's an excellent bed, and very well made, and that Hollister, who sold it to them, had been quite wrong about the slats.
> fade in 900

# ev_storm
> set ev_storm tired
> place juni 6 8 right
> place ami 8 8 left
> shake 0.6
> see storm
: The rain's coming in sideways. There's a drip in the corner, and a pot under it, and they've let the fire do all the light.
juni.worry: I don't mind it. I just don't like the bangs.
> shake 1
> sound boom 0.3
> emote juni !
ami.soft: Come here.
: She has a way of doing it. She puts one hand flat on Juni's back, and breathes slowly, on purpose, and lets it go across. In. Out. It's like being let into a quiet room.
juni.soft: Where did you learn that?
ami.dry: It's how you settle a horse.
juni.dry: I'm a horse?
ami.warm: You're much prettier than most of the horses.
> shake 1
: Another bang. Juni doesn't jump. She's busy. She's found out that if she kisses her just there, then all that lovely slow breathing goes straight to pieces.
ami.shy: That... I was settling you.
juni.warm: I'm settled. Your turn.
> fade out 1000 candle
> hot
: They don't get as far as the bed. There's a rug.
: Juni undoes the red laces by firelight, and by lightning when there's any going. She gets one more every time it flashes. In between she waits for it.
ami.shy: You could just carry on. I can hear you not carrying on.
juni.warm: I can't see what I'm doing.
ami.dry: You know *exactly* what you're...
> flash #cfe0ff
> sound boom 0.2
: That's the last lace.
> wait 600
: Then it's Ami's back on the rug, and her two wrists held over her head, not at all hard, by somebody who carries pear crates for a living. She could get out of it any time she liked. She was brought up by wolves.
juni.soft: All right?
ami.warm: I'm not getting out of it.
juni.warm: I noticed.
: The rain comes down like gravel. Juni doesn't hurry. She was frightened of this noise an hour ago, and now she's using it. She lets it do the talking, and she goes over Ami with her mouth, like somebody reading in a bad light.
ami.shy: You're not even jumping any more.
juni.soft: I've got something to hold on to.
> wait 600
: She lets go of the wrists. Ami leaves them where they are for a moment, to see what it's like. Then she needs them. She needs them full of Juni.
: The thunder comes over the roof. Juni moves against her, slow and heavy, and keeps on. Every bang seems to come up through the floor and through both of them. Ami's got her heels in the small of that freckled back, and she's stopped being quiet. It's a good thing about the noise.
> wait 500
juni.shy: Count. You're meant to count. It's how you tell... how far off...
: So they count, the way you do, from the flash to the bang.
> flash #cfe0ff
ami.shy: One. Two. Three. *Four*...
> sound boom 0.15
: Four. It's over the ridge. Juni slows right down, to wait for it. It's the cruellest thing she's ever done, and she's doing it to the both of them.
> flash #cfe0ff
juni.shy: One. Two. Oh. Three...
> sound boom 0.25
: Three. It's over the top field. Neither of them can hold still now. They're holding on instead.
ami.shy: It's nearly...
juni.shy: Don't you dare go without me.
> wait 700
> flash #cfe0ff
ami.soft: Two...
> wait 1000
> flash #cfe0ff
> shake 1
> sound boom 0.3
: *One.*
> wait 1400
: It rolls all the way down the valley, and it takes its time about it, and so do they.
: Nobody in the whole Vale hears a thing but thunder.
> wait 600
ami.warm: You still don't like the bangs?
juni.shy: ...I've come round to them.
> cool
: The storm goes over at about two. They miss it.
> fade in 900

# ev_bath
> set ev_bath tired
> place juni 5 9 left
> place ami 6 9 left
> see bath
: It takes nineteen kettles. It's copper, and it's by the fire, and it holds one and a half people.
juni: You first. You've got leaves in places.
ami.dry: And you'll just sit there?
juni.dry: I'll be a gentleman. I'll face the wall.
> face juni right
> fade out 900 candle
: So Juni looks at the wall. She looks at it very hard. Behind her there's a long, low, slithering splash, and then heat goes up through her from the soles of her feet, slowly, all the way, as if she'd been poured.
juni.shy: ...That's not fair.
ami.warm: What isn't?
juni.cross: You know what isn't. I'm fully dressed. I'm looking at a wall.
ami.dry: It's a very nice bath.
: There's a small noise of water, running down off an arm. Juni feels that too. Every drop of it. She thinks some of it's being done on purpose.
ami: Juni.
juni.shy: Mm?
ami.shy: It holds one and a *half*.
> hot
: It takes four seconds to get out of a pair of overalls, if you don't mind about the buckles.
: It doesn't hold two. It holds one, with the other one in her lap, and the water right up to the brim. They have to sit very still, or it goes over.
juni.shy: Are you all right there?
ami.shy: I'm fine. Don't breathe in.
: Ami's all slippery, and pink from the heat, with her wet hair stuck to both of them. Juni does her hair first. She takes ages over it. Ami's eyes shut by themselves. Nobody's ever done that for her before.
> wait 600
ami.soft: You can stop being a gentleman now.
juni.soft: I'm washing your hair.
ami.soft: You've washed it twice.
: Then Juni takes the soap. She's very fair about it. She does the arms, and between the fingers. She does the back of the neck. She goes all round the edge of everywhere that matters, and rinses it, and begins again at the elbow.
ami.shy: You've *done* there.
juni.warm: Have I? I'd better make sure.
ami.shy: You've missed... there's a bit you keep missing.
juni.warm: I was saving it. Say when you'd like it done.
> wait 700
: Ami's proud. She holds out for a whole minute. The soap goes round, and round, and very nearly. The water's got tiny rings in it, and nobody's moving. It's only her pulse.
ami.shy: ...When.
: The soap goes over the side. It isn't about the soap any more.
> wait 500
: Ami puts her head back on Juni's shoulder and holds on to the copper with both hands. The water starts to rock. It's only small, at first. It slaps at one end, and thinks about it, and comes back.
juni.soft: Slowly. We'll have the fire out.
ami.shy: I don't care about the *fire*.
: But she goes slowly. It's worse. Every wave has to go all the way down to her toes and come all the way back before there's another one, and each one's a bit higher up the side than the last.
> wait 600
: Then it's going over in sheets, and hissing in the hearth, and somebody who isn't Juni is saying *don't stop, don't stop, don't stop.*
juni.soft: I'm not going to. I've got you. Let it go over.
> wait 900
> flash #ffd9b0
: She lets it go over.
> wait 1200
: Juni holds on to her all the way through, with her face in that wet neck, and shakes every bit as hard, and nobody's so much as touched her.
: There's about a cupful left in the bath. The fire says *hsss*.
juni.warm: Well. You're clean.
ami.laugh: I've never been less clean in my life.
> cool
: The floor's wet till Friday.
> fade in 900

# ev_tart
> set ev_tart tired
> card pear
> place juni 8 8 right
> place ami 10 8 left
: One strawberry tart. Two forks, because one of them has standards.
ami: Close your eyes.
juni: Why?
ami.warm: I want to see if you can tell which of us is eating.
: Juni closes her eyes. Butter, and sugar, and sharp red summer. She'd swear it was in her own mouth.
juni.look: That's me. No... that's you.
ami: And that?
juni: You.
ami: And that?
: That isn't strawberry.
: It's a bit like strawberry.
juni.shy: ...I'm going to need you to do that one again.
: Ami does it again. She's got jam on her thumb, and she draws it slowly along Juni's collarbone, and then goes after it.
juni.shy: You've missed a bit. There's some gone down...
> hot
ami.warm: I saw. I'm getting to it.
> fade out 900 candle
: She isn't, though. She's stopped. She's got her chin on her fist, and she's looking at the plate, and choosing.
juni.shy: What are you doing?
ami.warm: There's half a tart left. I want to do it justice.
juni.shy: It's *you* that's meant to have standards.
ami.warm: I've put down my fork, haven't I?
: It's cold, when it lands. It's just below the hollow of her throat. Then it's warm, because Ami is. Juni had kept her eyes shut this whole time, out of fairness. She keeps them shut now because she's afraid that she'd miss something.
> wait 600
juni.shy: Where's the next one going?
ami.soft: Guess.
: She guesses. She's wrong. She guesses again, a bit hopefully, and she's told that's greedy.
: The buckles get undone, for the sake of the overalls. It would be a shame to stain them. Ami is very concerned about the overalls. She folds them. She takes the time to *fold* them.
juni.cross: Ami. If you don't leave that laundry alone...
> wait 500
: Then she's back, and it's a sticky business. She follows it down between Juni's breasts, and over the soft part of her belly, and she's extremely thorough. Whenever Juni's breath goes in and doesn't come out, she stays there until it does.
: And every bit of it comes back down the thread. It's jam, and salt, and clean skin, and how very much Ami likes it here. Juni's never been sure about that belly. She's being told about it now, at some length, by somebody who can't lie to her.
> wait 700
juni.soft: ...You really think that.
ami.soft: I've thought it for ages. Lie back.
: The jam's been gone for some time before either of them mentions it.
juni.shy: There's no... there can't be any jam down there.
ami.warm: You can't be sure until you've looked.
: Juni holds on to the edge of the table, and looks at the ceiling, and tries to remember what ceilings are called. Ami eats like somebody with the whole night and no other appointments.
juni.shy: You're... are you going *slower?*
ami.warm: It's the last piece. I always go slower on the last piece.
> wait 700
: She can taste strawberries. She can taste what Ami tastes. There isn't any inside or outside to it now. There's only sweet, and more, and *nearly*, and a hand that comes up from somewhere and folds itself into hers.
> wait 900
> flash #ffc0b0
: It goes off behind her eyes like a whole summer at once.
> wait 1300
: When she can see again she's flat on her back on the table, with a fork under one shoulder, and Ami's chin on her stomach. Ami looks like a cat that's found out where they keep the dairy.
juni.shy: Was that me, or was that you?
ami.laugh: Yes.
> cool
[!spice] > fade out 900 candle
: They have the rest of the tart for breakfast. There's a handprint in it.
> fade in 900
> card off

# ev_dream
> set ev_dream tired
> place juni 9 7 down
> place ami 10 7 down
> fade out 900 candle
: Juni wakes in the dark with her heart going like a rabbit's. It isn't her heart.
juni.soft: Ami. Ami, love. You're here. You're all right.
ami.sad: I was... we were camped, and I woke up, and everybody had gone on. There were just the marks on the ground.
> see oneboot
: She's sitting right on the edge. She's got one boot on.
? Hold on to her => hold
? Put on the other boot, and go with her => boot
= hold
+ > set c_hold
juni.soft: You can go, if you need to go. I'll keep the bed warm. But I'm not the one who leaves, Ami. I'm a tree person. I'm famous for it.
: After a while the boot comes off. It makes a small, definite sound on the floor.
> go on
= boot
+ > set c_boot
: Juni doesn't say anything. She finds her own boots. They walk right round the orchard, in their nightshirts, at three in the morning, hand in hand, and wake up the hens.
ami.look: You didn't ask where we were going.
juni.warm: We were going home, daft thing. We just took the long way.
> go on
= on
ami.soft: Say it again. The first bit.
juni.soft: You're here. You're all right.
: She says it until they're both asleep, and possibly afterwards.
> fade in 900

# ev_ribbon
> set ev_ribbon ev_all tired
> place juni 6 8 right
> place ami 8 8 left
> card lanterns
: There's a birthday, in the end. Ami has never told anybody when hers is, so Juni picks one. It's today. It's got lanterns.
ami.shy: It's not really my...
juni.warm: It is now. Close your eyes. Hold out your hand.
> see key
: It's a key. It's an old iron key, on a ribbon. It's rather heavy.
ami.look: ...That door doesn't lock.
juni.shy: No. I thought you'd just like to have it.
: Ami looks at the key for a long time. She has never owned a door.
: And then what comes across the thread isn't a thought, or a word, or anything with an edge on it. It's just all of it, at once, like a hillside in the sun. Juni has to sit down.
juni.soft: ...I love you too.
ami.shock: I didn't *say* anything!
juni.soft: You were very loud.
> card off

# hen2
> see proudhen
: This hen is standing in the middle of the road, as if there were a toll.
[!met] > end
ami: I'll do it. I'm good with animals.
> sound goblin 0.2
ami.cross: *Ow!*
juni.cross: Ow!
> give egg 1
> set hen2

# hen3
> see gardenhen
: The third hen has moved into somebody's garden, and appears to have been accepted by the family.
juni.cross: Home, madam. *Now*.
> give egg 1
> set hen3

# hs3
> see heartseed
: Behind the pond, a blue flower. Under it, a seed that beats.
> heartseed
> set hs3
# hs4
> see heartseed
: A blue flower among the ordinary ones, hoping not to be noticed. Its seed is warm.
> heartseed
> set hs4
# hs5
> see heartseed
: It's growing out of a crack in the cellar floor, in the dark, blue as anything.
> heartseed
> set hs5
# hs6
> see heartseed
: On the wet edge of the Mere, where nobody would walk, one blue flower and its slow small heart.
> heartseed
> set hs6
# hs7
> see heartseed
: Down here there's no sun at all. It's flowering anyway.
> heartseed
> set hs7
# hs8
> see heartseed
: Everything in Old Row died, except this.
> heartseed
> set hs8

# stone3
> see wolfthree
: The third wolf. This one is lying down. Somebody has carved, very small, underneath, *Stay.*
[met] : Ami reads it twice.
> set stone3
[stone1 stone2 stone3] > then stones

# nan1
[freed !d_done !nanend] nan: There they are. Did you ask for it back?
[freed !d_done !nanend] ami.shock: How did you know?
[freed !d_done !nanend] nan: You're holding hands, dear. You've been holding hands since the gate.
[freed !d_done !nanend] > set nanend
[slept !flowerquest] nan: Shh. Come over here. Dorrit's not to hear this.
[slept !flowerquest] juni.look: Hear what?
[slept !flowerquest] nan: It's forty-one years on Sunday. The day we met, I had a pink flower off the trees in Old Row, behind my ear. There's not been one there since the place died. I'd so like to have one. Just to see her face.
[slept !flowerquest] ami.soft: We'll look.
[slept !flowerquest] nan: It's west off the Mill Road. Mind yourselves. Somebody's still working there.
[slept !flowerquest] > set flowerquest
[slept !flowerquest] > end
[nanflower !nandone] : Juni gives her the flower, under the table, like a spy.
[nanflower !nandone] nan: *Oh*. Oh, that's it. That's the very pink.
[nanflower !nandone] : She puts it behind her ear. Across the room, Dorrit looks up in the middle of a sentence, and doesn't finish it.
[nanflower !nandone] dorrit: ...It *was* a Tuesday.
[nanflower !nandone] nan: It was a Thursday, love. You were right all along.
[nanflower !nandone] > wait 500
[nanflower !nandone] : They seem to have forgotten there's anybody else in the room.
[nanflower !nandone] > coins 60
[nanflower !nandone] > heartseed
[nanflower !nandone] > set nandone
[nandone fullmoon !shown] nan: I'm judging today, dears, so I can't talk to you. It wouldn't be right. Is it a big one?
[nandone fullmoon !shown] > end
[nandone shown fair_won] nan: I'd have given it to you anyway. No, I wouldn't. But I was very glad when I didn't have to.
[nandone shown fair_won] > end
[nandone shown !fair_won] nan: It was a very nice try, dears. I went back and looked at it twice.
[nandone shown !fair_won] > end
[nandone] nan: She's had that same silly smile on ever since.
[nandone] > end
nan: Old Row. West off the Mill Road. A pink one, mind.

# dorrit1
[nandone fullmoon !shown] dorrit: She's been up since five, practising her face. You're not to be able to tell, by the face. I can always tell.
[nandone fullmoon !shown] > end
[nandone shown fair_won] dorrit: So you won. She was hoping you would. I had to look at the ceiling the whole time.
[nandone shown fair_won] > end
[nandone shown !fair_won] dorrit: She felt dreadful about yours. She'll be nice to you for a week. I'd ask for a cake.
[nandone shown !fair_won] > end
[nandone] dorrit: Forty-one years. D'you want to know the secret?
[nandone] juni.warm: Yes!
[nandone] dorrit: Be wrong about the small things. Take it in turns.
[nandone] > end
dorrit: She's up to something. She's gone quiet. I haven't had a decent argument since breakfast.

# nanflower
> see pinkflower
: One pink flower, right at the end of the row, on a branch that was dead last week.
juni.soft: Forty-one years. And it's exactly the pink she said.
> set nanflower

# or_grave
[!won_gard] > note
[!won_gard] : *Ezra Marl, who planted all this.* The earth in front of it has been dug, over and over. It was dug this morning.
[won_gard] > see shoot
[won_gard] : *Ezra Marl, who planted all this.* The earth in front of it has had time to settle. There's a green shoot in it, as long as a finger.

# gard0
: An old man made of cold light is digging a hole. When he has finished it he looks at it, and starts another.
ghost: They only want water. They only want a bit of water.
juni.sad: They've gone, Mr Marl. They've been gone a long while.
ghost: You're standing on my seedlings!
> fight gardener
> set won_gard
juni.grave: Give me the spade. Go on. I'll do this one.
: Juni digs. Ami goes to the ditch and back, eleven times, with her hands. And Juni takes a cutting out of her own hair, pear blossom, two days old, and puts it in.
> anim juni spellcast 6
> burst juni leaf
> burst juni petal
> wait 500
ghost: ...Look at that. Look at that, now. She's taken.
: He puts his hands in the small of his back, like anybody at the end of a day. Then there's only the light, and all down Old Row, one after another, the trees come out.
> heartseed
> xp 40

# or_chest
> see tools
: Tools, oiled and wrapped by somebody who meant to come back after lunch.
> coins 45
> give s_grapes 3
> set or_chest

# alpha0
> look 17 10
> see whitewolf
: She's white, or she was. She's the size of a pony. Black water runs out of her eyes.
ami.soft: Hello, my lady. I'm not going to hurt you. I'm going to hurt what's in you.
> fight alpha
> set won_alpha
> anim ami sit 6
: It takes the whole evening. Ami sits with that great head in her lap, and Juni fetches water, and holds the lantern, and hums.
> see wolfsings
: Then the wolf sneezes. She looks up at the hill, and opens her throat, and sings.
: From all the way across the valley, late, and a bit out of tune, and overjoyed, the others answer.
ami.soft: They were never late. They were waiting for her.
> idle ami
> xp 40

# alpha1
: She puts her nose in Ami's hand. Then, after thinking about it, in Juni's.
juni.laugh: I've been approved.

# ho_chest
> see shoes
: Things wolves have stolen, and then felt bad about. Mostly shoes.
> coins 40
> give honey 2
> set ho_chest

# letters1
> set gotletters
juni.shock: There's something stuck down behind the root. Hold on. It's post!
> give letters 1

`;
