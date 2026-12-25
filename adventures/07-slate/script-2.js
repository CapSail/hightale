export default String.raw`
# y_prov0
[y_alone] provost: She's the best thing that's ever happened to this city. I've had nothing but thanks. I'm... I'm sure that she'd say if it was too much.
[y_alone] ami.grave: She wouldn't. That's what's wrong with her.
[y_alone] > end
[y_prov] provost: Don't let me keep you. That's a pleasantry. I would very much like to be kept.
[y_prov] > end
> set y_prov
> move juni 11 10
> move ami 13 10
> see paperdesk
: There's a desk with a man behind it. You have to look quite hard to find him. The paper's as high as his ears.
provost: Do sit down. Oh. There aren't any chairs. There were. People *sat* in them.
juni: You're the Provost?
provost: For nineteen years. Forty thousand people, and each of them needs something, and all of it comes through that slot. I answer them all. I don't go home much. I believe I've got a home.
> wait 500
: He's not a bad man. He's got a kind face, and it's the same colour as the paper.
provost: I've just seen a person *smile*, in the Great Street. I thought she was unwell. And then I found out that it was you.
provost: Stay a week. Only a week. I'll give you a table out there, by the little green thing. People can come and ask. You've no idea how long they've waited for somebody to say *yes*.
: Ami turns to Juni, to say that they've got hens. But Juni's already nodding.
juni.warm: A week's nothing! Of course we'll stay.
ami.worry: Juni.
juni.grave: They *need* us, Ami.
> wait 600
: She means *me*. Ami can feel that she does. It's gone right down into some place in her that's been empty a long time, and it's filling it up like a jug.
provost: Mrs Cobb has a back room. Tell her I sent you. She'll be horrible about it.
> goal lodge 10 6 Mrs Cobb's, on the Great Street. Get some sleep

# y_drawer
> see drawer
: It's full of enquiries, going back sixty years. The ones at the top say *please*. You go down a long way, and then you come to a layer that says *thank you*. And then it's just dust, and one brown leaf.

# y_cobb
[!y_night1] cobb: No singing, no soup, and no feet on the counterpane. I lock the door at ten. Are you married?
[!y_night1] juni.warm: We're tied together by a magic thread.
[!y_night1] cobb: Well. As long as it's *legal*.
[!y_night1] > end
[y_e1 y_e2 y_e3] cobb: She's not come in for her supper. I've put a plate over it. I've put a plate over the plate.
[y_e1 y_e2 y_e3] > end
cobb: That girl of yours went out at six. She'd not had her toast. I don't hold with it.

# y_bed1
> set y_night1
> place juni 9 7 down
> place ami 10 7 down
> fade out 700 candle
> see dipbed
: It's a narrow bed with a dip in the middle. That ought to have been the best thing about it.
> wait 400
ami.warm: Come here. You've been on your feet since Tuesday.
juni.soft: In a minute. I said I'd just look at the lady downstairs. It's her geranium. She's had it in a cupboard.
ami.dry: It's eleven o'clock.
juni.warm: I'll be ten minutes! Keep my side warm!
> wait 900
: Ami keeps her side warm. She hears the clock do twelve. She hears it do one. At some point the bed dips, and there are two cold feet, and a sleepy voice that says, *it was four geraniums.*
> note
: In the morning Juni's side is empty again. There's a note. *Gone down early!! They're QUEUEING!! xx*
> fade in 900
> place juni 8 9 down
juni.warm: There you are! I came back for you. Listen, it's three little things, and then we'll have breakfast. There's something in the baker's roof. And there's a lady at number nine. And there's a man by the canal who's just very sad.
ami.dry: That's four things. You said breakfast.
juni.warm: After!
> goal slate 20 20 See to the bakery first. Then number nine, and the man by the canal

# y_bake
[y_e1] : It smells of bread. The baker waves through the window with both hands. He's asked if they'd just look at his oven, when they've got a minute.
[y_e1] > end
: The baker's outside, in a tin hat. Every time he opens the loft something comes out of it and bites him.
juni.worry: What sort of something?
: *The black sort,* says the baker.
> see sootbats
: They go up the ladder. It's a sixty-year-old roof with sixty years of soot in it. The soot looks round.
> fight y_bats
> set y_e1
: They go out through the skylight in a long black ribbon, very cross, over the roofs, and away toward the wood.
ami.look: They only wanted a tree.
juni.look: Hm? Sorry. There's a man here who wants to know if I can do chimneys.
[y_e2 y_e3] > then y_threedone
[!y_e2] > goal slate 46 20 See to the lady at number nine
[y_e2] > goal slate 12 33 Talk to the man by the canal

# y_ger
[y_e2] : *Oh, it's you again! While you're here, could you just...*
[y_e2] > end
> set y_e2
: She's ninety, and she's got a box of earth on her knees. It came from her mother. Nobody's ever told her what's in it.
> see crocus
: Juni takes off her glove, and puts her hand flat on the earth, and shuts her eyes. It takes a lot longer than it should. When it comes up, it's a crocus. It's yellow.
> glow juni #9ad05a
> wait 600
> glow juni off
: The old lady doesn't say anything at all. She puts her face right down into it.
> wait 700
: On the step outside, Juni leans on the wall for a moment. She says that it's just the stairs.
ami.worry: What's that? On your elbow.
juni: Dry skin.
ami.cross: It's *moss*.
juni.warm: It's a damp city! Come on. Who's next?
[y_e1 y_e3] > then y_threedone
[!y_e1] > goal slate 20 20 See to the bakery
[y_e1] > goal slate 12 33 Talk to the man by the canal

# y_canal
[y_done] city5: I've told her. My daughter. I said, I don't know what to say to you, so shall we go and look at that tree? We went twice.
[y_done] > end
[y_e3] city5: I feel a lot better. I might come again tomorrow. Would that be all right? And the day after?
[y_e3] > end
[!y_night1] > see canal
[!y_night1] : He's looking at the canal. You get the feeling that he's been looking at it since about March.
[!y_night1] > end
> set y_e3
: He doesn't want anything mended. He'd just like to tell somebody about it. It takes an hour. It's his daughter. They had words, and it was four years ago, and he can't remember any of the words.
: Juni listens to the whole of it. She holds his hand. She cries, a bit, in the right places.
> wait 500
: Ami's feeling it, too. It comes down the thread, his sadness, on top of the old lady's, on top of the baker's, and there's no bottom to it. It isn't going *through* Juni. It's staying there.
ami.grave: Juni, that's enough. Sit down for a minute.
juni.look: I can't, love. There's a queue.
ami.worry: How are you?
juni.warm: I'm fine!
> wait 700
: It's the same face Ami used to do. She'd know it anywhere. She invented it.
[y_e1 y_e2] > then y_threedone
[!y_e1] > goal slate 20 20 See to the bakery
[y_e1] > goal slate 46 20 See to the lady at number nine

# y_threedone
> see queue
: That's three. When they come back round into the Great Street, the queue goes all the way down it, and turns the corner.
juni.look: I'll just do a few. You go up. I'll be ten minutes.
> goal lodge 10 6 Go up to bed. She said ten minutes

# y_queue
[y_alone] : She doesn't look at Ami. She's holding a piece of paper, and moving her lips, so that she'll get it right when it's her turn.
[y_alone] > end
city2: Is this the queue? What's it for? I don't mind. I'll think of something.

# y_ivy2
ivy: I've had to get a second book for the names. People are asking her for things that they've already *got*. There was a man just now who asked her what day it was.
> wait 400
ivy: She told him, though. She was ever so nice about it.
: Ivy looks at the little fence, and the notes. She frowns, as if she's lost her place in a sum.

# y_bed2
[!y_e1] ami.worry: It's morning. And she's out there on her own.
[!y_e1] > end
[!y_e2] ami.worry: It's not even dark. There's still number nine.
[!y_e2] > end
[!y_e3] ami.worry: Not yet. There's that man, by the canal.
[!y_e3] > end
> set y_alone
> set y_lock
> fade out 900 candle
: Ten minutes. Ami lies in the dip in the middle of the bed. There's nobody to roll into it with.
: She hears it do twelve. She hears it do one, and two. She's never in her life been the one who waits. She doesn't know how anybody stands it.
> wait 700
: Some time after four, she wakes. It isn't a noise that's done it. It's the thread. She's got so used to what comes down it, at night. It's a sort of hum. It's a bit like bees.
: It isn't humming.
: *Please,* it says. *Please. Please. Could you. Please. If it's not too much. Just. Please.* It's a thousand voices, and none of them are hers.
> party ami
> lead ami
> wait 600
> fade in 700
> place ami 10 7 down
ami.shock: *Juni?*
> emote ami !
> goal slate 28 27 Find Juni

# y_bed3
ami.grave: No.

# y_ivy3
[y_told] ivy: They won't go home. I've asked them. They say that they'll just be a minute.
[y_told] > end
[y_rooted] > see hatch
[y_rooted] ivy: There's a hatch, along there by the second lamp. It goes down to where the old roots were. I've never been. I've got a *plan* of it. I'll stay with her. I won't ask her for anything. I promise.
[y_rooted] > end
ivy: I tried to move them. I said that the office was closed. I've never raised my voice before. It didn't come out very *raised*.

# y_juni0
[y_told] > then y_ask0
[y_rooted] : Her eyes are shut. Her hands are out, and open. There's a leaf coming, just behind her ear.
[y_rooted] ami.sad: I'm coming back. I've only gone to find something out. I'm coming *back*, Juni.
[y_rooted] > end
> set y_rooted
> move ami 27 27
> face ami juni
: She's in the middle of the Great Street with her hands held out. It's nearly five in the morning. There are still three hundred people there.
ami.worry: Juni.
juni.warm: I'll just finish this one.
: She's smiling. It's a lovely smile. It hasn't got anybody in it.
> wait 600
ami.worry: Juni, come to bed.
juni.warm: In a minute, love. He only wants a small thing.
> see barkarm
: Ami takes hold of her wrist. It's rough. It's brown to the elbow, and there are lines in it, and it doesn't bend.
> wait 700
: Then she looks down.
> look 28 28
> wait 900
> see rootstones
: She hasn't got any shoes on. She's gone right through them. Her feet have gone down between the stones, and they've *spread*.
> look off
> wait 600
> emote ami !
ami.cross: No. No, no. Stop asking her! All of you! *Go home!*
: They do hear. They look very sorry. One or two of them even step back. And then somebody says, *it's only a small thing.* And they all come forward again.
> anim ami slash 8
> shake 1
> wait 500
> idle ami
: So she pulls. She's a bear, for a moment, and she pulls like a bear. All down the street the paving stones lift up, and *creak*, and Juni cries out in her sleep. Ami lets go as if she's been burnt.
> wait 900
ivy: It's how the old ones held on. I looked it up. If you pull, they only go deeper.
> wait 500
ami.grave: Where do they go? The roots?
ivy: *Down*. There's the drains. There's a hatch.
> goal drains 30 20 Go down the hatch, along the Great Street. Find out where the roots go
`;
