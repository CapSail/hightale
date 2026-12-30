export default String.raw`
# road0
> set road0
> move juni 21 10
> move ami 25 10
: They've walked for half a mile. Nobody has said one word.
> wait 700
: Juni starts to hum.
ami.cross: Don't.
juni.dry: I'm not doing anything.
ami.cross: You're doing it *at* me.
> face juni ami
> face ami juni
juni.grave: Right. Rules. One, nobody talks about trees.
ami.dry: Two, nobody talks about gates.
juni.dry: Three. Nobody says *mealy*.
ami.dry: Four, nobody hums.
> wait 500
ami.look: Yesterday. When you said I never told you...
juni.cross: Rule *one*, Ami.
> emote ami ...
> wait 500
ami.cross: Then you can take that stone out of your boot. It's been in there since the crossroads.
juni.shy: I haven't got a stone in my boot.
ami.cross: I can *feel* it!
juni.cross: I was being brave about it!
ami.cross: You were being a martyr about it! With *my* foot!
> anim juni sit 6
> see bootstone
: Juni sits down in the road, takes her boot off, and shakes it. It's a very small stone. They both sigh at once, with exactly the same foot.
> idle juni
+ [c_pinch] > anim ami thrust 9
+ [c_pinch] : Ami pinches her own arm. Juni yelps.
+ [c_pinch] ami.dry: That's for the pinch.
+ [c_pinch] juni.shock: I haven't done anything!
+ [c_pinch] ami.dry: You were about to.
+ [c_pinch] > idle ami
+ [c_scratch] > anim ami emote 6
+ [c_scratch] : Ami reaches behind her for an itch, and can't find it.
+ [c_scratch] juni.warm: Left a bit?
+ [c_scratch] ami.shy: We agreed that didn't happen.
+ [c_scratch] > idle ami
juni.dry: Where's my pear?
ami.look: What pear?
juni.shock: Oh! I *felt* that! That was guilt!
ami.shy: Walk.
> goal sill 27 14 Keep on south to Sill

# bees
> look 15 17
> face ami juni
ami.grave: Don't move.
juni.worry: Why?
ami.grave: There's a bee on you.
juni: There's always a bee on me. I'm very well thought of.
ami.worry: It's the size of a cat, Juni.
> emote juni !
> fight bees
> set bees
> face juni ami
> face ami juni
juni.soft: They don't mean it. They've been drinking out of the wrong flowers, that's all.
ami.dry: You said sorry to every single one.
juni.worry: I hit them with a stick!
ami.dry: You said sorry while you hit them with a stick.
juni.warm: It's called manners.
: Something that is not Juni's amusement goes through Juni, warm and quick, like a swallow of hot cider.
juni.shock: You think I'm funny.
ami.cross: I don't.
juni.warm: I just felt you think I'm funny.
ami.shy: Walk faster.
> goal sill 27 14 Keep on south to Sill

# warmpear
> move juni 23 32
> move ami 26 32
> face juni ami
> face ami juni
juni: Stop, stop. Sit. Lunch.
> anim juni sit 6
ami.dry: I'm not hungry.
juni.dry: You're starving. It's like having a dog in here with me. I've got one good pear left. I'll go halves, if you ask nicely.
ami.cross: I'd rather eat the bee.
juni.warm: Suit yourself. I've had it down my shirt since breakfast.
ami.shock: *Why?*
juni.warm: So it'd be warm.
> sound squish 0.3
: It is ripe right through. The juice runs down her wrist, and she closes her eyes.
> emote ami !
> anim ami sit 7
: Ami, eating nothing, six feet away, sits down on the ground.
ami.shock: What. Is that.
juni.dry: It's a pear.
ami.soft: Is that what it's like? For you?
juni.worry: Don't you like pears?
ami.look: I like pears. I've had pears. Nobody ever told me about pears.
: There is juice on the inside of Juni's wrist. She goes to lick it off, and sees Ami's face, and stops.
juni.shy: ...Oh.
ami.shy: Yes.
juni.shy: So if I...
ami.shy: I'd feel it. Yes.
? Lick it off anyway, slowly => slow
? Hold out the other half => half
= slow
juni.warm: Well. I can't walk about sticky.
: She takes her time. She has never in her life been so aware of her own wrist.
> emote ami sweat
: Ami looks at a tree. It is an ordinary tree. She looks at it as if there will be questions.
ami.shy: Are you finished?
juni.laugh: Nearly.
> go on
= half
juni.soft: Fair's fair. Come here.
> idle ami
> move ami 24 32
> face ami juni
: Ami does not take the pear. She takes the hand with the pear in it, and bends her head, and bites.
: It goes round twice, Juni tasting Ami tasting it. Somebody makes a small sound. Afterwards they both blame the pear.
ami.shy: ...Good pear.
juni.shy: Not mealy?
ami.shy: I'm not saying that out loud.
> go on
= on
> idle ami juni
> face ami right
> face juni left
: Nobody says anything at all for the next quarter of a mile.
> set warmpear

# or_sign
> note
: *Old Row. Twelve orchards, planted by hand.* Somebody has scratched underneath, *Sorry.*

# or_later
juni.look: That's the way to Old Row. Gran wouldn't walk past it. Not today.
> move juni 6 34

# mr_chest
> see lunchbox
: Under the lid there are dried flowers, and under the flowers, sensibly, lunch.
> give honeycake 1
> give s_strawberry 2
> coins 20
> set mr_chest

# sill0
> set sill0
> move juni 27 14
> move ami 28 13
> look 32 24
ami.worry: They're all looking at us.
juni.dry: We stood in front of them yesterday and shouted. I expect they'd like the next bit.
ami.look: It's the doors I don't like. So many of them, and all shut.
juni.dry: You say *doors* the way other people say *bears*.
ami.dry: I like bears.
> look off
> move juni 32 26
> move ami 33 27
> face juni up
> face ami up
pella: Juni! AMI! You're standing next to each other! On *purpose!* Are you together?
juni.dry: No.
ami.dry: Yes.
juni.shy: Not *together*. Attached.
pella: That's what my mum calls it. Seeds, cakes, cider, news?
ami.grave: News. Has anybody here heard of the Twining?
> emote pella !
pella: *Oh.* Oh, that's a Nan and Dorrit question. They're in the Goose every night, at the table by the fire, having the same argument.
juni: What about?
pella: Nobody's ever stayed for the end.
> goal inn 4 8 Go to the inn, The Slow Goose, and speak to Hesper
> set pella0

# pella_out
[fair] > note
[fair] : The stall's shut up, with a cloth over it. There's a card. *Gone to look at a fiddler! Back after! Pella!*
[!fair] > note
[!fair] : The stall's shut up, with a cloth over it. There's a card. *At the old mill! Come quick! Not you! Well, all right, you! Pella!*

# hesper_out
> note
: Nobody behind the bar. There's a card propped on the pump. *Gone to the Market. Help yourselves. I'll know.*

# nan_out
> see twocups
: Two chairs, pushed back. Two cups, both still warm. Two pairs of slippers by the door, where there ought to be boots.

# pella
[pellaquest gotletters !lettersdone] juni.warm: Three letters, one stall-holder. They'd slid down behind old Margaret, at home.
[pellaquest gotletters !lettersdone] pella: Bill. Bill. And... oh.
[pellaquest gotletters !lettersdone] > see envelopes
[pellaquest gotletters !lettersdone] : Pella smells the third envelope before opening it. It smells of soap. Pella goes a remarkable colour.
[pellaquest gotletters !lettersdone] pella: It's from Annis, who makes the soap. I asked her to walk out with me. In *April!* And she says... she says yes.
[pellaquest gotletters !lettersdone] ami.warm: Then what are you doing talking to us?
[pellaquest gotletters !lettersdone] pella: Take this! Take anything! Mind the stall!
[pellaquest gotletters !lettersdone] > take letters 1
[pellaquest gotletters !lettersdone] > coins 70
[pellaquest gotletters !lettersdone] > heartseed
[pellaquest gotletters !lettersdone] > set lettersdone
[pellaquest gotletters !lettersdone] > end
[slept !letter !pellaquest] pella: Still no blood! I've got four coins on you! I'm not saying on *what!*
[slept letter !pellaquest !freed] pella: You came from the orchards, didn't you? Did you see any post?
[slept letter !pellaquest freed] pella: You're up at the orchards! Have you ever seen any post up there?
[slept letter !pellaquest] pella: I'm three letters short since last spring. The post boy says a tree ate them.
[slept letter !pellaquest] juni.worry: Which tree?
[slept letter !pellaquest] pella: The big old pear, he said, up on the Row. But he drinks.
[slept letter !pellaquest] juni.laugh: That's Margaret! She would.
[slept letter !pellaquest !freed] ami.look: Then we'll have a look behind her, next time we're at home.
[slept letter !pellaquest freed] ami: We'll have a look behind her when we get home.
[slept letter !pellaquest !freed] : At home, says Ami. Then she hears herself, and goes pink.
[slept letter !pellaquest] > set pellaquest
[!slept] pella: Best table's by the fire! Don't sit in Dorrit's chair! You'll know which! She'll tell you!
[fullmoon !shown] pella: It's the FAIR! It's by the noticeboard! I've put my corn in a dress! Don't tell anybody it's mine! They'll know it's mine!
[shown fair_won] pella: You WON! I shouted! I've gone all hoarse! This is me HOARSE!
[shown !fair_won] pella: You were ROBBED! I don't know who by! Everybody was very nice about it!
[lettersdone !fullmoon] pella: I'm seeing her on Sunday. I've washed the stall.
> shop pella

# s_fountain
juni.shock: That's the same as mine! That's exactly the same as mine. Gran won it off a duke, at cards.
ami.dry: Then who won this one?

# s_shut
[!freed] > note
[!freed] : Nobody in. A note says *Gone to my sister's until the pears stop crying.*
[freed] > note
[freed] : Nobody comes. There's a new note. *Back. The pears have stopped. Having a lie down.*

# s_mush
: A very small voice says, *No, thank you.*

# cot_shut
: No answer. There is a light on in the inn, and somebody in there is losing an argument with great enjoyment.

# s_notyet
[slept] ami.dry: She won't open till dark. And we shook on it. Your bit, then my bit.
[!nanstory] ami.worry: That's the Mere road. We don't even know what we're looking for yet.
[nanstory !slept] juni.worry: In the dark? With no sleep? Hesper's holding a room.
> move juni 27 41

# hesper
[!inn_in] hesper: Evening. Both of you. At once.
[!inn_in] juni: Two rooms, please.
[!inn_in] ami.dry: We can't. Forty steps.
[!inn_in] juni.grave: Two rooms *very close together*, please, with a thick wall.
[!inn_in] hesper: I've one room. It's got one bed in it. I could tell you a story about a cheese fair, but the truth is I've only ever had the one.
[!inn_in] > emote juni sweat
[!inn_in] hesper: You'll be wanting Nan and Dorrit, by the fire. The tied ones always do.
[!inn_in] ami.shock: You can tell?
[!inn_in] hesper: You both sneezed, love. Only one of you had a cold.
[!inn_in] > set inn_in
[!inn_in] > goal inn 12 8 Ask Nan and Dorrit about the Twining
[!inn_in] > end
[inn_in !slept] hesper: Room's up the stairs. Mind the third one, it's older than I am.
[inn_in !slept] > end
[won_cel !celpaid] hesper: It's gone quiet down there. I'd got used to the noise. Here, that's what I'd have paid a cat.
[won_cel !celpaid] > coins 50
[won_cel !celpaid] > give cider 2
[won_cel !celpaid] > set celpaid
[won_cel !celpaid] > end
[slept !cellarjob] hesper: You two hit things. I've rats in the cellar, the wrong sort. I'd pay.
[slept !cellarjob !freed] juni.dry: We're rather busy with the end of the world.
[slept !cellarjob freed] juni.dry: We only came in for a cider.
[slept !cellarjob] hesper: It's only the one flight of stairs.
[slept !cellarjob] > set cellarjob
[slept !cellarjob] > end
[freed !hes_end] hesper: The room's free, if you want it.
[freed !hes_end] ami.shy: We've got a bed.
[freed !hes_end] hesper: We've, she says. I'll put it on the board.
[freed !hes_end] > set hes_end
[fullmoon !shown] hesper: Everybody's out at the fair, arguing about marrows. They'll be in by nine, not speaking to each other. It's my best night.
[shown fair_won] hesper: There's the ribbon. I've had three people in here already to tell me they weren't really trying.
[shown !fair_won] hesper: No ribbon? Sit down. The people who win only ever have the one, and go home.
hesper: What can I get you?
> shop hesper

# cel_done
juni.soft: Sleep it off, you lot. Same as your cousins.
ami.dry: Do you know all the rats?
juni.dry: Socially.

# nan0
[!inn_in] nan: We're having a private argument, dear. Come back when you've seen Hesper, at the bar.
[!inn_in] > end
[nanstory] dorrit: Bed. Go on. You look like two halves of a bad night.
[nanstory] > end
> move juni 11 10
> move ami 13 10
> face juni up
> face ami up
nan: It was a Tuesday.
dorrit: It was a *Thursday*. You were wearing the hat.
nan: I wore that hat on Tuesdays.
juni.dry: Excuse me. Sorry. We've got... ow, don't, she's pinching herself to make me go faster.
> emote nan !
> emote dorrit !
nan: Oh, Dorrit. Look at them.
dorrit: I'm looking.
nan: They've Twined.
ami.grave: How do we get it off?
nan: You don't, love. She does. The old tree. When she's well, she lets you go. That's how it was the last time.
juni.worry: There was a last time?
> wait 400
dorrit: Forty-one years back. Linnet and Wick. They're on the board at the show, right up at the top.
nan: Linnet was Row, and all talk. Wick was Pack, and wasn't. They married that spring. *Nobody* had ever done that. Then Grandmother took sick, and they Twined, and they mended her. She let go of them, after.
nan: And they asked for it back.
> emote ami ?
ami.shock: They asked for this? On purpose?
nan: They liked the company.
> emote ami ...
dorrit: They had a year. Then Linnet caught a fever, and it was quick, and Wick was tied to her for all of it. Every bit. All the way down, and out the other side.
: The fire pops. Nobody at the table is arguing now.
nan: Wick threw her wedding ring in the Moonmere that same night, because she couldn't look at it. Then she walked in under Grandmother's roots and lay down, and she's never come up.
dorrit: And the Row said that's what comes of marrying the Pack. And the Pack said that's what comes of marrying the Row. It was twenty-five years before anybody shared so much as a barn.
juni.look: Till Gran.
ami.look: Till your gran.
> wait 400
juni.sad: Forty years. She's been grieving down there for forty years. Into the roots.
ami.look: That's what's in the pears.
juni.worry: But why now? They were sweet yesterday.
dorrit: Because the old tree's been swallowing it for her. Forty years of it. Even a tree that size gets full, love. Last night she got full.
juni.look: A house the day after a funeral. I said that. I said it tasted like that.
ami.look: So we don't burn it out.
juni.look: And I can't graft round it.
nan: Somebody has to go down there and get her to put it down.
dorrit: She won't hear you. People have tried. She hasn't heard a living soul since. But she'd know that ring in the pitch dark.
ami.grave: Then we fetch the ring.
nan: The Lady has it. The one who lives out in the Mere. She keeps whatever people let go of.
dorrit: She only takes callers after dark. But not tonight. Sit down. You're asleep on your feet, the pair of you, and you've a long walk tomorrow.
> set nanstory
> goal innroom 8 6 Go up to the room. It has one bed

# onebed
> move juni 7 7
> move ami 9 7
> face juni up
> face ami up
> see onebed
: It is a perfectly good bed. There is one of it.
juni: I'll take the floor.
ami.dry: Then I'll feel the floor.
juni.cross: *You* take the floor.
ami.dry: Then you will.
> face juni ami
> face ami juni
juni.dry: ...This is a very badly designed curse.
> see bolster
: Juni takes the bolster, and lays it down the middle of the bed, dead straight.
juni.grave: That's the border. That side's Pack. This side's Row.
ami.dry: Will there be a gate?
> emote juni ...
juni.cross: Do you want the wall, or the door?
ami.look: The door.
juni.cross: So you can be gone by morning.
: It comes out harder than she meant it. She'd have it back, if she could reach.
ami.grave: So whatever comes in gets me first.
: She says it as if it were nothing, and she is already taking off her boots.
> card junicup
juni.shy: I have to do my hair. If I don't do it at night then in the morning there are twigs.
: Juni sits on the edge of the bed with a wooden comb and starts at the ends. She tugs. Behind her there is a sharp little breath.
juni.worry: Sorry. Does it pull?
ami.shy: No. It... no.
juni: It's just I can't ever get the back.
> wait 500
ami.look: Give it here.
: The bed dips. Knees, either side of her. Ami gathers all that hair up in one hand, off the nape of her neck, and the air is cold there, and then it is not.
: She starts slowly. She has done this for horses, and wolves, and never once for this.
: The comb goes through, crown to ends, and Juni feels it, and Ami feels Juni feel it, and it comes back round to Juni sweeter than it left.
juni.shy: *Oh,* that's not fair.
ami.look: Hold still.
juni.shy: I'm trying to hold still.
ami.soft: You're shivering.
juni.shy: One of us is.
: The hand stops. It stays where it is, thumb just under her ear, over the place where the pulse is. There are two pulses there. They are keeping time.
? Lean back into her hand => lean
? Say her name => name
? Say good night, while you still can => night
= lean
: Juni leans back. An inch. It is the longest inch in the Vale.
: For one breath there is all of Ami against all of her back, warm through two thin shirts, and nobody pretending it's about hair.
ami.soft: Juni.
juni.shy: Mm.
ami.worry: I can't tell if that's you or me.
juni.shy: No. Me neither.
> go on
= name
+ > set c_name
juni.soft: Ami.
ami.shy: Don't say it like that.
juni.worry: Like what?
ami.shy: Like it's got *corners*. Like you're going to keep something in it.
> go on
= night
juni.soft: Good night, Ami.
ami.shy: Yes. Good. Night. Yes.
: Ami gives her back the comb by the wrong end.
> go on
= on
: So they lie down, back to back, with the bolster in between them. It's only feathers. They both know the exact size of it.
> card off
> fade out 1200 candle
: Ami has never slept in the same place twice. She lies and listens to somebody else's heart going, inside her own chest, slowing down.
: Neither of them sleeps. Each of them knows it. Neither of them says so.
> set slept
> heal
> place juni 8 7 down
> place ami 9 7 down
> then morning

# stairs_wait
[!inn_in] juni: We can't just walk upstairs. We'd better speak to Hesper, at the bar.
[inn_in] ami.dry: Not yet. Nan and Dorrit first. We didn't walk all this way for a bed.

# morning
> title Four Nights | Sill, in the morning
> fade in 1000
> card amicup
: When Juni opens her eyes the bed is warm, and there is an arm over her, and it is not hers.
: It is there for exactly as long as it takes Ami to wake up.
> card off
> emote ami !
ami.dry: I was cold.
juni.warm: You weren't, you know. I'd have noticed.
ami.cross: *You* were cold.
juni.warm: I've never been warmer in my life.
> see bolsterfloor
: The bolster's on the floor, on the far side of the room. Nobody owns up to it.
> sound blunt 0.4
hesper: It's gone eight! There's eggs! And there's a lantern here, for tonight. She likes to see what she's getting.
> see onefork
: Hesper's lantern is on the mat outside. So are two plates and one fork.
> give honeycake 1
> give tonic 2
juni.look: *Tonight*. The Lady only takes callers after dark. That's ten hours.
ami.dry: Ten hours. Forty steps.
juni.grave: Then I'm going home, to see to my trees. The whole Row will be out of its mind.
ami.grave: I'm going up to see my wolves.
> wait 500
juni.cross: You can't.
ami.cross: *You* can't.
> wait 500
juni.dry: ...Your bit, and then my bit?
ami.dry: Your bit first. You'll only fidget.
> set day2
> goal orchard 31 19 Juni's hour. Go home to the orchard, by Rootway from the big oak in Sill

# bed_after
ami.look: Somebody's made it.
juni.shy: Shame.

# bog
> look 24 24
juni.worry: Is that path or pond?
ami.dry: Yes.
> face ami juni
ami.grave: Walk where I walk. If you sink, I'll know.
juni.shy: Because you'll be watching?
ami.dry: Because I'll have wet feet.
> shake 0.7
juni.shock: Ami. The pond's got up.
> fight bog
> set bog
juni.worry: It's in my boots. It's in my ears.
ami.dry: I know. I can feel your ears.
> goal mere 27 29 Cross the causeway in the middle of the Moonmere

# mp_chest
> see receipt
: A box somebody hid from the Lady. It didn't work. She has left a receipt.
> give cider 1
> give s_pumpkin 2
> coins 30
> set mp_chest

# mp_stone
> note
: *Here lies Tobias Fenn, who said it was only ankle deep.*

# cold
> look 27 26
> see causeway
: The causeway is under water for the last twenty yards. Black water, and very still, with the whole sky lying in it.
ami.dry: It's not deep. It's just cold.
juni.worry: How cold?
> anim ami hurt 6
> wait 300
: Ami puts one foot in. On the bank, in dry boots, Juni says a word her gran did not teach her.
> idle ami
juni.cross: You could have warned me!
ami.dry: I did. Just then. That was the warning.
? Take her hand => hand
? Run at it, yelling => run
= hand
> move juni 27 34
> move ami 28 34
: Juni gets hold of her hand. It is a sensible thing to do. The heat goes up both their arms and sits there, unreasonably, all the way across.
ami.shy: That's better.
juni.shy: That's only so we don't slip.
ami.dry: I know what it's for.
> go on
= run
> move juni 27 33 run
juni.shock: *Aaaaaaaah!*
ami.shock: *Aaaaah*, why, *why?*
juni.laugh: It's worse if you're slow!
ami.cross: It's worse because there are *two of us!*
> go on
= on
> set cold

# sorrow
> look 27 26
> see onwater
: There are people standing on the water. They are made of the sort of light that gets in round a door.
juni.worry: Who are they?
ami.look: Not who. What. It's things people never said. They drop them in here so as not to carry them home.
: The nearest one turns its face to Juni. It has no face.
ghost: I left a lamp on for you. Every night. I left a lamp on.
> emote juni ...
: The next one is looking at Ami.
ghost: You could have stayed. You only had to say.
> wait 500
: It hits Ami somewhere under the ribs. Juni feels it land. She puts herself in front.
juni.cross: Right. That's enough of that.
> fight sorrow
> set sorrow
> face juni ami
> face ami juni
juni.worry: Who was that one? That was talking to you?
ami.look: Nobody. Everybody. I've left a lot of places.
juni.sad: Before they could ask you to stay.
ami.sad: Before I could find out if they would.
> wait 500
juni.soft: That's the saddest clever thing I ever heard.
> goal mere 27 15 Find the Lady, on the island

# lair_in
juni: Knock first.
ami.dry: On what?
juni.warm: Hello? We've come about a ring!
> goal lair 13 15 Speak to the Lady
> goto lair 13 21 up

# lair_after
juni: She said come back any time.
ami.worry: She said it with a lot of legs.

# lady
> move juni 12 14
> move ami 14 14
> face juni up
> face ami up
> look 13 9
queen: Mind the hats.
> see thousand
: There are a thousand things in here, in rows. Hats. Keys. A cradle. One dancing shoe. Every one of them has been dusted.
queen: Two callers on one thread. How economical. What have you come to let go of?
juni.grave: Nothing. We'd like something back. It's a ring. Silver. Somebody threw it in here forty years ago. Her name's Wick.
queen: It belongs to *me*. She opened her hand. That is how it works. People open their hands, and then they are so surprised.
ami.cross: She was out of her mind. You don't keep what somebody drops when they're falling.
queen: You're the one who leaves things. I have a whole shelf of you.
> emote ami ...
juni.grave: What do you want for it?
queen: Oh, I'm not unkind. I'll give it to you. And I'll do you a kindness besides.
> wait 300
> see legthread
: One long leg comes down between them, very gently. The thread lies across it, gold and silver, humming.
queen: I could cut this. Here. Now. It wouldn't hurt a bit. You'd feel nothing but yourselves, ever again. Shall I?
: It is what they came here wanting. All either of them has to say is *yes*.
> wait 1300
> emote juni ...
> wait 900
> emote ami ...
> wait 700
: Nobody says it.
queen: Well, well. That was a very long silence.
ami.grave: If you cut it, the tree dies.
juni.shy: That's right. The tree. That's why. Because of the tree.
queen.warm: Of course it is, my darlings. How lovely. I don't believe I have one of those.
> shake 0.8
queen: I think I'll keep you both.
> fight queen
> flash #dfe6ff
[!e_queen_hat !e_queen_hands] queen: Stop! Stop. Mind the hats.
+ [e_queen_hat] queen: That's my second best. ...Nobody ever gives me one *back*.
+ [e_queen_hands] queen: There's nothing in them. People always come here with something in them.
: She has drawn in all her legs. She looks a good deal smaller. She looks like somebody who has been alone with a lot of shoes for a long time.
queen: Nobody ever fights me for a thing. They come here to be rid of it. They cry a little and they go home lighter. You wouldn't let go of it even to hit me.
juni.soft: You could have visitors, you know. If you didn't eat them.
queen: ...Could I?
juni.warm: People like a museum.
> sound chest 0.5
> give ring 1
> set ring
> see ring
: Plain silver. It is worn thin on one side, where a thumb used to turn it.
queen: Tell her I kept it polished.
> goal mere 14 37 Get dry. There's a fire on the west shore
> fade out 700
> goto mere 27 17 down
> then drynow

# drynow
juni.laugh: We've got it. We've got it! We've got... I can't feel my feet.
ami.worry: I can. They're awful. Come on, there's dry ground round to the west.

# dryoff
> move juni 13 38
> move ami 15 38
> face juni ami
> face ami juni
> set dried
juni.shy: We're soaked. We have to get out of these. I'm not being forward, I'm being a farmer.
ami.dry: There's one blanket.
juni.dry: Of course there's one blanket.
> fade out 900 moonlit
> see drying
: So the clothes hang steaming on a branch. And there is one blanket, and two druids inside it, back to back, with their knees up, not looking.
: Along the whole length of her spine Juni has somebody else's spine. It is very warm. It goes on for ages.
ami.shy: Don't turn round.
juni.shy: I'm not turning round.
ami.shy: You're thinking about turning round. I can feel it.
juni.shy: That's not me.
> wait 600
: The fire settles. A long way out on the water, a fish thinks better of it.
ami.shy: ...It's not me.
juni.look: Somebody in this blanket is thinking about it.
: There is a wanting in there with them. Juni can feel it. It is low and slow and golden, like the last of the light coming down an orchard. It has no name on it. It could be anybody's.
juni.worry: Doesn't it frighten you? Not knowing which of us it is?
ami.worry: Yes.
juni.worry: What if it's only the thread doing it?
ami.look: Then in three nights it'll be gone, and we'll be very embarrassed.
juni.soft: And if it isn't?
: Ami does not answer that. But she lets her head tip back, slowly, until it is resting against Juni's. And she leaves it there.
> wait 500
: *She's leaving it there,* thinks Juni. *She's not even near the door.*
> fade in 1200
> heal
> goal clearing 21 22 Take the ring to Grandmother. The Rootway by the shore will get you there
`;
