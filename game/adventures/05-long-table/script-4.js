export default String.raw`
# fish_first
juni.worry: That's a proper hook. Only, you *talk* to them.
ami.dry: I talk to everybody. I still want my supper.
+ juni.shock: So you'd eat anybody?
+ ami.look: Not the clever ones, if I can help it. If it can hold a grudge, I leave it alone. That's about it.
+ juni.worry: And the rest?
+ ami.soft: All animals eat, Juni. I'm not standing outside being sorry about it. I'm one of them.
juni.warm: And what's the float?
ami.dry: It's a radish.
juni.worry: Why?
ami.dry: I had a radish.
: Cast, and wait. It'll bob a bit when they sniff at it. That's nothing. **When it goes right under, tap to set the hook.** Then hold to reel, let go to ease off, and keep the mark in the green.
+ : *They have a fishing pole now. Any pond will do: stand at the edge, and press Fish.*

# fish_hook
juni.look: There's a hook on it. What happened to the knot?
ami.dry: They kept letting go.
juni.worry: I thought you didn't like to. When you've talked to them.
ami.soft: I like supper. All animals eat, Juni, and I'm one of them. I leave the clever ones alone, if I can. That's about it.
: Hold to reel, let go to ease off, and **keep the mark in the green.** Too tight, and the line snaps. Too loose, and the hook falls out.
: *They can fish in any pond now. Stand at the edge, and press Fish.*

# cow1
> set cow1
> see cow
: Duchess looks them over. She's been told there would be staff.
juni.warm: Hello, your ladyship.
ami.dry: She says the grass is adequate.
juni.worry: Does she like us?
ami.warm: She likes *you*. She says I walk like somebody who's about to be somewhere else.
> wait 500
ami.soft: I've told her I've stopped.

# sit_bench
> see petals
: Beatrice drops a petal on each of them, and one on the bench, in case.
[ev_bench] juni.warm: It still says it. I checked.
[!ev_bench !tired calm] > then ev_bench

# ev_bench
> set ev_bench tired
> place juni 12 12 down
> place ami 14 12 down
: It's a good bench. It's long enough for four. They're using up about a quarter of it.
juni.look: I've been wanting a bench here since I was six. I used to sit in the grass, and pretend I'd got somebody to sit with. I called her Margaret.
ami.soft: You named a tree after her.
juni.shy: I named *three*.
> wait 500
> see benchcut
: Ami turns the knife over in her pocket. She doesn't take it out. Then she does take it out, and leans over, and cuts something in the arm of the bench, very small, with her shoulder in the way.
juni: What does it say?
ami.shy: It doesn't say anything.
: Juni feels along it with her thumb. *THIS WAY*, it says. The arrow's pointing at her.
juni.soft: ...Ami.
ami.shy: It's so I can find it in the dark.

# ev_lamps
> set ev_lamps tired
> place juni 6 8 right
> place ami 8 8 left
juni.warm: So, the lamps. For the post.
ami.dry: Yes.
juni.warm: He comes at noon.
ami.shy: It might be a dark noon.
> see lanelamps
: They're down the lane, four of them, burning away at nobody. You can see them from the hill. You can see them from a good long way up the hill, in fact. Juni went up and looked.
juni.soft: You used to find your way by stars. You told me. You said, they're good, because they don't mind if you're coming or not.
ami.look: They are good.
> wait 600
ami.soft: I just thought I'd like some that did mind.

# ev_pond
> set ev_pond tired
> place juni 6 8 right
> place ami 8 8 left
> see frogs
: They were only going to fish until dark. But then there were the frogs. And then it was warm, and nobody was about, and the pond's just about as deep as Juni.
juni.shy: I'm only putting my feet in.
ami.dry: You've taken off your boots.
juni.laugh: That's how it's done!
ami.dry: And your bodice.
juni.warm: I don't want to get it wet, Ami.
> fade out 900 moonlit
: There's one large splash, and then after a bit there's another. The frogs stop to listen.
> hot
: The water's black, and silky, and warm on top and cold underneath. Juni's shoulders come up out of it like two moons. Ami swims round her once, the way a fox goes round a henhouse.
juni.warm: I can feel you deciding.
ami.warm: I'm not deciding. I'm swimming.
: She goes round again. It's a smaller circle. Her hair's floating out behind her, and the end of it trails across Juni's back like weed, and Juni jumps.
juni.shy: That was *cold*.
ami.warm: Was it? I'll come and see.
: She doesn't, though. She goes under. The rings close up over her, and the pond goes flat, and there's Juni all by herself with the frogs, trying to look in every direction.
> wait 1000
juni.shy: Ami? ...Ami, I know you're down there. I can feel you *laughing*.
> wait 800
: There's a warm hand round her ankle. Then there's a mouth at the back of her knee, and it comes up through the dark like a bubble, a bit at a time, without any hurry, until Ami breaks the surface an inch from her nose.
ami.soft: Hello.
juni.shy: You were a long time.
ami.warm: There was a lot of you on the way.
> wait 500
: There's nothing to stand on just there, so they have to hold on to each other. Everything slides. It's like trying to hold the moon. They kiss, and they sink, and they have to stop kissing to kick, and it makes them laugh into each other's mouths.
: Then they find how to do it. Juni gets one arm over the planks at the edge. Ami's thigh goes between hers, and the pond takes all their weight. Neither of them's laughing.
> wait 600
juni.shy: Oh. That's...
ami.soft: Slowly. If we go fast it makes a splash.
: So it's slow. The water won't let it be anything else. It pushes back at everything, softly, and it carries every small movement on a good while after they've made it. There's only the slap of it against the wood, and it's keeping a sort of time.
juni.shy: Somebody'll... the frogs...
ami.warm: Let them learn something.
> wait 500
: Down below it's cold, and up here it's cold, and in between there's a warmth coming up through the pair of them like a spring through mud. It's been on its way for a long time. Juni's got her mouth against Ami's wet shoulder, trying to be quiet. It's going very badly.
: The slap of the water gets quicker. The moon's broken up into little bits all round them, and not one of the bits will hold still.
ami.soft: Don't be quiet. There's nobody for a mile. Let me hear you.
> wait 900
: Right at the top of it Juni forgets to hold on to the wood. Ami forgets to swim.
> flash #cfd8ff
: They go under together, wrapped up tight, and for one long moment there's nothing in the world but two hearts, very loud.
> wait 1400
: Then up, and air, and the two of them gasping like people who've been rescued.
: The rings go out across the pond and touch the far bank, and come all the way back.
juni.laugh: The frogs have stopped.
ami.warm: They're taking notes.
> cool
> fade in 900
: They come home over the grass, in one blanket, walking like something with four legs. Juni has duckweed in her hair. There's a leaf on Ami somewhere, and Juni says it's going to take a very thorough search.

# ev_mirror
> set ev_mirror tired
> place juni 8 6 up
> place ami 10 6 up
> see mirror
: It's as tall as the door. It's the first time either of them has ever seen the two of them.
juni.shock: Oh! I'm so much *taller* than you! Has it always been that much?
: Ami doesn't say anything. She's never owned a mirror. She knows her own face from ponds, and it's always been moving.
ami.shy: Is that what I look like? When I look at you?
juni.warm: What do you look like?
ami.soft: Like that.
> wait 700
: Juni looks. She sees what Ami's looking at. So then of course they both go red, all four of them.
juni.warm: I see it all the time. I've got the best seat in the house.
> wait 400
: She gets behind her, and has to bend her knees to get her chin on Ami's shoulder. She starts on the top button. Ami watches the hands do it. She watches herself be watched.
ami.shy: ...I don't know where to look.
juni.warm: Take your time. Look at all of it.
> fade out 1000 candle
> hot
: The buttons go all the way down. Juni goes slowly, and she tells her what she sees, out loud, low, right against her ear.
juni.soft: There's this. This bit here, where your neck goes into your shoulder. I've lost whole mornings to that.
ami.shy: You haven't.
juni.soft: I put salt in the porridge twice. You ate it.
: Her finger goes along it as she says it. Ami watches the finger. She feels it, and she sees it, and the two don't quite happen at the same time.
> wait 500
juni.soft: And this. And oh, look at this.
: Ami looks. She's looking at a stranger with her dress coming down, and two freckled hands on her bare skin, going lower. The stranger's breathing rather fast. She's got no idea what to do with her face.
ami.shy: I can't. It's too much. I'll look at you instead.
juni.warm: You can do that any day. Look at her. I'll introduce you.
> wait 700
: So she's introduced. It takes a long time, because Juni won't leave anything out. She does the ribs, and she does the hips. She's got something to say about the backs of the knees, and she has to go down there to say it.
ami.shy: You can't even *see* those in the glass.
juni.warm: No. I just wanted to.
: By the time she comes up again, Ami's forgotten to be shy. She's leaning back, with all her weight on somebody who carries crates. She watches those hands start down again, and this time she knows where they're going, and so does the woman in the mirror.
> wait 700
: They stop, just short.
ami.shy: Why've you stopped?
juni.soft: You shut your eyes.
: She opens them. The hands go on.
> wait 500
ami.shy: Don't stop talking.
juni.soft: I'd no plans to. You've gone pink, just here. It goes all the way down. You bite your lip on this side, did you know that? Only ever on this side.
: She sees it. She sees her own mouth come open, and the black ribbon jump with her pulse. She's one hand flat on the glass, and it's making a mist round the fingers. The other's gripping Juni's wrist, to keep it exactly there.
> wait 600
: She feels it climb, and then she sees it climb, on her own face, half a breath behind. She'd always thought she must look like somebody losing a fight.
ami.shy: Juni. I look...
juni.soft: I know. I *know* you do. Stay and see.
> wait 700
: She looks like somebody being given something.
> wait 1000
> flash #ffd9b0
: At the very end she does shut her eyes. She can't help it. She sees it anyway, from behind, over her own shoulder, through somebody who thinks she's the loveliest thing in the Vale.
> wait 1400
: Juni holds her up until her knees have come back. There's a whole handprint on the glass, and it takes its time fading.
ami.shy: ...Do I look like that every time?
juni.warm: Every time. Why d'you think I leave the candle lit?
> wait 500
ami.warm: Swap round. Stand on your book.
> cool
: It's a very good mirror. They hang a shirt over it in the end, because it was *smirking*.
> fade in 900

# ev_clock
> set ev_clock tired
> place juni 6 8 right
> place ami 8 8 left
> see clock
: It's ticking. Neither of them can get used to it. It stopped the night Juni's gran died, at twenty past four, and Juni's never liked to touch it.
juni.look: I thought it'd be sad.
ami.worry: Is it?
juni.soft: It's loud.
> wait 500
: Ami listens. She's lived her whole life by the sun. She's never stopped anywhere long enough to need the time.
ami.worry: What does it do?
juni.warm: It tells you how long you've been here.
> wait 700
: It comes round to twenty past four in the morning. They're awake. They've stayed up to see. It gets to the place where it always stopped, and they both hold their breath, and it goes *tick*, and carries on.
> wait 600
juni.soft: Oh, well done.
: Ami thinks she's talking to the clock. Then she feels along the thread, and finds out that she isn't.

# ck_soup
juni.worry: Well?
ami.soft: It's hot. It's got bits in it. Somebody cut up the bits.
juni.warm: That's how it gets to be soup.
> see soup
: Up in the hills you eat things in the order you find them. Ami has a third bowl, in case she's got it wrong.

# ck_eggs
> see hoteggs
: The peppers are the hot sort. Juni has always been able to eat them. Ami, it turns out, hasn't.
ami.grave: I'm fine.
juni.laugh: Your ears have gone red.
ami.dry: They're *your* ears. I'm only wearing them.

# ck_slaw
> see slaw
: It's so sharp that they both shut one eye. It's the same eye.
juni.shock: That's horrible.
ami.dry: Is there any more?

# ck_pie
juni.warm: My gran used to say you could tell if somebody was going to stay by whether they ate the crust.
> see crust
: Ami has eaten the middle. She looks at the crust for quite a long time. It's only a crust.
: She eats the crust.

# ck_chowder
ami.worry: How do you get it off the cob?
juni: You use a knife.
ami.dry: I've been using my teeth.
> wait 400
juni.shock: ...For the whole pot?

# ck_tart
> see tart
: One tart, and two forks. The second fork has never been used. It's out for the look of the thing.

# ck_stew
juni.warm: It's got everything in it. That's the whole idea.
ami.dry: Has it got a button in it?
juni.shy: It *might* have a button in it.

# ck_bread
> see loaf
: The first loaf comes out of the oven, and the smell goes through the house like good news.
juni.worry: You've got to let it cool. It'll be better if you let it cool. Ami. It'll give you a stomach ache.
: It gives them both a stomach ache. It's worth it.

# ck_pancakes
> place juni 9 7 up
> place ami 10 7 up
> see pancakes
: You can't really eat pancakes in bed. There's nowhere to put anything. There's honey on the pillow, and the jug's gone over, and somebody's got a strawberry down her front.
juni: I'll get a cloth.
ami.warm: Don't get a cloth.
> wait 500
: Juni doesn't get a cloth.

# ck_chips
> place juni 6 10 down
> place ami 7 10 down
> see chips
: They were going to save some. They take the paper out on the back step, just to see if they're done.
juni.shock: Hot! Hot, hot, hot...
ami.dry: Then put it down.
juni.laugh: I can't, it's lovely!
: They burn their fingers. They burn their mouths. After a while there's just the one, sitting in the corner of the paper.
juni.soft: You.
ami.soft: You.
> wait 500
: Ami puts it between her teeth, and leans over, and waits.
juni.warm: ...Well, that's just sensible.

# ck_notmush
juni.warm: Leeks, milk, a bit of butter. No friends of anybody.
> see redhat
: Through the window, down by the gate, a small red hat goes by. It slows down. It sniffs. It goes on again, looking relieved.

# ck_hotpot
> see hotpot
: You never wash the pot. Hanne's quite clear about that. There's a bit of every supper in it that she ever made.
ami.soft: It tastes like being eleven.
> wait 500
: She doesn't go on. But she's got her foot on top of Juni's, under the table, and she leaves it there until it goes numb.

# ck_fishpie
> see fishpie
: Juni's done the pastry with a little fish on the top. It's got eyelashes.
juni.worry: I can't eat it now. It's looking at me.
: Ami turns it round, and eats the face first. She says that's only manners.

# ck_lobster
> see lobster
: Dorrit's lent them two bibs. They've got ducks on.
juni.worry: How do you get in?
ami.dry: You hit it.
> shake 0.4
: There's butter on the ceiling. There's butter on everything. It takes them until bedtime to get it off each other, and it needn't have taken half as long as that.

# tl_bud
: Hesper puts another log on, and drops her voice.
> see blight
hesper: The way *I* heard it, it was as big as a church. It had teeth in its leaves. It had eaten a horse, and it was wearing the hat.
juni.dry: It was about so high.
hesper: Who's telling this?
> fight tl_bud
> dare bud

# tl_rats
hesper: Four hundred of them. In my own cellar. They'd got a flag.
ami.dry: There were four.
hesper: Four *hundred*.
> fight tl_rats
> dare rats

# tl_queen
hesper: The Lady wasn't being polite, that night. Not the way I tell it. She'd had a letter from her mother.
> fight tl_queen
> dare queen

# tl_wick
: Hesper doesn't make a joke of this one. She turns the lamp down.
hesper: They say trees dream. They say the old one still has that dream now and again, the bad one, with the woman in the roots. And somebody has to go in, and be there when she wakes up.
> fight tl_wick
> dare wick
: Then it's only the fire again. Hesper pours three small ones, and nobody's charged for them.

# tl_reg
hesper: He came up out of the floor. He was nine foot tall, and there was ink where his eyes should be, and he said, *Have you filled in the form?*
juni.warm: He's actually very nice. He sent us a card.
hesper: Did he stamp it?
juni.shy: ...Yes.
> fight tl_reg
> dare reg

# tl_aunt
hesper: And the whole time, underneath them...
: She lets it hang there. Somebody at the back lifts up his feet.
> fight tl_aunt
> dare aunt

# tl_vow
hesper: It was a wedding dress, with nobody in it. And it came up the aisle all by itself.
: Dorrit says that she's been to weddings like that.
> fight tl_vow
> dare vow

# tl_coll
hesper: He had one of everything. He had a drawer with your name on it. And he'd left the drawer open.
> fight tl_coll
> dare coll

# tl_lens
hesper: It was an eye as big as this room. If it looked at you, you caught fire. If it looked at you *twice*...
ami.worry: What?
hesper: I don't know. Nobody's ever told me. It's a good line, though, isn't it?
> fight tl_lens
> dare lens

# tl_night
hesper: You all know this one. You were all in it. We'd every candle in the house lit, and I thought, it can't go on for ever. And then I thought... well, why can't it?
: Outside it's just an ordinary evening. All the same, one or two people move their chairs in.
> fight tl_night
> dare night
`;
