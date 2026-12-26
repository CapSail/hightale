export default String.raw`
# y_gut0
> see drainslime
: Something fat and green slides out of the pipe, and sits down in the way. It's what Slate's been putting down the sink. There's a bat riding on it.
ami.cross: I'm not in the mood.
> fight y_gutter
> set y_guttered
: It goes back up the pipe. It has the sense to take the bat with it.
: It's a long time since she's fought anything on her own. She keeps leaving a space on her left.
> goal drains 24 29 Follow the roots, further down

# y_wall0
[y_wall] > note
[y_wall] : *HOW ARE YOU.* It's the only one that nobody ever answered. It's the only one that isn't a question from *them*.
[y_wall] > end
> set y_wall
> see redroots
: Here they are. They're down through the roof of the tunnel, pale, and new, and still growing while she looks at them. Juni's roots. They've got that bit of red in them, like her hair.
: They're growing along the old ones' holes. There are hundreds. Each hole's as wide as a door, and quite clean. Nobody dug these out. Whatever was in them got up, and left.
> wait 700
> see wallwords
: And there's writing on the wall. It isn't chalk. It's been *pressed* there, by something slow, from the other side, for a very long time. It's all the things that people ever said to them.
> note
: *SHADE PLEASE. MORE SHADE. LESS SHADE. HOLD THIS. HOLD THIS UP. CAN YOU TAKE A SWING? CAN YOU TAKE A TRAM? DROP FEWER LEAVES. BE TALLER. DON'T BE SO TALL. STAY THERE.*
: It goes on for about half a mile.
> wait 700
: Right at the end, low down, there's one more line. It's in a different hand. It's as if somebody had been trying it out, to see how it would look.
> note
: *HOW ARE YOU*
> wait 900
ami.sad: Nobody ever asked them.
> wait 500
: She thinks about a wood in two straight lines. She thinks of an old man with moss in his beard, who'd been asked if he was all right, and hadn't known the word.
ami.shock: They *walked out*.
> wait 700
> see notefloor
: Behind her there's a rustle, like a drawer full of paper. When she turns round there's nobody there. There's a single note, on the wet floor. It's still warm. *Could you just,* it says.
: She doesn't pick it up.
> goal standing 22 18 Alder. He got out. Ask him how

# y_alder2
> set y_told
> move ami 21 18
alder: Where is she? The one who wouldn't sit down?
ami.sad: She's got her feet in your street.
> wait 900
: He shuts his eyes.
alder: How many are asking?
ami.grave: All of them. You got out. How did you get *out?*
alder: We'd had enough. It took all of us, on the same night. We'd had two hundred years of it, and we'd learned how to say one word. She hasn't learned it. She's *new*. She still thinks it's love.
> wait 600
ami.sad: I pulled her.
alder: That's asking.
ami.sad: I told her to come home.
alder: That's asking too. It's a good one. But it's one more voice, and she's got a thousand, and she's so tired that she can't tell yours from theirs. She'll only try to do it for you. She'll go in deeper, trying.
> wait 700
: Ami sits down in the leaves, all at once, like something that's been dropped.
ami.sad: I need her back.
: He looks at her. He's not unkind.
alder: There you are, you see.
> wait 1000
: It's a while before she says anything. It's getting light behind the hill.
ami.look: I don't, though. Need her.
alder: No?
ami.grave: I was all right. I was, I did nine years of it. I can find my own food, and I can sleep in a tree. I don't *need* her for one single thing.
> wait 700
ami.soft: I just like it when she's there.
> wait 900
> see treesturn
: All down the rows, very quietly, one after another, the trees have turned round.
alder: Say that again.
ami.soft: I like it when she's there. She needn't be doing anything.
> wait 700
alder: Two hundred years, and I never heard that one.
: He gets up. It takes a long time, and most of him stays where it is, and then thinks better of it.
alder: Go and tell her. Don't you *ask* her. You tell her that, and then you sit down, and you shut up.
> wait 400
alder: And mind the thing in the coat. It's been there longer than any of us. It isn't anybody. It's only the asking, with nobody inside it.
> goal slate 28 27 Go back to Juni. Don't ask her for anything

# y_ask0
> move ami 27 27
> face ami juni
: The whole of the Great Street's full, from wall to wall. Nobody's pushing. They've all got their bits of paper. They're very patient.
> see papercoat
: There's somebody standing right behind Juni, close, like a tailor. It's tall, and it's got a long pale coat on. The coat's made out of notes. There isn't any face in the hood.
> spawn asking 28 25 down
> wait 700
asking: *Is it about your turn? There's a queue. She's so good at it. She'll just be a minute.*
> wait 500
: Ami doesn't even look at it. She walks past the first three hundred people. She gets to the front.
juni.warm: Hello. What can I do for you?
> wait 900
: She doesn't know her. She's got bark up to the collar, and leaves in her hair, and her lips are cracked, and she's *smiling*. She'd do anything. She'd say yes to anybody at all.
? "Nothing." => nothing
? Just sit down => sit
= nothing
ami.soft: Nothing.
> go on
= sit
: Ami doesn't say a word.
= on
> move ami 27 27
> face ami down
: And she sits down. She sits on the road, with her back against what used to be Juni's shins.
[visit1] : She did it once before, against the leg of a chair, the day she came back to Juni's kitchen.
> wait 1000
juni.worry: ...What do you need?
ami.soft: I don't need anything.
> wait 700
juni.worry: You must want *something*. Everybody does. Is it your back? Is it a window box?
ami.soft: No.
> wait 900
: The queue's getting restless. The thing in the coat has bent down. Its sleeves rustle.
asking: *There's a lady waiting...*
> wait 600
juni.look: Then what have you come for?
> wait 1000
ami.soft: I like it here.
> wait 700
ami.soft: That's all. You needn't do anything. You needn't be good at it. You could be rotten at it. You could never mend another thing for anybody as long as you live, and lie on the floor all day, and I'd come in, and there you'd be. And I'd think, *oh good.*
> wait 1200
: Somewhere a very long way down, in under the stones, something stops pushing.
> wait 900
juni.sad: ...Not even breakfast?
ami.warm: I'll do breakfast.
> wait 700
: Her chin's gone. Her whole face goes. It comes up through the bark like water through a crack, and it's Juni's, and it's *exhausted*.
juni.sad: Ami. Ami, I can't feel my feet.
ami.soft: I know.
juni.sad: I'm so tired. I'm so *tired*. I didn't know how to stop. They were all so nice.
> wait 600
ami.soft: You don't have to know how. I've got you. I'm not asking.
> wait 700
> set y_free
> flash #d8ffc0
> burst 28 26 leaf
> shake 1
> see rootsup
: And her roots let go. They come up out of the Great Street of their own accord, one after the other, as you'd take your hand out of a glove. And she drops. There's somebody sitting exactly there to land on.
> party juni ami
> place juni 28 27 down
> place ami 27 27 right
> face juni ami
> wait 1000
: The thread comes on like a lamp. It's humming. It's a bit flat. It's like bees.
> wait 900
asking: *Oh, now. Who's going to do it, then?*
> wait 500
: Nobody's holding on to Juni any more, so there's nothing holding *it*. It stands up straight. It's taller than the lamps. All the notes in the coat have started to flap.
asking: *It's only a small thing. It's only ever a small thing. EVERYBODY'S COUNTING ON YOU.*
: Juni looks up at it, out of Ami's lap. She's got no shoes on, and there's a twig up her nose. She says a word that she's never said before, in that voice, to anybody.
juni.cross: No.
> wait 700
ami.warm: Ooh. Do it again.
juni.grave: *No!*
> fight y_ask
> then y_after

# y_after
> set y_done
> unset y_lock
> unspawn asking
> shake 1
> burst 28 25 gold
> see papersnow
: It goes up like a pillow. For a whole minute it snows paper, all down the Great Street, sixty years of it. And when it's done there's a coat on the ground. There's nobody in it. There never was.
> wait 900
: People are looking at their hands. They've all got a bit of paper. Nobody can quite remember what it was that they wanted so badly.
> wait 600
: Juni gets up. She has to hold on to Ami to do it. She's white, and she's shaking, and she looks round at all of them, all the way back to the corner.
juni.sad: I can't do it. I'm sorry. I thought that I could, and I can't. I can't do any more today. I might not tomorrow, either.
> wait 1000
: It's awful. You could hear a pin think.
> wait 700
> see onechair
: Then somebody comes out of the front of the crowd. It's the old lady from number nine. She's carrying a kitchen chair. It's nearly as big as she is. She puts it down behind Juni's knees, and pushes.
> wait 600
: Juni sits.
city4: How are you, dear?
> wait 1200
: And that does it. She's been wonderful for days. She puts both hands over her face, and howls.
> wait 700
: Nobody asks her to stop. A man goes away, and comes back with another chair. The baker's got a tray. Someone's put a blanket on her. And then they all just... stand about. They've got nowhere to be. It's six in the morning. They start, rather shyly, to say hello to each other.
> wait 900
provost: May I... I don't want to disturb you. I've brought a question. It isn't for you.
: He's come out without his hat. He gets down on his knees in the road. It takes some doing. He puts his face close to a little green thing, inside a fence made of rulers.
provost: Good morning. I'm the Provost. I ought to have come before. How... how are *you?*
> wait 1200
> flash #e8ffd0
> burst 28 24 leaf
> sound faerie 0.6
: You'd think that it had been holding its breath for sixty years.
> spawn sprig 30 25 left
> wait 700
> see bigtree
: It goes up past his nose, and past his hat, if he'd had one. It goes up past the lamps. It puts out one branch, and then forty, and then it can't stop. There's a sound that nobody under sixty has ever heard, and all the rest of them had forgotten. It's wind, in leaves.
> wait 900
: And there's a girl standing under it. She's green all over. She's got her arms out to see how long they are.
sprig: Nobody ever *asked!* I'm very well, thank you! I'm *enormous!* How are *you?*
> wait 800
: The Provost starts to answer. He gets as far as *I'm*. And then the Provost of Slate sits down in the road, and tells a tree all about it.
> wait 1000
> fade out 900
> see treewalk
: They come in that evening. They come down the city road in two straight lines, as quiet as cows. Nobody sent for them.
: *We walked about for fifty years,* says Alder, *looking for a field where nobody would ask us for anything. There was only a cow in it. It was very dull. We're not stopping, mind. We've not come to* do *anything. We've only come to sit.* And he looks sideways at the chairs.
: Six of them have stopped, at any rate. The rest say they'll think about it. It'll take them about a year.
> wait 900
> fade in 1200
> place juni 27 27 right
> place ami 28 27 left
> face juni ami
juni.look: You didn't ask me to come home.
ami: No.
juni.worry: Did you want to?
ami.look: I've never wanted to ask anybody for anything so much in my life.
> wait 700
juni.warm: You could ask me now.
> wait 500
ami.warm: Will you come home, and lie on the floor?
juni.warm: Yes.
> wait 400
juni.warm: I can say *no*, now, you know. I've learned it. That was a proper yes.
> burst juni petal
> heartseed
> heartseed
> xp 300
> coins 250
> goal none
: *Slate is on the Rootways now. There is a tree in the Great Street. There are new friends there, and a canal to fish in. And there is a new evening waiting at home.*

# y_alder9
alder: They've put a bench under me. Nobody's tied anything to me for a week. I had a boy come and lean. He didn't want a thing. He just leaned.
> wait 400
alder: I'd forgotten that it goes both ways.

# y_bed4
juni.worry: It's got a dip in it.
ami.dry: I know it's got a dip in it.
> wait 400
juni.warm: ...Have we got to be anywhere?

# y_sit
: They sit under the tree in the middle of the biggest street in the city. People go round them. After a while people stop going round, and come and sit down as well.
: Nobody says anything for an hour. It's the best conversation that Slate has had in sixty years.
[!y_sat] > xp 40
[!y_sat] > set y_sat

# ivy1
[q_gard !y_letter] > then y_letter0
[y_done !y_ivyb] ivy: They've made me second class! I'm Clerk for Leaves! There's only me in it! I've got a *badge!*
[y_done !y_ivyb] > set y_ivyb
[y_done !y_ivyb] > end
ivy: It dropped a leaf yesterday. I nearly had to sit down. And then I looked it up, and they're *supposed* to.

# y_letter0
> set y_letter
juni.soft: Ivy. We've got something of yours. It's about sixty years late.
> see envelope
: It's a small envelope, folded by hand, with the pencil gone silver. *To my boy, in Slate.*
ivy: That's my grandad's name.
: She reads it standing up. She reads it again. When she gets to *you only want a crack to start in*, she stops, and looks at the street, and the place between two stones.
> wait 1000
ivy: We had his window. My grandad's. It's just up there. He used to say there was nothing in his pockets when he came here but fluff and some old seed. He shook them out. He said that he shook them out of the *window*.
> wait 1000
: Nobody says anything. Over their heads there's a very big, very green, extremely smug rustle.
sprig: I was in a *pocket!*
> wait 700
ami.soft: It took, Mr Marl.
> heartseed
> coins 80
> give s_turnip 4

# sprig1
[!y_party0] sprig: I want to have a party! I've never had one! I've never had *anything!* What do people have?
[!y_party0] juni.warm: Cake, mostly.
[!y_party0] sprig: Then I want cake! And something purple! And something that *swims!* I don't eat! I just want to *see* it!
[!y_party0] > set y_party0
[!y_party0] : *Bring Sprig a honey cake, some blackberries (three) and a carp.*
[!y_party0] > end
[y_party0 !y_party item:honeycake item:blackberry:3 item:carp] > then y_party1
[y_party0 !y_party] sprig: Have you got the cake? And the purple? And the one that swims? You don't have to! You can say no! Everybody's *practising* it!
[y_party0 !y_party] > end
sprig: A pigeon sat on me! It had a *family!*

# y_party1
> take honeycake
> take blackberry 3
> take carp
> set y_party
: Four hundred people come. Mrs Cobb brings potatoes. The Provost has a paper hat on, and he's been told that he looks nice in it, and he's had to go and stand behind the tree.
> see carpbowl
: The carp goes round and round in a washing-up bowl, in the place of honour, looking appalled. In the end they put him in the canal.
sprig: Is this what it's like? All the time?
juni.worry: What, love?
sprig: Being somewhere!
> wait 700
ami.warm: You get used to it.
> wait 400
ami.look: No. You don't. I don't know why I said that.
> heartseed
> coins 120
> give s_pineapple 3

# cobb1
[!y_cobbs] cobb: Back again. You'll be wanting the room with the dip. I could get that bed mended.
[!y_cobbs] ami.shock: *No.*
[!y_cobbs] cobb: No. I thought not.
[!y_cobbs] > set y_cobbs
cobb: Sit down. You look thin. There's a sandwich.
> shop slate

# provost1
> see cat
provost: I closed the Office at five yesterday. I went home. There's a *cat*. I seem to have had one for some time. She was extremely frank with me.

# y_chest1
> see picnic
: Somebody has left a picnic here. It was sixty years ago. The cider's still good.
> give cider 2
> give honeycake 1
> set y_chest1
# y_chest2
> see umbrellas
: *LOST PROPERTY.* It's umbrellas, mostly. There's one glove with some money in it.
> coins 90
> set y_chest2
# y_chest3
> see keys
: Everything that anybody ever dropped down a grating. It's nearly all keys. One of them's very big, and it's got a label. *SWEEPER NO. 4.*
ami.dry: *Now* you tell us.
> coins 110
> give tonic 2
> set y_chest3
# y_seed1
> see heartseed
: A blue flower, and a heartseed under it.
> heartseed
> set y_seed1

# ev_floor
> set ev_floor tired
> place juni 8 9 down
> place ami 9 9 left
: Juni's lying on the kitchen floor. She's been there since noon. She's got a cushion, and a biscuit, and a blanket.
[q_dog] > see floordog
[q_dog] : It's the dog's blanket. The dog's on the other half of it.
ami.dry: How's it going?
juni.worry: I keep thinking of things. There's a pan that wants scrubbing.
ami.dry: Is it on fire?
juni.dry: No.
ami.dry: Then it's a pan.
> wait 600
: Ami steps over her with the washing. She steps over her with the coal. She's done the hens, and the beds, and a thing she says is soup. Every time she comes in, she stops in the doorway for a moment, and looks at the floor, and there's this small warm *bump* down the thread. It's happened eleven times.
juni.worry: What's that? That thing that you keep doing?
ami.worry: What thing?
juni.worry: When you come in.
> wait 500
ami.shy: Oh. That's just *oh good*.
> wait 900
: Juni puts the biscuit down.
juni.soft: You really did mean it.
ami.warm: I said so. I sat in a road.
> wait 500
: She gets down on the floor as well. It's very hard, and there's a draught. Neither of them would be anywhere else.
? "Will you do something for me?" => ask
? Don't say anything => quiet
= ask
juni.shy: Would you do something for me? You can say no.
ami.soft: What is it?
juni.shy: I don't want to be any good at it. Not tonight. I don't want to look after you. I just want to be... had.
> wait 500
: Ami turns so red that the fire looks pale.
ami.shy: That's not a *no*.
> go on
= quiet
: Neither of them says anything. After a while Juni stops thinking about the pan. You can feel it go, like a stone out of a shoe.
juni.look: I don't want to be good at anything tonight. Is that all right?
ami.warm: That's *extremely* all right.
= on
> fade out 1000 candle
> hot
: So for once Juni doesn't do a thing. It lasts about as long as it takes Ami to undo one button.
ami.warm: What's that hand doing?
juni.shy: ...Helping.
: Ami takes the hand, and kisses the palm, and puts it back down on the rug over Juni's head. She does the same with the other one, when it comes up to see what happened to the first.
ami.warm: No. You're not at work.
juni.worry: But I could just...
ami.warm: You could just lie there.
> wait 500
: It's a good deal harder than it sounds. She's spent her whole life being the one who does the doing. Ami undoes her as if there wasn't a clock in the house. She takes a button, and then a long time. She takes the next.
juni.shy: You must be cold. I could put a log...
ami.warm: Juni.
juni.shy: Sorry.
: She kisses her where the bark was, wrist, and elbow, and the inside of her arm. She's got a kiss for every inch it took. She goes on until there's nothing there but skin, and it's all awake.
> wait 700
ami.soft: Still thinking about the pan?
juni.shy: What pan?
: That gets her a reward. It's slow, and it's just under the ear, and it goes on for some time. Juni's hands come up off the rug all by themselves. They stop in the air. She puts them back.
> wait 500
ami.soft: Oh, *well* done.
: Juni goes red to the elbows. She'd no idea she wanted that. It goes straight down through her, and Ami feels it go, and raises one eyebrow.
ami.warm: Did you like that?
juni.shy: ...You know I did.
ami.warm: You're lying there beautifully. I've never seen anybody do nothing so well.
juni.shy: *Ami*...
> wait 600
: She goes down slowly, and she won't be hurried, and she stays. Juni's got nothing to hold on to. She's got nothing to be good at. There's just the firelight, and that dark head, and heat, coming up through her in long slow rings like something dropped in a pond.
: Twice it gets close, and twice she tries to help it along. Twice Ami simply waits until she's stopped trying.
juni.shy: I'm not... I'm not doing anything for *you*...
ami.soft: You're doing it now. Can't you feel?
> wait 900
: And she can. It's coming right back down the thread, every bit of it, doubled: how Ami likes the sounds she makes, how much she likes simply being let. Juni had thought that this was a thing you had to earn.
: Something in her that's been standing up for years sits down.
> wait 700
juni.soft: ...All right.
ami.soft: There you are.
> wait 1000
> flash #ffd9b0
: She doesn't earn it. It arrives anyway. It takes her from the heels up, all at once, and she cries out, and nobody needs her to do anything about it.
> wait 1300
: At the other end of the thread it's taken Ami as well, who'd only been minding her own business. Out in the yard the hens have gone off like a bag of spanners.
juni.laugh: ...I didn't do *anything!*
ami.warm: I know. You were *awful*. Come here.
> cool
> fade in 1000
: They wake up on the floor. They've both got the pattern of the rug on them. The pan hasn't been scrubbed. It's still just a pan.

# tl_sweep
hesper: It came down the street on four hundred legs, and it had a chimney, and it was going to sweep up the *whole city*, and all that stood in its way was two women and a bucket.
juni.warm: And Ivy.
hesper: I'm coming to Ivy. I give her a sword.
> fight tl_sweep
> dare sweep

# tl_ask
hesper: I don't like telling this one. Every time I do, somebody asks me for another drink in the middle of it.
: There's a hush. A man at the back puts his hand down.
hesper: It had no face. It had a coat made out of *please*. And it said to her, *it's only a small thing...*
> fight tl_ask
> dare ask
`;
