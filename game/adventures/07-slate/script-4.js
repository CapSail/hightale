// Late evenings at home: after Slate, and after the kitchen floor (ev_floor). One follows the other, a night apart.
export default String.raw`
# ev_wood
> set ev_wood tired
> place juni 6 8 right
> place ami 7 10 up
> face juni ami
: Ami's got her bag on her shoulder. She's been standing at the door with it for some time.
ami.grave: Three nights. The Pack's moving up to the summer ground, and they want every pair of hands. I'll be back on the fourth day. By supper.
juni.warm: I know, love. You said at breakfast.
ami.look: I'm saying it again. It's number four. *Nobody goes home without saying.*
juni.dry: You're not going home.
> wait 700
ami.shy: No. I'm going *out*.
: They both hear it. They both have to look at the kettle for a bit.
> wait 400
juni.shy: Have you got enough socks?
? Give her your scarf => scarf
? Give her something to be getting on with => kiss
= scarf
> set c_scarf
> move juni 7 9
juni.soft: Here. Have this. There's snow on the tops till June.
: It's Juni's own, the old blue one, with the hole. Ami's got her nose in it before she can stop herself.
ami.shy: It smells of you.
juni.dry: It smells of onions.
ami.shy: I know what I said.
> go on
= kiss
> move juni 7 9
: It's meant to be a short one. Somewhere in the middle of it the bag slides off Ami's shoulder, and neither of them hears it land.
ami.shy: ...You'll have to stop that. Or I'm not going.
juni.warm: That was only to be getting on with.
> go on
= on
> fade out 700
> hide ami
> place juni 10 6 down
> wait 500
> fade in 700
juni.warm: Well! I've got the whole bed. I can lie crossways. I've been wanting to lie crossways for *months*.
> see bigbed
: She lies crossways. It's awful.
> wait 700
: The thread's as thin as a hair tonight. It goes out under the door and up the hill, and there's somebody four miles off on the other end of it, not sleeping either.
[c_scarf] : Whoever it is, she's got her nose in a scarf.
: Juni gives it one small pull.
> wait 1400
: Something pulls back.
juni.soft: ...Good night, you.
> fade out 900
> wait 600
> place juni 7 10 down
> fade in 900
> see woodpile
: In the morning there's wood on the step. It's been split small, and stacked with the bark facing down, and it's got snow on it.
juni.look: That's funny. We haven't had snow down here for weeks. There's only any left at the very top of the...
> wait 900
> emote juni !
juni.shock: Oh, you *didn't*.
juni.cross: That's four miles! That's four miles *each way!*
> wait 500
juni.dry: Well, I'm not baking Bram another cake.
> fade out 700
> place juni 8 10 left
> wait 500
> fade in 700
> anim juni sit 6
juni.grave: Right. I'm going to catch her at it. I'm going to sit here, right by the door, and I'm not going to shut my eyes.
? Make a big pot of tea => tea
? Count hens => hens
= tea
: It's a very good plan. She has five cups. By two in the morning she's never been so awake in her life, and she's got her legs crossed.
> idle juni
juni.worry: I'll only be a *minute*.
> move juni 7 10 run
> hide juni
> wait 1100
> sound blunt 0.3
> wait 700
> show juni
> place juni 7 10 down
: She's only a minute. There's wood on the step. The top log's still rocking.
juni.cross: That's *cheating!*
: A long way up the lane, in the dark, somebody laughs.
> go on2
= hens
juni: One. Two. Three. Four. Five...
: She's only got three hens. She doesn't notice. She's asleep before the ninth.
> fade out 700
> wait 700
> fade in 700
> see littlefire
: When she wakes up it's light. The fire's been built up. There's a blanket round her that she didn't fetch, and there's wood on the step, and there's one small warm place in the middle of her forehead.
> idle juni
juni.shy: ...That's *cheating*.
> go on2
= on2
> fade out 700
> place juni 6 6 down
> wait 500
> fade in 700
> sound rumble 0.4
: On the third night it rains as if somebody had tipped it out. Nobody with any sense would be up on that hill, and nobody at all would come down it.
: Juni has put a towel to warm by the fire. She's put it there twice, because the first one got too hot.
> wait 800
> sound blunt 0.25
: And there it is. It's hardly a sound. It's somebody setting down a log very, very carefully, so as not to wake a person up.
> move juni 7 8.6
> face juni down
> see opendoor
: So Juni opens the door.
> show ami
> place ami 7 10 up
> face ami juni
> emote ami !
ami.shock: You're *asleep!*
juni.dry: I'm not, though.
: She's got her arms full of wood. She's wet to the bone, and her hair's all stuck down, and there's a leaf on her nose.
ami.worry: I've not come home. I said three nights, and it's only been two. I'm not *in*. Look. I'm on the step.
juni.look: You've walked eight miles a night. To put wood outside a house that you live in.
ami.shy: It's downhill. One way.
> wait 500
juni.soft: Ami. *Why?*
> wait 900
ami.look: When your gran died, it was the only thing I could think of. I couldn't knock. You'd have asked me what I'd come for, and I hadn't come for anything. I just didn't want you to be cold.
ami.shy: And then I'm up there in a tent, and I think, *I wonder if she's cold*. And my feet just went.
> wait 500
ami.shy: I know you've got wood. You've got half a cartload round the side. I *stacked* it.
> wait 700
juni.sad: I used to hear it, you know. That winter. I'd lie there, and hear it go down, one log at a time. And then I'd hear somebody not knock.
> wait 1000
juni.soft: Put the wood down, love.
ami.worry: It'll get wet.
juni.soft: *Ami.*
> sound blunt 0.6
> shake 0.4
: She puts it down. She drops it, really. It goes everywhere.
juni.soft: Now go on. Do the bit that you didn't do.
> wait 700
: Ami looks for something to knock on. The door's wide open. There's only Juni, standing in it, with the light behind her.
: So she puts out one cold wet hand, and knocks there. Twice. Very gently, just over the heart.
> wait 900
> emote juni heart
ami.shy: It's me.
juni.soft: I know it's you.
ami.shy: I haven't come for anything.
juni.soft: Good. Come in.
? Go and fetch the warm towel => towel
? Go out to her, rain and all => rain
= towel
> move juni 5 6
> move ami 6 7
> face ami juni
> face juni ami
: She starts with the hair. She does it slowly, a handful at a time, and then the back of the neck, and then she seems to have run out of hair.
ami.look: This towel's warm.
juni.shy: Is it?
ami.warm: You *knew* I'd come.
juni.warm: You left snow on it. You great soft burglar.
: There's a hook at the top of that dress, and it's soaking wet, and it would be silly to leave it done up.
> go on3
= rain
> move juni 7 9.6
: Juni's got nothing on her feet. She walks straight out into it, and takes that cold face in both hands.
: It's a long kiss, and it's raining down the backs of both their necks. One of them's shivering. In a little while neither of them is.
ami.shy: You're getting *soaked!*
juni.warm: I know. I'll have to take it all off, now. What a pity.
: Ami forgets what she was going to say. You can hear it go.
> go on3
= on3
> fade out 1000 candle
> hot
: They don't get as far as the bed. There's a rug, and there's a fire, and somebody's gone and built it up beautifully.
: A wet dress doesn't want to come off. It takes all four hands, and a good deal of laughing, and then there's a moment when it's off, and nobody's laughing.
juni.soft: You're like ice.
ami.shy: Then do something about it.
> wait 600
: Juni does it with her hands first. She rubs them together, and lays them flat, and waits until the cold's gone out of one place before she'll move on to the next. She does the shoulders, and the ribs, and the small of the back. She does it as if she'd been asked to mind something for somebody.
ami.shy: You've missed a bit.
juni.warm: I haven't got there yet.
ami.shy: You could go *quicker*.
juni.warm: You did eight miles. I can do this.
: Where her hands have been she puts her mouth. The rain's running down the window. Ami stops being cold. She stops being a good many things, one after another, and gets hold of a fistful of copper curls, and hangs on.
> wait 700
: Two nights is nothing. They've both been telling themselves so since Tuesday. Now it comes down the thread from both ends at the same time, all that lying awake, all that not saying, and it meets in the middle.
juni.shy: Was it like that for you, too? *All* night?
ami.shy: I had a tent. There were six people in it. I had to think about *turnips*.
> wait 500
: She rolls them over. She's got her hair hanging down all round the two of them, like being inside a tree, and the firelight's coming through it in bits.
ami.soft: Knock, knock.
juni.shy: ...Come *in*.
> wait 900
: After that nobody says anything that you could spell.
> wait 700
: It's slow, and then it isn't. Juni says her name. She says it again, higher up. And Ami puts her forehead down against Juni's and keeps her eyes open, all the way, because she's walked a long way in the dark for this and she isn't going to miss it.
> wait 1000
> flash #ffd9b0
: The kettle hasn't been touched. It whistles anyway.
> wait 1300
ami.soft: ...Are you warm enough?
juni.laugh: *Ami*...
ami.warm: I could go out and get some more wood.
juni.soft: If you move one inch off this rug, I'll scream.
> cool
> place juni 6 8 right
> place ami 7 10 up
> wait 600
> fade in 1000
: It's still dark when Ami starts hunting for her boots.
ami.worry: The tents come down at six. I told Tam I'd be there. If I run, I can say I was asleep.
juni.warm: You've got your dress on inside out.
ami.dry: I'll say I was *very* asleep.
> wait 600
ami.look: You could ask me to stop here.
> wait 500
juni.look: I could. But you said three nights, and I want to see what it's like. You going off, and me knowing which day to put the potatoes on.
> wait 700
juni.warm: I used to think that the going was the bad part. You're ever so good at the coming back.
> wait 700
> hide ami
[c_scarf] : She goes up the lane at a run, with a blue scarf flying out behind her, and she jumps the gate.
[!c_scarf] : She gets as far as the gate, and runs all the way back for one more to be getting on with. Then she's off up the lane in the dark, and she jumps it.
> fade out 900
> wait 700
> place juni 6 6 down
> fade in 900
: And on the fourth day, just as the potatoes are done, somebody knocks.
juni.warm: It's *open!* You *live* here!
> show ami
> place ami 7 10 up
> face juni ami
ami.warm: I know. I like doing it.
> wait 500
ami.soft: I'm home. I'm *saying*.
> burst juni petal
> wait 700
: Tam told her that the whole Pack had known since the first morning. She'd go off at bedtime smelling of pine, and turn up at breakfast smelling of pears.
: After supper Juni gets the old tin down off the shelf, and licks the pencil.
> note
: *Five. You have to say when you get home, as well. Signed, J. Fairweather. Signed,* and then there's a drawing of an owl, with a log.

# ev_date
> set ev_date tired
> place juni 6 8 right
> place ami 8 8 left
: The bow's come loose again. Juni's doing it up, on her side of the hearth, and she's gone very quiet about it.
juni.look: Can I ask you something silly?
ami.dry: You usually do.
juni.look: If there hadn't been a tree. If nobody had tied us up, and we'd just been two people. Would you have looked at me?
> wait 700
: Ami opens her mouth to say *yes*. It's the right answer. It's on its way out. And then she shuts her mouth again.
ami.grave: I don't know.
> wait 1000
juni.sad: No. Well. It was only a silly...
ami.worry: Don't go polite. I'm not saying *no*. I'm saying that I don't know. We never got to find out. We had a tree fall on us.
> wait 700
ami.shy: I'd like to, though. Find out.
juni.worry: How?
ami.shy: We could go out. You know. *Out*. Somewhere where there's nobody to rescue. People do. I've seen them, through windows.
> emote juni !
juni.shock: Are you asking me to walk out with you?
ami.shy: I think I am. I've never done it. Do I have to bring something?
? "A flower's usual." => flower
? "Only yourself." => self
= flower
> set c_flower
juni.shy: A flower's usual.
> move ami 7 10 run
> hide ami
> wait 1200
> show ami
> move ami 7 9
> see crocus
: She's back in ten minutes. She's brought the whole plant. She's brought the box it was in, and the earth, and somebody's worm.
ami.worry: I thought that you'd want to keep it.
juni.soft: I do. I want to keep it very much.
> go on
= self
juni.shy: Only yourself.
ami.worry: Is that enough?
juni.soft: That's the whole idea of it, love.
> go on
= on
> fade out 900
+ > set dusk
> goto slate 30 29 down dark
> place juni 29 29 down
> place ami 31 29 down
> title Walking Out | Slate, a Thursday, about six o'clock
> fade in 900
> look 30 26
> face juni ami
> face ami juni
sprig: You came back! Is somebody poorly? Is it a *monster?*
juni.warm: No, love. We're not here for anything.
sprig: *Ooh.* What's that like?
ami.shy: We don't know yet.
> wait 500
ami.look: I want to do it properly. I'll take the thread off, just for an hour. You sit there. I'll come along the street, and you've never seen me before in your life.
juni.dry: And if you walk straight past?
> wait 800
ami.grave: Then I walk past. It has to be a real one. Or it doesn't count.
: Juni thinks about it. She holds out her wrist.
> see undone
: It only takes one pull. And then it's quiet, the way a house is when the clock's stopped.
> move ami 30 26
> move ami 41 26
> hide ami
> face juni down
> place juni 30 28.2 down
> lift juni 12
> anim juni sit 6 chair
juni.worry: I can't tell what she's feeling. I'd forgotten what that's like. It's like putting your foot down for a stair that isn't there.
sprig: Who are we waiting for?
juni.shy: I don't know. I haven't met her.
sprig: Is she *nice?*
juni.shy: I couldn't tell you. I think she might be trouble.
? Tidy your hair => hair
? Sit on your hands => hands
= hair
: She tidies her hair. Two pencils come out of it, and a peg, and a bit of string. She puts them back in.
> go on2
= hands
: She sits on her hands. They want to be mending something. There's nothing here to mend, and there's nobody asking.
> go on2
= on2
sprig: *There's somebody coming!*
> show ami
> place ami 39 26 left
> move ami 31 26 slow
> emote juni !
: It's a woman in a red dress, with her hair down, and she's walking as if she didn't care who saw her. Juni's heart does something that nobody else can feel.
> wait 500
: The woman looks at her. It's quite a long look.
> move ami 20 26 slow
> wait 600
: And she goes past.
> wait 1200
: She goes past the tree. She goes past the bakery. She gets all the way to the last lamp.
> look 26 26
sprig: That was *her!* She's going the wrong way! Shall I *shout?*
juni.sad: No. Don't shout.
> wait 700
juni.sad: I could call her. She'd come. She'd come like a shot, if she thought that I needed her.
juni.grave: So I'm not going to.
> wait 1500
: The lamp hums. Somewhere down by the canal a boat knocks against the wall. The footsteps have stopped.
> wait 1300
> move ami 28 26
> move ami 31 29
> look 30 27
> face ami left
: And then they come back.
ami.shy: ...Is anybody sitting here?
> wait 500
juni.shy: No. No, there isn't.
> place ami 31 28.2 down
> lift ami 12
> anim ami sit 6 chair
> wait 600
ami.shy: I'm Ami.
juni.shy: Juni.
ami.look: What do you do, Juni?
juni: Oh, I mend things. I've got an orchard, and there's always something that... no.
> wait 500
juni.look: No. That's only what I'm *for*. Ask me another one.
ami.soft: What do you like?
> wait 1100
: You'd think somebody would have asked her that before. She has to go a long way in to look.
juni.look: There's a bit at the end of the day. I've shut the hens in, and I haven't gone indoors yet, and nobody knows I've finished. I stand on the step. It's about a minute. I don't do anything with it.
juni.shy: I've never told anybody that. It's a silly thing to like.
> wait 700
> emote ami !
ami.shock: Is *that* what that is?
juni.worry: What what is?
ami.soft: Every night, about six. Whatever I'm doing, it all goes gold for a minute. I never knew what it was. I thought that it was the *soup*.
> wait 900
: Neither of them's being a stranger any more. They've both noticed. Neither of them minds.
juni.sad: You walked past me.
ami.look: Yes.
> wait 700
ami.grave: I wanted to see if I would. I've walked past everything I ever liked. If there hadn't been a tree, I'd have come along here, and seen you, with half a hedge in your hair. And I'd have thought, *oh, now, that's trouble*. And I'd have gone straight past you as fast as I could go.
juni.sad: ...Oh.
> wait 900
ami.soft: I'd have got as far as that lamp.
> wait 1300
ami.soft: And then I'd have come back.
> wait 800
ami.shy: Nobody pulled, Juni. I looked. There wasn't a thing on my wrist. I was just standing there under a lamp, and I'd gone past you, and it was *awful*.
> wait 900
: Juni's crying. It isn't the sad sort. It's the sort where something that you've carried for so long that you'd stopped noticing gets lifted off.
juni.sad: I know you came back with the bread. But you'd had a good long look at me by then. I always thought, *it took a tree. She'd never have stopped for me by herself.*
ami.grave: It did introduce us. It hasn't said a word for an hour, though. Look where I'm sitting.
> wait 1000
? Ask if you can kiss her => ask
? Just take her hand => hand
= ask
juni.shy: Would it be very forward if I kissed you? Only we've just met.
ami.warm: I've heard that you're trouble.
juni.warm: Who said that?
ami.warm: Everybody at this end of the bench.
: It's a first kiss. They've had one of those before, but they were both in too much of a hurry to look at it. This one's careful. Nobody can feel it but the one that it's happening to, so they each have to go by what the other one does with her hands.
> go on3
= hand
: Juni takes her hand. That's all. She turns it over, and looks at it, and holds it in her lap in both of hers, in front of the whole of the Great Street.
: Ami's had that hand kissed, and bandaged, and tied to somebody else's. She's never gone this red over it.
ami.shy: People can *see*.
juni.warm: I know. I want them to.
> go on3
= on3
> emote juni heart
> emote ami heart
> burst 30 26 leaf
sprig: I'm not LOOKING! I'm a TREE! I haven't got anywhere else to *look!*
> wait 500
ami.shy: Do you want the thread back on?
> wait 600
juni.shy: Not yet. I've met somebody. I'd like to walk her home.
> idle juni ami
> lift juni 0
> lift ami 0
> fade out 900
> look off
> goto lodge 7 9 up dark
> place juni 7 9 right
> place ami 9 9 left
> fade in 900
: Mrs Cobb hasn't asked them a single question. She's put a candle in the window of the back bedroom, and gone to stay with her sister.
> see dipbed
ami.dry: She never did get it mended.
juni.shy: What a pity.
> wait 600
juni.shy: I don't know what you're thinking.
ami.soft: You could guess.
> fade out 1000 candle
> hot
: So Juni guesses. She guesses that Ami would like that hook undone. She guesses that there's a place behind the ear, about there, and she's right, and she hears the breath go in.
juni.soft: I'm good at this.
ami.shy: You've done it before.
juni.warm: Not with *you*. We only met at six.
> wait 500
: They've both got used to the thread doing half the work. It's like going down your own stairs without a lamp. You go slowly. You put your hand out. And everything's exactly where you knew it would be.
: That's what gets them both, in the end. There's nothing to tell Juni that it's here, and not there, and softer than that. She knows. She's known for a long time. It was never the string.
ami.shy: How did you... I didn't *say* anything.
juni.soft: You pointed your toes.
> wait 700
: Ami laughs, and it turns into something else halfway. She takes hold of the bed rail. She does her own guessing after that. She kisses down the inside of one arm, and stops to listen, with her head on one side, like something at the edge of a wood.
ami.soft: Tell me. I can't hear you.
juni.shy: You can. I'm being ever so loud.
ami.soft: Tell me anyway.
> wait 600
: So Juni tells her. She uses quite plain words. It takes all the breath she's got, and Ami does every one of them, slowly, in the order they were asked for.
> wait 600
: The bed's got a dip in the middle. There's nowhere to go but nearer. They're all arms, and hair, and *there*, and *yes, there*, with their foreheads together and their eyes wide open, because looking's the only way to be sure.
juni.shy: Are you... are you nearly...
ami.shy: *Look* at me. You tell *me*.
> wait 900
> flash #ffd9b0
: She can tell. Anybody could. It goes over Ami's face like the sun going over a hill, and nobody's sending it to Juni, nobody's tied it to her. She only sees it. And that's all it takes.
> wait 1300
: It's a good while before either of them can feel which feet are whose.
juni.warm: We still don't need it.
ami.soft: No.
> wait 500
ami.shy: I'd still like it back, in the morning. I miss your six o'clock.
> cool
> wait 700
> goto orchard 17 20 up dark
> place juni 17 20 down
> place ami 18 20 down
+ > set dusk
> title Six O'Clock | Home, the next day
> fade in 1000
: The hens are shut in. Nobody's gone indoors yet.
juni.soft: Hold out your wrist.
: They tie it together this time. They've got one end each. It comes on like a lamp being carried into a room.
> wait 600
> burst juni gold
> burst ami moon
juni.warm: So. Would you have looked at me?
ami.warm: I'd have got as far as the lamp.
> wait 700
[c_flower] : The crocus is by the step, in its box. The worm's settled in.
: They stand there. It's only about a minute. They don't do anything with it.
> wait 1200
ami.soft: *Oh*. It's even better from this end.
> wait 800
+ > unset dusk
`;
