export default String.raw`
# n_start
> set n_start
> move ami 14 33
> move juni 14 34
> face ami tam
> face tam ami
tam: It didn't come up.
ami.grave: No.
tam: We howled anyway. It felt stupid. It's like knocking at a house when you can see they're out.
> see sadwolves
: All round the fire the wolves are lying with their chins on the ground. The biggest one looks at Ami, and looks at the sky, and sighs through his nose.
+ : Only Nettle has got up. She got up when Ami did. She isn't singing, but she's up.
juni.worry: How long has it been dark?
tam: Nineteen hours. The one before was sixteen. It's the moon that pulls the night along behind it, you see. With nothing to pull it, it just sits there.
> wait 500
: Juni reaches along the thread, the way she does forty times a day without noticing. It's still there. It's still tied. But there's nothing coming down it. It's like putting your ear to a shell and hearing a shell.
> emote juni !
juni.worry: Ami. What are you feeling?
ami.dry: Fine. Why?
juni.worry: I don't know if that's true.
> wait 700
: Ami puts a hand to her own chest.
ami.worry: I can't hear you.
tam: Hear what?
ami.look: She hums. All the time. On the inside. It's really annoying.
: It's the first time in the best part of a year that either of them has been alone in there. It's very tidy. Neither of them likes it at all.
tam: There's one light. Up on Lantern Fell, by the old observatory. It's the wrong colour for a fire. It's the right colour, if you see what I mean.
juni.grave: Somebody's got it indoors.
ami.grave: Then we'll go and knock.
> goal hills 42 30 Take the old sheep road, east of the camp

# n_road
> goal fell 12 47 Climb Lantern Fell. Look for the first lamp
> goto fell 3 57 right
[!n_road] > set n_road
[!n_road] > title Lantern Fell | The longest night so far
[!n_road] juni.worry: Say something every now and then. So I know you're there.
[!n_road] ami.soft: You're holding my hand.
[!n_road] juni.worry: Say something anyway.

# n_toodark
> see soliddark
: Beyond this the dark is solid. You could lean on it. It leans back.
[!n_l1] ami.grave: Not without a light. Let's find that lamp.
[n_l1 !n_l2] ami.look: Not without a light. There must be more lamps than one.
[n_l2] ami.grave: Not without a light. There's one lamp we haven't done.

# n_lit
: It burns without any oil. It's warm on your face, like somebody being honest with you.

# n_lamp1
> move juni 11 47
> move ami 13 47
> face juni ami
> face ami juni
> see deadlamp
: A lamp on a post, as old as the hill. There's no oil in it and no wick. There's a brass plate. *FOR TRAVELLERS. BURNS ON ANYTHING TRUE.*
ami.dry: That's not how lamps work.
juni.laugh: Two and two is four!
> set n_try
: The lamp gives a small, embarrassed glow, and goes out.
> unset n_try
ami.dry: I think it wants something that costs a bit more.
> wait 500
? I miss you, and you're standing right there. => miss
? I hate the dark. I always have. => dark
= miss
+ > set c_miss
juni.sad: I miss you. You're standing right there, and I miss you. I'd got used to knowing. Now I look at you and you've just got a face on, like everybody else.
> go lit1
= dark
+ > set c_dark
juni.sad: I hate the dark. I sleep with the shutters open, and I tell people it's for the air. When you're up a hill at night I leave a lamp in the window. That's not for you. It's for me.
juni.sad: And I can't tell what you think about that. You've just got a face on, like everybody else.
= lit1
> set n_l1
> flash #ffe6a8
> sound chest 0.5
> see litlamp
: The lamp comes on all at once, tall and gold, and the dark gets off the path.
> wait 500
ami.worry: What face have I got on?
juni.look: The one you do for strangers.
: Ami thinks about that. Then she takes Juni's hand, and puts it flat against her own ribs, under the coat, where it's going very fast.
ami.soft: That one's not on my face.
> emote juni heart
[!n_l2] > goal fell 30 32 Climb to the second lamp

# n_wolves0
> look 24 36
> see lostwolf
: There's something on the path, going round and round. It's a wolf. It isn't one of Tam's. It looks up, and opens its mouth, and there's nothing there to sing to.
ami.worry: Oh, you poor thing. Come here. No. No, don't...
> fight n_wolves
> set n_wolved
> look off
: They don't run off. They lie down just outside the light, in a row, and wait to be told it's tomorrow.

# n_early
[!n_l1] : A dead lamp. It has the look of something that's waiting its turn.
[!n_l1] ami.dry: There was one lower down. We walked straight past it.
[!n_l1] > end
[!n_l2] ami.dry: There's one before this. By the hut.
[!n_l2] > end
juni.worry: I can't feel my knees. I can't feel yours, either.
ami.grave: There's a hut back there, with a chimney. Sleep first. Then this.

# n_lamp2
> move juni 29 32
> move ami 31 32
> face juni ami
> face ami juni
juni: Your turn.
ami.dry: The sky's up.
: Nothing. If a lamp could fold its arms, this one would.
ami.shy: I like your hair.
: A flicker.
juni.warm: It believes you. It just thinks you can do better.
> wait 500
? There were nights I nearly left. => left
? I practise saying your name. => name
= left
> set n_gate
ami.look: There were nights I nearly left. In the spring. Four of them. I got as far as the gate, and I stood there with my boots on.
juni.soft: I know.
ami.shock: You were asleep.
juni.soft: I was not asleep.
> wait 600
juni.look: What did you do, at the gate?
ami.shy: I oiled the hinge. So it wouldn't wake you when I came back in.
> go lit2
= name
ami.shy: I practise saying your name. Up the hill, when there's nobody about. I say it different ways. Cross. Bored. As if I were asking you to pass the salt.
juni.soft: What for?
ami.shy: So it'll come out ordinary. It never comes out ordinary. The sheep have started looking round when I say it.
= lit2
> set n_l2
> flash #ffe6a8
> sound chest 0.5
: The lamp goes up like a struck match. Juni has to look at something else for a bit. She picks the lamp.
[n_gate] juni.warm: That gate used to squeak.
[!n_gate] juni.laugh: So *that's* what's wrong with the sheep.
> wait 500
> see foldhut
: Now there's light enough to see a hut, with a turf roof, and sheep all round it like spilled milk. It's got a door. It's got a chimney. They've been climbing for eleven hours.
> goal fell 35 29 Rest at the shepherd's fold

# n_fold
> set n_slept
> fade out 700 candle
> note
: The shepherd has gone down to the village to find out what day it is. She's left a note. *Help yourselves. Mind the lamb.*
: There's a stove, and a shelf, and one bed.
juni: There's one bed.
ami.warm: There's always one bed. I think they're following us.
> see lambbed
: There's a lamb in it. They come to an arrangement with the lamb.
> card junicup
> fade in 900
> wait 500
: Then it's dark, and quiet, and they're lying nose to nose, and nothing's coming down the thread at all.
juni.look: I've only just thought. I've never done this without the answers.
ami.worry: Without what?
juni.look: I always know. When I touch you. I know if it's right before I've done it. Now I'd have to guess.
> wait 700
ami.warm: You could ask.
: It's very warm under the blanket. Outside, a sheep coughs.
juni.shy: May I put my hand here?
ami.soft: Yes.
juni.shy: And here?
ami.warm: Yes.
juni.worry: Is that nice, or are you being polite?
ami.dry: When have I ever been polite?
[!spice] : So Juni asks. She asks before everything. And Ami, who has never liked saying things, says them.
> hot
: So Juni asks. She asks about the collar, and about the buttons, one at a time. She does it in a whisper, with her mouth so close that the question and the thing itself are nearly the same.
juni.soft: This one?
ami.soft: Yes.
juni.soft: And this one?
ami.shy: They're all yes. It's a row of *yes*.
juni.warm: I'd rather have them one by one.
> wait 500
: She asks about the place below Ami's ear that she's been sure of for months, and finds out she's been half an inch out.
juni.shock: Why did you never *say*?
ami.shy: You were so pleased with yourself.
: It's strange without the thread. It's so quiet. Juni puts her hand flat on Ami's ribs, and there's a heart going under it like a rabbit's. She'd have known that, before. She'd never have had to find it.
> wait 600
juni.worry: You're nervous.
ami.shy: So are you. Your hands are cold.
juni.soft: Shall I warm them up?
ami.shy: ...I've got an idea where.
> fade out 1200 candle
: That's the first thing Ami's said without being asked. They both notice it. Then she says another one. It's a small one, into Juni's shoulder, and Juni has to ask her to say it again.
ami.shy: I said, not so careful.
> wait 600
: So Juni's a bit less careful. She listens with everything she's got: her hands, and her mouth, and the side of her face. A breath that stops means one thing. A breath that catches means quite another. She'd had the answers given to her, all this time, and never learned to read.
juni.soft: Is that...?
ami.shy: Yes. Yes. Juni. You don't have to ask about every...
juni.warm: Shall I stop asking?
> wait 900
ami.shy: No.
: She goes on asking. She asks lower down. It takes Ami longer to answer each time, and the answers aren't words so much. Then Ami gets a hand in her hair, and starts asking *her*.
ami.soft: Here? Do you like... is that it? Don't nod. I can't see you nod.
juni.shy: *Yes*. That's it. That's...
: They find a way to move that suits them both, with their foreheads together, in the dark. It's slow, because neither one knows how close the other is. All they can do is tell each other.
> wait 600
juni.shy: Are you...?
ami.shy: Nearly. You?
juni.shy: Nearly. Wait for me.
ami.soft: I'm waiting. I'm *waiting*. Hurry up.
> wait 1000
juni.soft: May I...
ami.soft: *Yes.*
> flash #ffd9b0
> wait 1200
: And there isn't any thread, and nobody could have told you which of them it was that got there first. They both thought it was the other one.
: It turns out Ami has a great many words, when somebody goes looking for them. She's used most of them. She's used some of them twice.
juni.warm: Was that nice? Or were you being polite?
> cool
[!spice] > fade out 1200 candle
: The lamb leaves in disgust.
> wait 1200
> card off
> heal
> give honeycake 2
> place juni 34 30 down
> place ami 36 30 down
> fade in 1200
: They sleep. When they wake up it's still dark. But there's tea in the pot, and neither of them has the face on.
ami.warm: Good morning, for the sake of argument.
> goal fell 15 20 Find the third lamp, higher up

# n_scraps0
: The light from the second lamp gives out about here. Something's been waiting just past the edge of it, and it isn't sheep.
juni.shock: Ami. The dark's got *hands*.
ami.grave: Stay close.
juni.dry: I'm tied to you.
ami.grave: Closer than that.
> fight n_scraps
> set n_scrapped
: It comes apart like wet paper, and each bit goes and sulks under a rock.
ami.warm: You can let go now.
juni.warm: No, I don't think so.

# n_lamp3
> move juni 14 20
> move ami 16 20
> face juni ami
> face ami juni
> see observatory
: The last one. Past it there's a round roof against the sky, with a slot in it, and moonlight coming out of the slot in one straight line, like light under a door.
juni: Together?
ami.look: What's true for both of us?
> wait 600
: They think. It takes a while. It isn't that there's nothing. It's that they each keep looking at the other one, and getting distracted.
juni.look: The thread's not telling me anything.
ami.look: No.
juni.worry: I've got no idea what you're thinking. You could be thinking anything. There's nothing making me feel how you feel.
> wait 500
ami.soft: And?
juni.soft: And it's just the same. I checked. I've been checking all the way up. It's exactly the same.
> wait 800
: Ami opens her mouth, and shuts it. Then she says it as if it's been got out of her with pliers.
ami.look: I thought it might be the thread. All year. I thought, what if it's only the thread?
juni.worry: And is it?
ami.soft: No. It's you. I'm afraid it's just you.
> set n_l3
> flash #fff0c8
> shake 0.4
> sound chest 0.6
> see threelamps
: All three lamps go up together, all the way down the hill, and the dark falls back on both sides like a curtain.
> burst juni gold
> burst ami gold
: They stand there and look at each other, extremely well lit.
juni.warm: You could've said that in the spring.
[n_gate] ami.warm: I was oiling a gate.
[!n_gate] ami.warm: I was practising. On sheep.
> goal watch 13 9 The way is lit. Go up to the observatory and find who has the moon

# n_brass0
> look 13 16
> see clocks
: A big round room, full of clocks. Every one has been stopped, by hand. Something under the desk hasn't been told. It ticks, and gets up.
> fight n_brass
> set n_brassed
> look off
ottoline: Mind the carpet!
> goal watch 13 9 Speak to the woman at the far end

# n_shut
> see littledoor
: A little door. Moonlight comes out all round the edges. The old woman has moved in front of it, without seeming to.

# n_otto
> set n_otto
> move juni 12 11
> move ami 14 11
> face juni ottoline
> face ami ottoline
ottoline: You'll have come about the moon.
juni.worry: Yes. Hello. Is it... have you got it?
ottoline: I have a receipt.
: She has, too. She holds it out. Her hand's shaking, and she looks at the hand as though it belongs to somebody she'd like a word with.
ami.grave: The wolves won't get up. There's a tide stuck halfway up a beach.
ottoline: I'm aware of what the moon does, young woman. I've watched it for sixty-one years. I know every mark on it. I should think I've earned a week.
juni.soft: A week of what?
> wait 700
: Ottoline doesn't answer. She looks at the little door. Only for a moment.
ottoline: What do you suppose they said to me, the pair of you, when I was seventeen, and I told them I'd be happy looking at something I could never get any closer to?
ami.look: What?
ottoline: They said I'd grow out of it.
: She takes hold of a brass wheel, taller than she is, and leans on it.
ottoline: I'm sorry. I really am. You seem very nice.
> see telescope
: Overhead, the great telescope swings round, and looks down.
> shake 0.6
> hide ottoline
> fight n_lens
> show ottoline
> set n_lens
> flash #dfe6ff
> see crackedlens
: The lens cracks from side to side. In the quiet afterwards, somebody coughs. It isn't any of them. It's behind the little door.
> wait 600
ottoline: Don't. Please. You'll wake her.
> goal dome 10 13 Go through the little door, under the dome

# n_log
> note
: *Night 1. Dr Pym says she will go with the moon. "When it sets," he says. He thinks that is a gentle way to put it.*
> note
: *Night 8. It will be full, and then it will set. Went to a market.*
> note
: *Night 9. She breathes. It does not set. I have moved the chair closer.*
[!n_logged] > set n_logged
[!n_logged] > see marks
[!n_logged] : After that there aren't any words, just a little mark for every breath. There are pages and pages of them.

# n_dome
> spawn bess 10 8 down
> spawn ottoline 8 10 right
> move juni 9 14
> move ami 11 14
> look 11 10
> face juni up
> face ami up
> see moonbath
: There's a bed under the open roof. There's a tin bath next to it, with a sheet over it, and the sheet is shining.
: In the bed there's an old, old woman, with her hair brushed. She's asleep. She's been asleep for eleven nights. Somebody's put a fresh flower on each side.
ottoline: This is Bess. She's my wife. She's ninety-one.
> wait 600
ottoline: They told me she'd go when the moon went down. So I thought, well. I'll see about that.
> wait 900
: Nobody says anything. In the bath, very faintly, the moon goes round.
juni.sad: Oh, Ottoline.
ottoline: She isn't in pain. I asked. It isn't doing anybody any harm.
ami.soft: It is, though.
ottoline: Yes. I know it is.
> wait 500
: Ami goes over, and crouches down by the chair. She doesn't take Ottoline's hand. She puts her own hand where it could be taken.
ami.look: I used to leave before people woke up. I thought that was the kind way to do it. I was wrong. I left about forty people standing at doors.
ami.soft: You've done the other thing. You've shut the door, and you're standing against it. I don't blame you. But she can't say it with the door shut.
ottoline: Say what?
> wait 700
ami.soft: Whatever she says, when she's going out.
> wait 900
: Ottoline takes the hand. She holds on to it extremely hard. And with the other one, she gets hold of the corner of the sheet.
> shake 0.7
> sound rumble 0.5
: That's when the dark in the corner stands up.
> spawn longnight 14 12 left
longnight: No.
> face juni longnight
> face ami longnight
longnight: You asked me to stay. Nobody asks me to stay. They all lie there and wish I was over.
ottoline: I only meant...
longnight: I like it here.
> fight n_last
> unspawn longnight
> flash #e8eeff
: It doesn't die. It's only a night. It gets smaller, until it's about the size it ought to be, and it stands there with its hands hanging down.
juni.soft: You were a lovely one. You were. There was a hut, and a lamb.
ami.warm: Best one I've had.
juni.soft: But you've got to go home, so there can be another.
: The night thinks about it. Then it goes out by the roof, quietly, like somebody leaving a party who's been told they were good company.
> wait 700
> emote bess !
bess: Otty.
> wait 700
ottoline: I'm here.
bess: You've got the *moon* in the *bath*.
> wait 900
ottoline: ...Yes.
bess: I've been lying here for eleven nights, listening to you not say it. You daft woman. Take the sheet off.
ottoline: If I take it off, it'll go up. And if it goes up, it'll come down.
bess: That's what it's for! Who told me that? Who stood on this roof in her father's trousers, and told me it goes away every single month, and nobody's ever once had to ask for it back?
> wait 900
ottoline: I did.
bess: I thought, I'll have that one. She's a fool about the moon. She'll never notice I can't cook.
> wait 600
: Ottoline laughs. It comes out all wrong. She takes hold of the sheet, and Bess puts a hand over hers, and they do it together.
> flash #ffffff
> set n_moon
> set n_done
> sound faerie 0.6
> fade out 1400
> unspawn bess ottoline
> goto leads 13 18 up dark
> then n_leads

# n_leads
> party juni ami
> music road
> title Moonrise | The roof of the world
> place juni 12 17 up
> place ami 14 17 up
> spawn bess 15 15 up
> spawn ottoline 16 15 up
> look 13 12
> fade in 1600
> see moonrise
: It goes up like something let go of under water. All down the hill, sixty wolves say the same word at once.
> wait 1200
: They've carried Bess out in her blankets. She's in the good chair, with her head on Ottoline's shoulder.
bess: There. Look at that. Was that so hard?
ottoline: Yes.
bess: I know, love. How long have we got?
ottoline: It sets at ten to seven.
bess: That's ages.
> wait 900
: Juni and Ami go and look at the other side of the sky for a while.
> move juni 11 19
> move ami 13 19
> look 12 18
> face juni ami
> face ami juni
> wait 700
ami.soft: Juni. Look at the thread.
: It's coming back. It's like blood into a foot that's gone to sleep. There's the hum. And there's the other thing, under the hum, enormous, the same as it was in the dark. They both get it at once, and they both have to hold on to something, and what there is to hold on to is each other.
> wait 900
> see undone
: Then, very gently, like a bow on a parcel, the thread comes undone.
> twine off
> sound faerie 0.4
> emote juni !
> emote ami !
> wait 1200
: It lies on the grass between them. It's only a bit of red thread. Neither of them has moved.
juni.look: It's the longest night. That's how long we said.
ami.dry: It was the longest night by miles.
juni.shy: So I've got to ask you. I said I would.
> wait 700
: She's got a whole speech. She's been working on it since the summer. It had a bit about the plaster.
juni.soft: Stay...
> wait 1100
: And Ami doesn't say anything funny. She doesn't look at the path. She stands there, with her hands open, and for the first time in her whole life she waits for the end of the sentence.
> wait 900
juni.soft: Stay with me. Not because of a thread. Go up all the hills you like, and come home and tell me about them. Have the side of the bed by the door. I don't want you to promise you won't go. I just want to be where you come back to.
> wait 1100
ami.soft: Is that the end of it?
juni.shy: There was some more, about the plaster.
ami.soft: Ask me the rest at breakfast.
> wait 600
ami.warm: Yes.
> card lanterns
> music camp
: There's no thread. There isn't anything to tell either of them what the other one feels. It couldn't matter less.
> burst juni gold
> burst ami moon
> wait 1400
> card off
: After a while Ami bends down and picks it up off the grass. She turns it over. She holds one end out.
ami.soft: Do you want it back?
juni.soft: Do you?
ami.shy: I miss the humming.
> see redbow
: So they tie it again. It takes two hands, one of each. Ami does a knot that would hold a horse. Juni undoes it, and does a bow.
juni.soft: So that you can.
ami.warm: I know I can. That's why I won't.
> twine on
> emote juni heart
> emote ami heart
> set n_asked
> heartseed
> heartseed
> heartseed
> xp 90
> wait 700
: At ten to seven the moon goes down behind the sea, on time, as it always has. Bess goes with it. She'd just said something, and Ottoline was laughing.
> wait 1600
> see sunrise
: And at seven, because that's what comes after, the sun comes up.
> wait 900
> fade out 1400
> unspawn bess ottoline
> look off
> goto farmhouse 7 8 up dark
> then n_home

# n_home
> music camp
> place juni 5 8 right
> place ami 9 8 left
> fade in 1200
: They stay a week on the fell. There's a good deal of washing-up, and a great many casseroles. Ottoline comes down as far as the gate with them.
: *I shall see her tonight,* she says. *About nine. A little to the left of where she was.* She's got her father's trousers on.
> wait 900
> see onemark
: Home. Ami gets the charcoal, and looks for the place on the wall.
ami: I need to start a new row.
juni.warm: You've got the whole wall.
+ [c_miss] juni.look: You've got a face on.
+ [c_miss] ami.worry: What face?
+ [c_miss] juni.soft: The same one. I know what's behind it now, that's all.
+ [c_dark] ami.look: I've put a lamp in the window. That's not for you. It's for me.
+ [c_dark] juni.soft: I know who it's for.
> spawn bram 7 10 up
bram: Only me! Now, I don't want to worry anybody. But it's about that hen.
juni.worry: Which hen?
bram: The cross one. She's been sitting on the same egg right through that long night. She won't shift. And it's got very big. And I don't think it's one of hers.
> wait 500
ami.worry: Why not?
bram: It's purring.
> emote juni ?
> emote ami !
> unspawn bram
> set n_egg
> goal none
> title The Long Night | The end of the fourth adventure
: *What's in the egg? That's the next story. Until then the moon's back, the Vale's awake, and there are two new evenings by the hearth.*
> backup

# n_otto2
[!n_o1 !t_ott] ottoline: She left me a list. *Eat something. Mend the lens. Get a cat.* It's in order of importance, she says, but she's put them all as number one.
[!n_o1 !t_ott] ami: Did you get a cat?
[!n_o1 !t_ott] ottoline: A cat has been discussed.
[!n_o1 !t_ott] > set n_o1
[!n_o1 !t_ott] > end
[t_ott] ottoline: Cat's asleep in the eyepiece. I've been looking at the same whisker since Tuesday. I've made notes.
[t_ott] > end
ottoline: It's up at nine tonight. You're welcome to come and look. I've got a new lens, and too many biscuits.

# n_bed_after
: It's made, with the corners tucked in. There are two dents in it. The bath's been put back where a bath should go.

# n_leads_after
[!n_sat] > set n_sat
[!n_sat] : They sit down in the grass, with their shoulders touching. The moon's enormous. It has the look of something that's been in a bath.
[!n_sat] ami.warm: You had something to say about plaster.
[!n_sat] juni.shy: I'm still working on it.
[!n_sat] : Ami moves over, so there's no gap. There wasn't much of one before.
[!n_sat] > heal
[!n_sat] > end
: It's a good place to look up from.
> heal

# n_chest1
> see sheptin
: A shepherd's tin. String, a whistle, and some money wrapped in a sock.
> coins 110
> give tonic 2
> set n_chest1
# n_chest2
> note
: *For whoever's up here in the dark.* It's a flask, and it's still warm. That seems unlikely, but they're not going to argue.
> give cider 3
> give honeycake 1
> set n_chest2
# n_seed
> see heartseed
: One blue flower, wide open, waiting for a moon. Juni tells it to be patient. It drops something into her palm.
> heartseed
> set n_seed
# n_stone
: A wolf stone, worn smooth. The old ones say you should tell it where you're going. *Up,* Ami tells it. *With her.*

# ev_bow
> set ev_bow tired
> place juni 6 8 right
> place ami 8 8 left
> card amicup
: The bow comes undone when they're not careful. It came undone on Tuesday, over the washing-up. It came undone twice last night.
juni.warm: I could do you a proper knot.
ami.soft: No. I like doing it up again.
: She does it at the table, slowly, with her head bent. She winds the end round Juni's wrist, and then a bit further, and then she seems to lose her place.
juni.shy: That's not where it goes.
ami.warm: Isn't it? You'd better show me.
juni.shy: It goes round there. And under. And then you have to... Ami. That's my button.
ami.dry: So it is.
> fade out 1000 candle
> hot
: The thread's as fine as a hair, and warm, and it goes where it's put. Ami puts it round both of Juni's wrists, and over the top of the bedpost, and ties it in a bow.
ami.soft: One pull and it's undone. You know that?
juni.warm: I know that. Why d'you think I'm not pulling?
> wait 500
: Ami sits back on her heels to look at it. Then she goes on looking. She's got all night, and a woman with no hands to hurry her.
juni.shy: Well?
ami.warm: I'm thinking where to start.
juni.shy: You could start *anywhere*.
ami.warm: That's what makes it hard.
: She starts with the ends of her hair. She lets it down over Juni's face, and draws it along her throat, and all the way down to her feet, and back. She doesn't touch her with anything else. The bedpost creaks.
> wait 600
juni.shy: That's not fair. That's not even *you*.
ami.soft: You want me?
juni.shy: You know I do. It's going all down the thread. It must be deafening.
ami.soft: I like it better when you say.
: So Juni says. For that she gets a kiss, a long one, that goes on until she's straining up after it. Then it's gone, and there's cool air where it was.
> wait 500
: Ami goes down her with her mouth, and stops, and goes back up to be kissed, and starts again. Every time she gets a little bit further before she turns round. Juni could draw a map of it. She knows precisely how far there is left to go.
juni.shy: Ami. If you go back up there *once more*...
ami.warm: You'll what?
: She looks at the bow. They both do. It's right there by her fingers. It'd only take one.
> wait 900
juni.shy: ...I'll wait.
: That undoes Ami far worse than any pulling would. She has to put her face down on that soft belly for a moment, and breathe.
ami.soft: You're a wonder. You know that? I'm going to be so good to you.
> wait 600
: This time she doesn't go back up.
: It's a strange thing, to have nothing to hold on with. Juni's always got something in her hands: a crate, or a spade, or somebody else's trouble. All she can do now is lie there and be loved, and there's nowhere to put it.
: So it fills her. It goes on filling her, slowly, right out to the ends of her tied hands. She thinks that must be all of it, and there's more. She'd no idea that there was so much *room*.
> wait 700
juni.shy: I can't... I haven't got anywhere to...
ami.soft: Let it, then. I'm here. Just let it.
> wait 1000
> flash #ffd9b0
: It all goes up like a lamp.
> wait 1300
: She says thank you. Out loud. She's furious about it later.
: The bow held. It's Ami who pulls the end, and rubs her wrists for her, and kisses both of them where the thread was. Then she holds out her own.
ami.shy: Now me. Do it up properly.
juni.warm: I *offered* you a proper knot.
> cool
: It's a long piece of thread. There's no telling where it'll have got to by the morning.
> fade in 900
> card off

# ev_egg
> set ev_egg tired
> place juni 6 8 right
> place ami 8 8 left
> see egg
: They've put it in the log basket, by the fire, with a hot brick. The hen has come too. She's made it clear that she's in charge.
juni: What do you think it is?
ami.dry: Big.
: It purrs. They both put a hand on it. It's warm, and there's something in there turning over, like somebody getting comfortable.
> wait 600
juni.soft: It likes your voice.
ami.shy: It does not.
juni.warm: Say something to it.
ami.shy: ...Hello, egg.
: It purrs so hard that the poker falls over.
> emote ami heart
juni.laugh: Oh, no. Look at your face.
ami.dry: I haven't got a face.
: Down the thread there comes something new. It's very large, and quite frightened, and it's already thinking about blankets.
`;
