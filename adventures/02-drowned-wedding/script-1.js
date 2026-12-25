export default String.raw`
# d_lady
> set d_charm
> goto lair 13 15 up
> look 13 9
queen: Visitors. And hand in hand. I did wonder.
juni: We've had a letter. It's still wet.
queen: Give it here.
: She doesn't read it. She smells it, from one end to the other.
queen: Lantry. Oh, now. I haven't had anything from Lantry in a hundred years.
queen: It was a town, on the shore. The sea took it in one night, three hundred years ago, and then was dreadfully sorry. So the town and the sea came to an arrangement.
ami.grave: What arrangement?
queen: Once in a hundred years, on the longest night, somebody from Lantry marries the Tide. And for a hundred years after that, the town can live down there as if it were dry land. Warm beds. Church on Sundays.
juni.worry: And this one doesn't want to.
queen: I don't suppose the other three did either. Nobody wrote to *me* about it.
ami.worry: How do we breathe down there?
queen: You don't. You're made for up here. But I have just the thing.
> see pearl
: She goes along the shelves, past the hats, and comes back with something the size of a pea, shining.
queen: A pearl. It holds one good breath. One of you keeps it under her tongue, and she can breathe. When the other one wants air, she passes it across.
juni.look: Passes it how?
queen: Well, you mustn't let the sea get in between.
> wait 500
ami.shy: Mouth to mouth.
queen: One breath lasts about an hour.
juni.warm: Every hour?
queen: I have been so bored, my darlings. You've no idea.
> give pearl 1
queen: The Mere runs out to the sea, under the hill. Follow the cold. Ask for Corin.
> goal strand 20 21 Find Corin on Lantry Strand
> goto strand 32 20 left
> title The Drowned Wedding | Lantry Strand
juni.warm: I can smell chips.
ami.dry: You can smell seaweed.
juni.warm: I'm an optimist.

# d_shut
: Nobody's in. There's a woman down on the sand in a very yellow jumper.

# corin
[d_corin !d_night] corin: Low tide's just before dawn. Get some sleep. If that's what you call it.
[d_corin !d_night] > end
[d_night] corin: Straight down the sand, and keep going when it seems like a bad idea.
[d_night] > end
> set d_corin
> face corin up
corin: You'll be the two who are tied. She said one would be smiling, and one would be counting the ways out.
ami.dry: There are three.
corin: There's four. The sea counts.
juni: Who said? The bride?
corin: Maris. She writes letters and lets them go, and I find them on the sand. I've never seen her. I've told her about gulls. She thinks I'm making them up.
ami.look: And how does she know about us?
corin: I told her. Two women with a thread between them, who mended a tree. It's all the boats ever talk about. She said, *ask them*. So I wrote it out for her. Then I dropped it in the harbour. Sorry if it was wet.
juni.worry: Can you take us to her?
corin: Nobody takes you. There's a stair. The Long Step. It only shows at low tide, just before dawn, and it goes down to her front door.
ami.grave: So we wait till dawn.
corin: You can have my hut. I'm out with the nets all night. There's a fire, there's fish, and there's one bunk.
> emote juni !
juni.warm: There's always one bunk.
corin: It's narrow.
ami.worry: How narrow?
corin: You'd have to like each other.
> goal ferryhut 8 6 Sleep in Corin's hut until low tide

# d_notyet
: The sea's still in. It's black, and it goes a long way out, and it's in no hurry.
[d_corin] ami.grave: Dawn, Corin said.
[!d_corin] juni.look: There's somebody back there, in a very yellow jumper. Let's ask before we get wet.
> move juni 22 24

# d_basket
[!d_basket] > see letters
[!d_basket] : Letters. Dozens of them, dried flat, with the ink run to blue.
[!d_basket d_corin] : Corin has kept every one.
[!d_basket !d_corin] : Somebody has kept every one.
[!d_basket] > note
[!d_basket] : *Dear Shore. Is it true about hills? Do they just go up? How does one know when to stop?*
[!d_basket] juni.soft: Oh, I like her already.
[!d_basket] > set d_basket
[!d_basket] > end
> note
: *Dear Shore. What is wind for?*

# d_bunk
> set d_night
> place juni 6 7 right
> place ami 8 7 left
> look 7 6
> see bunk
: The bunk is exactly as wide as one ferrywoman.
juni.look: If I lie on my side, and you lie on your side.
ami.dry: And nobody breathes.
juni.dry: We've got a pearl for that.
> fade out 700
> hide juni ami
> fade in 700
: They fit. There's one way to do it, and it takes them a while to find, and they try most of the others.
> card amicup
: The fire goes down. The sea turns over in its sleep. Juni's chin is on Ami's shoulder, and she's thinking, and Ami can feel it, like somebody walking about upstairs.
ami.soft: Go on. What?
juni.shy: It's only... there's a wedding. I was wondering if you ever thought about it. In general.
: It's like putting a foot down for a stair that isn't there. They both feel it.
juni.shock: In general!
ami.look: I don't make promises. I made one once. I was eleven, and I meant it, and I was gone by the spring.
juni.look: That's all right. I don't mind.
> wait 700
: And there's the trouble with the thread. Because it's nearly true. It's as true as Juni can make it. And right down in the bottom of it, very small, is the bit that minds.
ami.worry: Juni.
juni.sad: I said I don't mind.
ami.sad: I know what you said.
> wait 500
: Ami turns over. There isn't room to turn over. So now they are nose to nose, and there's nowhere to put their hands except on each other.
ami.look: I'm no good at saying it. I'm quite good at staying, lately. It's been since the spring.
juni.soft: Two hundred and forty-one nights.
ami.warm: You've been counting.
juni.shy: You're the one who said you'd say when.
ami.soft: I haven't said when.
: She finds the place under Juni's ear. It makes them both lose track of the conversation.
juni.shy: That's... not an answer.
ami.warm: No. Shall I stop?
juni.shy: Don't you *dare*.
> card off
: The knot in the ribbon goes first. After that it's the blanket, and then, with a crack, one leg of the bunk.
> fade out 1200
> sound blunt 0.4
: Neither of them gets up to look.
> wait 900
> heal
> show juni ami
> place juni 6 8 down
> place ami 7 8 down
> fade in 1200
corin: Tide's out! Is that my bunk?
juni.laugh: We'll mend it!
> goal strand 22 33 Walk down the Long Step at low tide

# d_bunk_after
: It's propped up on a fish crate now. It'll hold. Probably.

# d_step
> move juni 21 32 and
> move ami 23 32
> face juni ami
> face ami juni
> see stair
: The water has gone out and left a stair. It's green, and very old, and it goes down, and the sea stands up on both sides of it like walls.
juni.shy: So. We ought to practise.
ami.dry: Practise.
juni.shy: The breath. Before we're under. In case we do it wrong.
ami.shy: How would we do it wrong?
juni.look: You might not be concentrating.
> wait 400
: Ami puts the pearl under her tongue. It tastes of cold, and a little of tin. She takes Juni's face in both hands, very seriously, like somebody about to read out the rules.
> move juni 22 32
> face juni ami
> emote ami heart
: The pearl goes across. So does the breath. It's warm, and it goes all the way down, and Juni feels it arrive, and feels Ami feel it.
> burst juni moon
> wait 500
juni.warm: I don't think that was quite right.
ami.dry: No?
juni.warm: I think we'd better go over it again.
: They go over it again. They are very thorough. The sea waits, for a while, and then comes in around their ankles and coughs.
ami.warm: All right. All *right*.
> set d_under
> then d_town

# d_down
? Go down to Lantry => go
? Stay on the shore => no
= go
> goto lantry 29 44 up
> end
= no
: Another time. The stair's not going anywhere. It's had three hundred years to.

# d_town
> goto lantry 29 44 up
> title Lantry | The bottom of the sea
> move juni 28 38
> move ami 30 38
> see lantry
: There are streets. There are lamps lit, and curtains, and smoke going up from a chimney in slow round bubbles. Somebody's washing swims by on its line.
juni.soft: Oh. Oh, look at it.
> spawn registrar 29 33 down
> move registrar 29 35
registrar: Names.
juni: Juni Fairweather. This is Ami.
registrar: Purpose of visit?
ami.grave: We're here for the wedding.
registrar: Bride's side, or groom's?
juni.shock: Has he *got* a side?
registrar: Everyone has a side. There are two boxes. Are you, at present, drowning?
juni.dry: Not at present.
registrar: That is a different form. Relationship to one another?
> wait 500
: It's a very ordinary question. The thread goes tight as a washing line.
juni.shy: We're... neighbours.
ami.grave: We're tied.
: He looks at the one. He looks at the other. He writes it down.
juni.worry: What did you put?
registrar: "Luggage."
> move registrar 29 30 run
> unspawn registrar
> emote ami ...
ami.cross: *Neighbours?*
juni.shock: I panicked! You said *tied!* Like goats!
> goal lantry 22 17 Find the bride, near the two statues

# maris
[d_quarrel] maris: You two are cross. I can tell. The water round you has gone all pointy.
[d_quarrel] > end
[d_page !d_quarrel] maris: Did you find it? What does it say?
[d_page !d_quarrel] > end
[d_maris] maris: Annick is out in the Kelpwood, past the west gate. She was the last one. Be polite. She's been dead a hundred years, but she's been very good about it.
[d_maris] > end
> set d_maris
> face maris down
: She's about Juni's age. Everything she has on is white, and she's wearing it the way you'd wear a wet coat.
maris: You came. You came from *up*. Is it true about hills?
juni: What about them?
maris: That they go up, and up, and then they stop, and you're just standing there. With nothing on top of you.
ami.dry: That's about the size of it.
maris: Everything here has something on top of it. All my life, there's been a sea on my head.
juni.soft: Is there somebody else? That you'd sooner marry?
maris: Oh, no. People always hope so. It would make a better song. I just want to go and stand on a hill.
ami.grave: Then go. The stair's there. Tonight.
> emote maris ...
maris: Come here. Listen. Down the low street.
: They listen. Somebody's coughing. Then somebody else.
maris: It's been like that since autumn. The water's turning back into water. The low houses first. If I go up that stair, by morning the whole low street will have drowned in their beds.
juni.worry: So the last wedding is wearing off.
maris: It's not meant to wear off till the night itself. Something went wrong with it. Annick would know. She's the one they married.
ami.look: And she's still here?
maris: Nobody's ever left. That's rather the point of the place.
: It's nearly an hour since the stair. Juni has started to go pink. She taps Ami on the arm.
juni.shy: Sorry. Excuse us. It's just that I'm...
> emote juni heart
> burst juni moon
> wait 400
maris: Oh! Is that how you do it up there?
ami.warm: More or less.
maris: Every hour?
juni.warm: We're very conscientious.
> goal kelp 23 36 Find Annick, the last bride, in the Kelpwood

# maris_after
maris: Thirty-seven hills, so far. I've been up nine. Corin says there are more behind them.
juni.warm: There are always more behind them.
maris: And the wind! It's not for anything. It just does it!

# d_wait1
: The west gate goes out to the Kelpwood. It would be rude to wander off before finding the bride.
# d_wait2
[!d_brides] : The Hall of Forms. The doors are shut, and there's a notice about the notices.
[!d_brides] > end
> note
: The door says *No Reading Without Form 31.*
juni.look: Mrs Pell had forms on her stall. By the fountain.
# d_wait3
: The chapel doors are shut. There's white cloth tied on the handles. It moves, though the water's still.

# d_wait4
: The street stops here, and the sea floor goes on down without it. It's a long way, and very dark.
ami.grave: Not yet. Not without a reason.

# d_fount
: A fountain, at the bottom of the sea. It blows air.
juni.laugh: I love it here. It's so silly.
# d_door1
: *Come in, come in! Oh. You're dry. No, stop there, you'll get it on the rug.*
# d_door2
: The knocker is a brass fish. It says, *Wipe your feet,* and means it.
# d_door3
: A curtain twitches. *They're holding hands,* says somebody, thrilled.
# d_low1
[!d_lamps] : Somebody's coughing on the other side of the door. It goes on for a long time.
[!d_lamps] juni.worry: We're going to fix it. Whoever you are. We're going to fix it!
[!d_lamps] : *That's nice, dear,* says a tired voice.
[!d_lamps] > end
: The coughing has eased, with the lamp lit. *Thank you,* says the door.

# pell
[!d_maris] pell: Sundries, sweets, and stationery. Bit damp. You'll be wanting the bride, dear, she's over by the statues, not crying.
[!d_maris] > shop pell
[!d_maris] > end
[d_brides !d_form] ami.grave: We need to read the Vow. The first page. They won't let us in.
[d_brides !d_form] pell: That's a Form 31, then. *Permission to Read.* I've got one somewhere. Nobody's asked for one since my grandmother.
[d_brides !d_form] pell: There. Now it wants a stamp, from Lamps. That's Osk, over the other side of the square. Tell him his soup's gone cold.
[d_brides !d_form] > set d_form
[d_brides !d_form] > goal lantry 20 26 Get Form 31 stamped by Osk, who keeps the lamps
[d_brides !d_form] > end
[d_form !d_stamp] pell: Osk stamps it. I only sell it. We're very strict, dear. We've got nothing else to be.
? What have you got? => shop
? Nothing today => no
= shop
> shop pell
> end
= no
pell: Mind how you go. Mind you keep going, if it comes to that.

# osk
[!d_form] osk: I do the lamps. Forty-four of them. Forty-three. The low one's gone bad on me.
[!d_form] > end
[d_stamp] osk: Forty-four. Look at that. Forty-four.
[d_stamp] > end
[d_lamps !d_stamp] osk: You did it! I saw it come on. I've not been able to go down there since the week before last. My sister lives down there.
[d_lamps !d_stamp] > see stamp
[d_lamps !d_stamp] : He gets the stamp out of his shirt. He breathes on it. He brings it down on Form 31 like a man killing a wasp.
[d_lamps !d_stamp] > sound blunt 0.5
[d_lamps !d_stamp] osk: There. Read whatever you like. Read the lot. Somebody ought to have.
[d_lamps !d_stamp] > set d_stamp
[d_lamps !d_stamp] > goal hall 11 14 Take Form 31 to the Hall of Forms, east of the square
[d_lamps !d_stamp] > end
[d_osk] osk: Low street, down at the south end. I'd come with you. But I know what'd be looking out at me.
[d_osk] > end
> set d_osk
juni: We've got a Form 31. It needs a stamp from Lamps. And your soup's cold.
osk: It's always cold. We're under the sea. I'll stamp it, and gladly. But I can't stamp for Lamps with a lamp out. It'd be a lie.
ami.grave: Which one's out?
osk: Low street, down at the south end. It's not out, quite. It's on. It's just that something's looking out of it.
> goal lantry 38 42 See to the bad lamp on the low street

# d_lamps0
> see bluelamp
: The lamp's burning blue, and it's cold to stand near. All down the low street the doors are shut and the coughing goes on behind them. Then the lamp blinks.
juni.worry: Osk did say.
> fight d_lamps
> set d_lamps
> burst 38 40 gold
> sound fire 0.4
> see yellowlamp
: Ami holds up the wick, and Juni does the matches. It takes nine. It comes up yellow.
: One by one, along the street, the coughing stops. Somebody opens a window, and looks at the light, and leaves it open.
juni.soft: That won't last, will it?
ami.look: No. That's a plaster. We need to find what's bleeding.
> xp 40
> goal lantry 20 26 Tell Osk his lamp is lit

# d_air1
> heal
[!d_a1] > set d_a1
[!d_a1] : It's a public square. There are people with shopping.
[!d_a1] juni.shy: It's *medical*.
[!d_a1] : It's a good deal longer than medical. An old man takes his hat off.
[!d_a1] ami.shy: He clapped.
[!d_a1] juni.shy: He did not.
[!d_a1] ami.shy: He's still clapping.
[!d_a1] > end
[d_quarrel !d_deep] : They do it quickly, with their eyes shut, like medicine.
[d_quarrel !d_deep] : It doesn't work. It never does taste like medicine.
[d_quarrel !d_deep] > end
: Another hour. They're getting very good at it.

# d_air2
> heal
[!d_a2] > set d_a2
[!d_a2] : Bubbles come up here out of the sand, slow and silver, and the weed closes round behind them like a curtain.
[!d_a2] ami.look: We've got a good half hour left, you know.
[!d_a2] juni: Have we?
[!d_a2] ami.dry: I just think it's better not to run low.
[!d_a2] juni.warm: That's very sensible of you.
[!d_a2] : Ami has her backed up against a rock before she's finished saying it. The kelp leans in to look. When they come out again Juni has it all through her hair, and says it's the current.
[!d_a2] > end
: Nobody about but fish. The fish have learned to look the other way.

# d_air3
> heal
[!d_a3] > set d_a3
[!d_a3] : It's dark here, and very quiet. They're standing as far apart as people can who need the same breath.
[!d_a3] juni.sad: You go first.
[!d_a3] ami.cross: You had less than me. I can feel it. You're dizzy. Don't be brave at me.
[!d_a3] : So Juni holds still, and Ami comes and gives it to her. All of it. She doesn't keep any back for herself.
[!d_a3] juni.worry: *Ami*. You have to breathe too.
[!d_a3] ami.sad: I was going to. I just wanted you to have it first.
[!d_a3] > end
: One breath, there and back. They don't let go straight away.

# d_eels0
> look 28 13
> see lace
: Something white is moving between the stems. It's lace. It's yards and yards of old lace, and it has teeth.
juni.shock: That's somebody's *veil*.
> fight d_eels
> set d_eels
ami.grave: Things grow in what gets left. They'd been sleeping in it.
> goal kelp 23 36 Go on through the kelp to where Annick is buried

# d_annick
> move juni 26 37
> move ami 26 39
> look 30 37
> see threegraves
: Three graves, and three women made of cold light, sitting on them with their hands in their laps. They look up all together.
ghost: Is it her? Is it the next?
ghost: Oh, let it be the next. Then it needn't be me.
juni.shock: No! No, we're not...
ghost: One of them's got *flowers in her hair*.
> fight d_brides
> set d_brides
: They stop as suddenly as they began. Two of them sit down again. The third puts her hand to her mouth.
annick: I'm so sorry. I don't know what comes over us. It's the time of year.
juni.soft: Are you Annick?
annick: I was. They married me to the Tide a hundred years ago tomorrow. I wasn't asked either. But I was well brought up, so I said the words.
ami.grave: Maris says it's wearing off early.
annick: Yes. That'll be me, I'm afraid.
: She holds up her right hand. The first two fingers are crossed. They've been crossed for a hundred years.
annick: I had it behind my back. I thought, well, at least that bit of me didn't say it.
> wait 500
ami.soft: Good for you.
annick: But it leaked, you see. All this time. It can't have been much of a promise.
juni.worry: And the Tide? What did he do, when he came for you?
annick: Him? He hid behind a rock. The whole service. I don't think he'd been asked. He sent me a very nice crab, afterwards.
ami.worry: Then who took you? If it wasn't him?
: All three of them look back over their shoulders at the same time.
annick: The Vow did. It came down the aisle by itself. It was wearing the dress.
> wait 700
juni.look: What does it say? Has anybody ever read it?
annick: Nobody's allowed. It's in the Hall of Forms, and you need a form. The first page is the old one. I always thought there was something wrong about the ink.
> heartseed
> goal lantry 36 22 Ask Mrs Pell, on the square, for a form to read the Vow

# annick
[d_done] annick: It's gone quiet. Do you hear it? I believe I could go, now. I might just stay for the music.
[d_done] : She has uncrossed her fingers. She keeps wiggling them.
[d_done] > end
[d_page] annick: Different ink! I knew it. I've had a hundred years to be sure of it.
[d_page] annick: Go and ask him what he wants. Nobody ever has.
[d_page] > end
annick: The Hall of Forms. The first page. Look at the ink.

# d_chest1
> note
: Somebody's savings, and a note. *For going up, one day.*
juni.worry: We can't take that.
: The door behind them opens an inch. *Take it, dear. I'm not going now. You see that she does.*
> coins 60
> give honeycake 1
> set d_chest1
# d_chest2
> see hatbox
: A hatbox, with a hundred years of sand in it. Under the sand, wrapped in oilcloth, somebody's packed lunch money.
> coins 55
> give tonic 2
> set d_chest2
# d_chest3
> see gloves
: *Lost property.* One left glove. One left glove. One left glove. A purse.
> coins 70
> give cider 2
> set d_chest3
# hs9
> see heartseed
: Blue petals, open under water, and a seed beating like a small drum.
> heartseed
> set hs9
# hs10
> see heartseed
: It's growing in the sand where the Aunt was lying. She'd curled round it. She was only keeping it warm.
juni.sad: Oh, now I feel terrible.
> heartseed
> set hs10
`;
