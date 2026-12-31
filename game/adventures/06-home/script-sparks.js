// A minute to themselves. mi_1 to mi_8, earned by fighting well together (content/sparks.js). They play wherever the two of them happen to be, so nothing here may count on a place.
// a: before they have kissed. b: after. From mi_4 on they always have.
export default String.raw`
# mi_1a
> set mi_1
> card junicup
: They've stopped for a minute. Juni's holding her left hand as if it belonged to somebody else.
ami.cross: What's that in your thumb? It's been going off like a bell since the last fight.
juni.dry: It's a splinter. It's nothing.
ami.cross: I can *feel* how much it's nothing. Give it here.
: Ami sits her down, and takes hold of her wrist, and bends over it with the point of the knife.
juni.worry: Should I look away?
ami.look: You should keep *still*.
: She's very gentle. She's so gentle that it takes a good deal longer than it needs to.
juni.shy: You've got quiet hands.
ami.dry: I take thorns out of wolves.
juni.dry: Do the wolves get this much breath on them?
> emote ami !
> wait 600
: Ami stops breathing altogether. The splinter comes out. Nobody lets go of anything.
? Say thank you => thanks
? Say it still hurts => hurts
= thanks
juni.soft: Thank you.
ami.look: It was annoying me.
juni.warm: I know. I could feel you being annoyed. It was ever so tender.
> go on
= hurts
juni.look: It still hurts.
ami.look: No it doesn't. I'd know.
juni.shy: ...No. You would, wouldn't you.
> go on
= on
: There are two hearts going, and they're both going much too fast for a splinter.
ami.shy: We should get on.
juni.shy: We should.
> wait 700
: It's quite some time before they do.
> card off

# mi_1b
> set mi_1
> card junicup
: They've stopped for a minute. Juni's got a splinter in her thumb, and Ami's got Juni's hand in her lap.
juni.worry: Is it out yet?
ami.look: Nearly. Keep still.
: She bends over it. She turns the wrist to the light. She's very gentle, and she isn't in any hurry.
> wait 600
juni.look: Ami. Is it out?
ami.dry: It's been out for five minutes.
juni.shy: Then what are you *doing?*
ami.warm: I'm being thorough.
: She kisses the thumb, where it was. Then she kisses the inside of the wrist, where it wasn't.
juni.shy: You've got as far as my elbow.
ami.dry: It might have travelled.
? Tell her it's gone to the other arm => other
? Look for one on her => hers
= other
juni.warm: I think there's one in the other arm.
ami.grave: That's very serious. I'd better start again from the fingers.
> go on
= hers
juni.warm: Hold on. You've got one as well. Just there, under your ear.
ami.shy: I haven't got a... oh.
: It takes Juni some time to be quite sure.
> go on
= on
: By the time they get up, neither of them could tell you which thumb it was.
> card off

# mi_2a
> set mi_2
> card amicup
: A girl by the road has just sold them four apples. She gave Ami six, and a wink.
juni.dry: She gave you two extra.
ami.look: I've got a hungry face.
juni.dry: I don't think it was your *hunger* she liked.
> emote ami !
: Something goes along the thread. It's small, and green, and it's got its elbows out.
ami.shock: What was *that?*
juni.shock: What was what?
ami.warm: You're jealous.
juni.cross: I'm *hungry!*
ami.dry: I know what hungry feels like. That was higher up.
? Deny everything => deny
? Eat the evidence => eat
= deny
juni.cross: I don't mind who winks at you. She can wink till her eye drops out.
> go on
= eat
: Juni takes one of the extra apples, and bites it in half, and looks Ami straight in the eye while she chews.
juni.dry: It's mealy.
> go on
= on
> wait 600
ami.look: I didn't wink back.
juni.look: I didn't ask.
ami.shy: No. I'm only saying. I wasn't looking at her. You'd got your sleeves rolled up.
> emote juni !
> wait 800
: Juni rolls her sleeves down. She goes about a hundred steps. She rolls them up again.
> card off

# mi_2b
> set mi_2
> card amicup
: A girl by the road has just sold them four apples. She gave Ami six, and a wink.
juni.dry: She gave you two extra.
ami.look: I've got a hungry face.
: Something goes along the thread. It's small, and green, and it's got its elbows out.
ami.laugh: You're *jealous!* I've got a peg at your house!
juni.cross: I'm not jealous. I only noticed that she had very nice arms.
ami.dry: Did she? I was looking at yours.
> wait 500
juni.shy: ...Were you?
ami.warm: You picked up that sack as if it was a cat. I've been thinking about it since the crossroads.
? Pick her up as well => lift
? Kiss her where the girl can see => kiss
= lift
: So Juni picks her up as well. She just puts an arm behind her knees and does it, apples and all.
ami.shock: Put me *down!* People can... no. Don't. Carry on.
> go on
= kiss
: Juni takes her by the front of the dress, and kisses her, thoroughly, in the middle of the public road. An apple rolls away into the ditch.
ami.shy: ...She'd gone in, you know. The girl. She'd shut the gate.
juni.warm: Had she? What a waste.
: She doesn't look as if she thinks it was.
> go on
= on
ami.warm: You should be jealous more often.
juni.dry: You should get winked at less.
> card off

# mi_3a
> set mi_3
> card dusk
juni.look: Teach me that thing you do. When they run at you, and then they're on the floor.
ami.dry: You're a farmer. You've got shoulders. You don't need it.
juni.dry: Humour me.
ami.look: Take hold of my collar, then. Now pull.
> shake 0.6
> sound blunt 0.3
: She pulls. The sky goes round once, very neatly, and Juni's lying on her back in the grass. They both say *oof*.
ami.cross: Ow! I forgot about that.
juni.laugh: Ha! Serves you right! Again!
> wait 500
> shake 0.6
: The fourth time, it's Ami who goes down. It turns out that shoulders are a great help.
juni.warm: Got you.
ami.soft: So you have.
: Juni's got her by both wrists. She ought to let go now. That's what you do, when you've won.
> wait 900
juni.shy: What comes after this bit?
ami.shy: I don't know. Nobody's ever got this far.
? Let her up => up
? Stay there a moment => stay
= up
: Juni lets go, one finger at a time, and pulls her up. There's grass all down Ami's back. Neither of them mentions it.
ami.dry: You dropped your guard.
juni.cross: When?
ami.look: Just then. You looked at my mouth.
> emote juni !
> go on
= stay
: It's only a moment. You could fit a good deal into it. A bee comes by, and thinks better of it.
ami.soft: You're heavy.
juni.shy: Do you want me to get off?
> wait 700
ami.look: I didn't say that.
> go on
= on
> wait 600
juni.dry: Same time tomorrow?
ami.shy: Bring a cushion.
> card off

# mi_3b
> set mi_3
> card dusk
juni.look: Teach me that thing you do. When they run at you, and then they're on the floor.
ami.dry: Take hold of my collar, then. Now pull.
> shake 0.6
> sound blunt 0.3
: The sky goes round once, very neatly, and Juni's lying on her back in the long grass. They both say *oof*.
juni.laugh: Again!
> shake 0.6
: The fourth time, it's Ami who goes down. It turns out that shoulders are a great help.
juni.warm: Got you.
ami.warm: So you have.
: Juni's got her by both wrists. It's a warm evening. There's nobody about but the crickets.
juni.warm: What comes after this bit?
ami.dry: You know perfectly well what comes after this bit.
juni.shy: We're in a *field*, Ami.
ami.soft: It's a very quiet field.
? Look round for anybody coming => look
? Don't look round => dont
= look
: Juni looks left. She looks right. She looks very carefully for a cow.
juni.shy: ...There's nobody.
ami.warm: Then you can stop looking.
> go on
= dont
: Juni doesn't look round. There's only one thing in the field that she wants to look at, and it's got clover in its hair.
juni.soft: You'll get grass stains.
ami.warm: They're your sheets.
> go on
= on
> fade out 1400 candle
> wait 900
: The long grass closes over the top of them. The crickets stop, and after a bit they decide that it's none of their business.
> fade in 1200
: They go on by moonlight. Juni's got her bodice on inside out. Ami waits until they've said good evening to three people before she mentions it.
> card off

# mi_4
> set mi_4
> card junicup
ami.grave: Take your top things off.
juni.warm: Well! Good *evening!*
ami.cross: I'm not being funny. You took that one for me. I want to see it.
juni.soft: It's only a bruise, love.
: It's as big as a plate. Ami warms the salve in her hands first. She puts it on without saying anything funny at all, and Juni would much rather that she did.
> wait 600
ami.sad: When you go down, it goes quiet at your end. It's about a second. I've counted.
juni.soft: That's only a second.
ami.sad: You try one.
> wait 900
? Promise to be careful => careful
? Promise to get up again => up
= careful
juni.soft: I'll be careful.
ami.dry: You've never been careful in your life. You pick up *bees*.
juni.soft: Then I'll be careful of you. And you be careful of me. That way there's always somebody sensible looking.
> go on
= up
juni.grave: I can't promise that I won't go down. I'll promise to get up. Every time. I'm very stubborn. Ask anybody on the Row.
ami.shy: I have. They went on about it for an *hour*.
> go on
= on
: Ami puts her forehead down on Juni's shoulder, the good one, and leaves it there. Her hands stay where they are. After a while they aren't putting salve on any more. They're only holding.
> wait 700
ami.soft: Not today, then.
juni.soft: Not today.
> card off

# mi_5
> set mi_5
> card amicup
juni.cross: You *kissed* me! In the middle of a *fight!*
ami.dry: You'd got a smut on your nose. I was moving it.
juni.cross: There was something coming at us! It had *teeth!*
ami.warm: It stopped, though, didn't it? It didn't know where to look.
: That's true. It had put a paw over its eyes.
juni.shy: Well, you can't just *do* that. I lost count of my seeds.
ami.look: All right. No more kissing in fights.
> wait 900
juni.look: I didn't say *that*.
ami.dry: What did you say?
juni.shy: I said that you might *warn* a person.
? Show her what a warning looks like => show
? Tell her you're warned => warned
= show
: So Juni shows her. She takes her round the waist, and tips her back over one arm, like two people on the front of the wrong sort of book, and takes her time about it.
: When she stands her up again, Ami has to hold on to something. It's Juni.
juni.warm: *That* was the warning.
ami.shy: ...What's the rest of it like?
juni.warm: You'll have to win a fight and find out.
> go on
= warned
juni.warm: Go on, then. I'm warned.
: It starts out as a joke. Then the staff's on the ground, and Ami's got both her hands in all that hair, and nobody's laughing. Somewhere overhead a bird begins to sing, and loses its thread.
ami.shy: ...What were we talking about?
juni.shy: Tactics.
> go on
= on
> burst juni petal
> wait 500
> card off

# mi_6
> set mi_6
> card dusk
> sound rumble 0.4
: It doesn't rain so much as fall over. There's a hay barn. They run for it, and they get there just as wet as if they'd walked.
juni.laugh: Your *hair!*
ami.dry: I look like something the tide left.
: She doesn't. She looks like every one of Juni's bad ideas, standing on one leg, tipping the water out of a boot.
juni.shy: You ought to get out of those wet things. You'll catch cold.
ami.warm: Is that your doctor's voice?
juni.shy: It's my *mending* voice.
ami.warm: It's shaking.
juni.shy: I'm *cold*.
: She isn't cold. It's going down the thread like a kettle.
> wait 600
? Offer her half the blanket => half
? Undo her top button for her => button
= half
juni.shy: There's one blanket. We could have half each.
ami.soft: Or we could both have all of it.
> go on
= button
: Juni does the top one. Her fingers are wet, and it takes three goes. Ami stands quite still, and watches her face, and doesn't help in the least.
ami.soft: There are six more.
juni.shy: I can count.
ami.soft: Can you? You went very slowly over the first one.
> go on
= on
> fade out 1400 candle
> sound rumble 0.3
> wait 900
: The rain goes on for two hours. Nobody in the barn hears it stop.
> fade in 1200
: Their clothes are hung up along a beam, in a row. They're still wet. It would have helped if somebody had wrung them out, and somebody did *mean* to.
ami.warm: There's hay in places I didn't know I had.
juni.warm: I could look.
ami.dry: That's how we got here.
> card off

# mi_7
> set mi_7
> card lanterns
ami.dry: I bet you can't go till supper without touching me.
juni.dry: I bet *you* can't.
ami.warm: What does the winner get?
juni.warm: Whatever she likes.
> wait 700
: They both look at the sun. It's a very long way up.
: By noon, Juni has started passing things to her on the end of a spoon.
: By two o'clock, Ami's taken her coat off. She says that it's hot. She hitches up her skirt, and lies along a wall in the sun, and *stretches*.
juni.cross: That's cheating!
ami.dry: I'm lying on a wall.
juni.cross: You're lying on it *at* me!
> wait 500
: So Juni eats a pear. She does it leaning on the gate, slowly, with the juice going down her wrist. She doesn't look at Ami once.
> emote ami !
ami.shy: ...That's not how you eat a pear.
juni.warm: It's my pear. I'll eat it how I like.
: At five they're standing one hand's breadth apart, with their arms folded, not touching so hard that the air's gone tight. You could hang washing on it.
ami.soft: It's nearly supper.
juni.shy: It's *hours* till supper.
? Juni gives in => juni
? Ami gives in => ami
= juni
juni.cross: Oh, *hang* supper!
: That's Juni. She was never going to win. She's never in her life left a thing alone when she could put her arms round it.
ami.laugh: I win! I win, I... mmf.
> go on
= ami
: It's Ami. Her hand comes up all by itself, and tucks one curl behind Juni's ear. They both look at it as if it had walked in from outside.
ami.shy: That didn't count. It was in your eyes.
juni.warm: It counted. Come here. I know just what I want.
> go on
= on
> fade out 1400 candle
> wait 900
: Supper's cold when they get to it. Whoever it was that won, the other one doesn't seem to mind.
> fade in 1200
juni.warm: Best of three?
> card off

# mi_8
> set mi_8
> card junicup
: It's late, and the lamp's nearly out. Ami has got one finger on Juni's shoulder. It's moving from freckle to freckle, slowly, as if it's reading.
juni.soft: What are you doing?
ami.soft: Finding my way.
juni.shy: Where to?
> wait 500
ami.look: I used to learn a place by its hills. You find three things that don't move, and then you can get back to it in the dark. I never had to use it. I never went back.
: The finger goes down the inside of her arm, and stops.
ami.shy: That's one. There's a little one there like a boat. Two's the one on your collarbone. You go pink all round it.
juni.shy: I don't.
ami.warm: You're doing it now.
juni.soft: Where's three?
> wait 900
: Ami puts her palm flat, over the place where it's beating.
ami.soft: That one moves a bit.
> wait 1000
? Ask her to go over it again => again
? Learn hers => hers
= again
juni.soft: You'd better go over it again. In case you missed a bit.
ami.warm: I was thinking that. I did it with a finger. That's only the *rough* map.
> go on
= hers
juni.soft: Lie down. I want one, too.
: She takes the lamp in close. Ami has never in her life lain still to be looked at. She puts an arm over her eyes. After a moment she takes it away again.
juni.warm: You've got a scar like a new moon. I'm starting there.
> go on
= on
> fade out 1600 candle
> wait 1100
ami.soft: Juni? I could do it blind, you know. From anywhere.
juni.soft: Do what?
ami.soft: Come home.
> wait 900
> fade in 1200
> burst juni gold
> burst ami moon
> card off
`;
