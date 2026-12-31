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
`;
