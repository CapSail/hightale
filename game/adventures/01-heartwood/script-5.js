export default String.raw`
# hour1
> set hour1
> move juni 35 22 and
> move ami 34 24
> spawn bram 38 22 left
> spawn fen 38 24 left
> face juni bram
bram: Juni! Oh, thank goodness. Long Tom's coming over, and Beatrice is crying black, and there's no wood in, and I can't lift, with this hip...
fen: And could you ask it to stop before Sunday? Only I've got the twins' party.
juni.warm: Yes. All right. One at a time.
: In two minutes they've asked Juni for five things. Ami's been counting. Nobody's asked if she's had any breakfast.
bram: Is she... you know. Is she *safe?*
ami.dry: I can hear you, Bram.
bram: You used to throw pear cores at me.
ami.dry: I used to *hit* you with them.
> unspawn fen
> then rwnext

# rwnext
[!rw1] > goal orchard 17 10 Prop up Long Tom, at the top of the orchard
[!rw1] > end
[!rw2] > goal orchard 12 11 See to Beatrice. She's just along from Tom
[!rw2] > end
[!rw3] > goal orchard 10 18 Get the wood in, by the house
[!rw3] > end
> then hour1b

# rw1
> face juni up
> face ami up
juni.cross: Stand *up*, Tom.
> see leaningtree
: Long Tom's roots have let go on one side. He's coming down like a man looking for a chair.
juni: I'll push. You get a stone in under... no, the big one. No, the *other* side...
> anim ami thrust 7
> sound blunt 0.4
: Ami's already got it in, just where it's wanted. Long Tom stops.
> idle ami
> face juni ami
juni.look: How did you know to do that?
ami.look: You showed me. You said I'd got it wrong.
juni.look: Had you?
ami.dry: No.
> set rw1
> then rwnext

# rw2
> face juni up
> face ami up
> see blacksap
: Beatrice has never been any trouble to anybody. There's black sap running down her, very slowly, like somebody trying not to cry in company.
juni.sad: Oh, Bea. Honey and clay. That'll hold it.
> anim juni spellcast 6
> wait 500
: It doesn't hold. The black comes straight through.
> idle juni
ami.look: You've got to cut the edge back first. Only the soft bit. A thumb's width.
juni.cross: I'm not *cutting* Beatrice.
ami.grave: Then it'll come through that as well.
> wait 700
: Juni looks at the tree. Then she takes out her knife, and holds it out to Ami, handle first.
> anim ami slash 7
: It's a tiny cut, and very clean. Ami says something to Beatrice while she does it. Then Juni puts the honey on. It holds.
> idle ami
> burst 12 9 leaf
> face juni ami
juni.look: What did you say to her?
ami.shy: *Sorry.*
> set rw2
> then rwnext

# rw3
> face juni up
> face ami up
> see woodpile
: There's half a cartload to stack. It takes ten minutes, with two.
juni.soft: The winter Gran died, somebody used to leave wood on my step. Every morning, for a month. It was Bram. He's never once mentioned it.
ami.look: Hasn't he?
juni.warm: I made him a cake.
> anim ami thrust 6
: Ami puts the last log on. Then she turns it over, so that the bark's facing down.
> idle ami
ami.dry: I hope he liked it.
> set rw3
> then rwnext

# hour1b
> set hour1b
> face juni ami
> face ami juni
ami.look: Is that your day?
juni.dry: That's before breakfast.
ami.cross: Do any of them ever ask if *you* want anything?
juni.shy: I'm the one who does the asking.
> wait 500
juni.grave: Anyway. That's my bit done. We can go up to your wolves.
ami.grave: You've missed somewhere out.
juni.grave: No, I haven't.
ami.look: You say good morning to all of them. You always did the whole round. There's one place left, and you don't want to do it with me there.
juni.cross: No. I don't.
> wait 700
ami.grave: I've only ever seen it on fire, Juni.
> goal acre 22 14 Go down the south path, to the Low Acre

# acre2
> set acre2
> move juni 21 15 and
> move ami 24 15
> look 22 16
> see stumps
: Nineteen black stumps, and a hole. There's a bit of green twine on every one.
ami.look: You're still trying.
juni.grave: Every spring.
ami.sad: Juni. They're dead.
juni.cross: I know what *dead* looks like! I just thought, if I stop, then that's that. That's the last of her.
> face ami juni
ami.sad: I didn't want to do it.
juni.grave: No. I'm sure it was very difficult for you.
ami.cross: Don't do the voice. *Shout* at me. You've had four years to shout at me!
juni.grave: I wouldn't want to put you to any trouble.
ami.cross: You put up a *gate!*
> face juni ami
> emote juni anger
juni.cross: They were all I had left of her! And you burned them, and you didn't even stay and watch!
> anim ami hurt 7
> anim juni hurt 7
: It hits them both. That's the trouble with being Twined. You can't throw anything.
> wait 700
> idle juni ami
ami.sad: I did, though. I stayed till it was out.
> shake 1
> look 22 18
> see blight
: Number nine is moving. Something's coming up through the ash, and it isn't green.
juni.shock: That's not me!
ami.grave: It's still *down* there. Get behind me!
juni.cross: *You* get behind *me!*
> fight ash
> set ash
> then acre3

# acre3
> move juni 21 17
> move ami 23 17
> face juni ami
> face ami juni
> look 22 17
> see blackring
: Number nine has split, right down the middle. The outside's only scorched. It's the heart that's black, and soft, like a pear that's been in the bottom of the box.
juni.worry: That isn't fire. Fire starts on the outside.
ami.grave: No.
juni.worry: That was in there *first*. That's the same black. That's what's in the pears.
ami.grave: Grandmother must have been spilling a bit, even then. It was in the roots, and it was going up the hill to the house. I put my ear on the ground, and I could hear it.
ami.sad: You'd have lost the whole Row by morning.
> anim juni sit 6
: Juni sits down in the ash.
juni.sad: Why didn't you *tell* me?
ami.cross: I *did* tell you! I knocked till my hand bled! You weren't there, so I wrote it down!
juni.cross: You didn't! There wasn't anything! I looked! I'd have given my right arm for one line...
> wait 900
ami.worry: I put it on Margaret.
> idle juni
juni.worry: You what?
ami.worry: You always start with Margaret. I stuck it in the bark, where you'd see it.
> wait 700
ami.worry: ...You never saw it.
> set acre3
> goal orchard 31 17 Look behind Old Margaret, by the fountain

# oldletter
> face juni up
> face ami up
juni.worry: There's a gap, down at the back, behind the root. I lost a trowel down there once.
> anim juni thrust 7
> wait 500
> idle juni
[!gotletters] > see envelopes
[!gotletters] : There's a whole nest of post down there. There are three for Pella. And there's the trowel.
[!gotletters] > give letters 1
[!gotletters] > set gotletters pellaquest
> see oldletter
: Right at the bottom there's one sheet of paper, folded small, and gone brown. It says *JUNI*, in writing that leans over backwards.
> wait 700
ami.shy: You needn't read it with me here.
juni.sad: I'll have to. You can't go more than forty steps.
> note
: *Juni. It's the black rot. It's in nearly all of them, and it's going for the house. I've knocked and knocked. I can't wait for you. I'm so sorry. I know who planted them.*
> note
: *One was clean. The little one, on the end. I've dug it up, and I'll keep it safe. It's yours. Come and get it.*
> note
: *I know you'll hate me. Come and do it in person. I'd rather have that than nothing. A.*
> wait 1200
> face juni ami
juni.sad: Four years. It's been down there for four years. I've been *standing* on it.
> face ami juni
ami.sad: I thought you'd read it. I thought the gate was your answer.
juni.sad: I thought you couldn't be bothered to write.
> wait 600
: It goes across the thread, both ways at once. Four years of it. It takes about as long as a breath.
? Say sorry => sorry
? Hit her with the letter => hit
= sorry
juni.sad: Ami, I'm so...
ami.look: Don't. I can feel it. It's very loud.
> go on
= hit
+ > set c_hit
> anim juni slash 9
: Juni hits her with it. It weighs about as much as a moth.
ami.laugh: Ow.
juni.sad: You *said* to. It's in the letter.
> go on
= on
> idle juni
> wait 500
juni.look: Nineteen. You said nineteen, and I said twenty, and you said *nothing*. Ami. Where's the little one?
> emote ami ...
ami.shy: It's my turn now. Isn't it? My bit.
> set letter
> goal hills 15 34 Ami's hour. Go up to the Pale Hills, and find Tam

# tam_hour
> set tamhour
> face tam ami
tam: Ami. You've brought Juni Fairweather up a hill. Is she a *hostage?*
juni.warm: Hello, Tam. How are the wolves?
tam: Grey's had a whole ham, and he's asleep on my bed. He's going to be all right.
> emote ami heart
: Ami doesn't say anything. But something in Juni's chest that's been clenched since yesterday lets go. It wasn't hers.
juni.soft: And how's the foot?
tam: Eight out of ten.
: There it is again. She's still missing it.
ami.grave: Show her, Tam.
> see tamboot
: He pulls his boot off, and wiggles them. There are eight.
juni.worry: Oh, Tam. What *happened?*
tam: It was only the snow. It was three winters ago. It's a good joke, though, isn't it?
: He looks at Ami. Ami shakes her head, very slightly. *Not yet.*
> face ami juni
ami.shy: There's something else first. It's just behind the camp.
> goal hills 21 35 Ami's got something to show her, behind the camp

# h_pear
[!met] > see littletree
[!met] : There's one pear tree in all the Pale Hills. It's not much taller than Ami. It's got no business being up here.
[!met] ami.soft: Evening. You want water. I know. I'm going.
[!met] : The Pack never camp two nights in one place. They do seem to camp near this one rather a lot.
[!met] > end
[!letter] juni.look: That's a pear tree. What's a pear tree doing up here?
[!letter] ami.look: Growing.
[!letter] > end
[!sapling] > then sapling
[!home] juni.soft: Hello, little one.
[!home] > end
> see littletree
: There are pears coming, behind the blossom. There are six. Tam's been told not to count them out loud.

# sapling
> set sapling
> move juni 21 35
> move ami 22 36
> face juni up
> face ami juni
> see littletree
: It's a pear tree, about as tall as Ami. There's a ring of stones round it, and a wet patch, where somebody's been this morning with a bucket.
juni.shock: That's Gran's. That's her *knot*. She always went round one time too many.
ami.shy: I don't know how to prune it. I've only kept the goats off.
> wait 500
juni.soft: You told me that you don't stay anywhere.
ami.look: I don't.
juni.soft: That's four years old, Ami. Somebody's been here with water, every week, for four *years*.
ami.shy: ...I was passing.
> anim juni emote 5
: Juni puts both her arms round a tree that's about as thick as her wrist.
: Ami's six feet away. She feels just what it's like, being held on to by Juni Fairweather. She has to go and look at a cloud.
> face ami right
> idle juni
ami.grave: You can take it home. It's yours. It always was.
> face juni ami
juni.soft: No. It's happy. You don't move a tree when it's happy.
> wait 500
> look 17 38
juni.look: Whose is the stone? Down there?
> look off
: And the thread goes tight and cold, all at once, like a hand closing.
> goal hills 17 38 Go down to the stone below the camp

# button2
> set button2
> move juni 16 39
> move ami 18 39
> face juni up
> face ami up
> note
: *BUTTON. FOURTEEN WINTERS. A GOOD NOSE AND NO MANNERS.*
juni.soft: *Button*. He ate my hat.
ami.soft: He was very sorry about it.
> wait 500
ami.grave: It was three winters ago. It snowed for nine days, and we'd burned everything we had. So we came down. There's only one way, off the back of these hills. It comes out at your Low Acre.
juni.soft: Gran always said. *There's always a barn.*
ami.grave: It was dark. We got to the bottom, and there was a gate.
> emote juni ...
ami.sad: So we knocked. Forty of us. We knocked for half the night. Then we had to go round, over the tops. That was Tam's toes. And Button was old. I carried him for the last bit.
> wait 1100
juni.sad: I heard it.
> face ami juni
ami.shock: What?
juni.sad: I was in bed. I heard it, and it went on and on, and I told myself it was only the wind in the gate. And I knew it wasn't. And I turned over.
> wait 900
: She's never told anybody that. She couldn't have hidden it, anyway. Ami's got all of it, right down to the pillow over her ears.
> anim juni sit 6
juni.sad: I'm so sorry. Button, I'm so sorry.
> wait 900
ami.look: I burned your gran's trees. You left me out in the snow.
juni.sad: That's not *even*.
ami.look: No. But it's about the same size.
> wait 600
> see pip
: There's a pear core in Juni's pocket, from yesterday. She picks out the pips, and makes a hole with her thumb, right beside the stone.
juni.soft: There. He'll want something to dig up.
> emote ami !
: Ami laughs. It turns over in the middle, and comes out as something else. They stay there until it's finished.
> idle juni
> face juni ami
juni.grave: Have you got a crowbar?
ami.dry: I've got a *bear*.
> goal acre 22 8 Go down to the Low Acre, and see about that gate

# gatedown
> move juni 21 10
> move ami 23 10
> face juni up
> face ami up
juni.shy: I used the long nails. I was very cross.
> anim ami spellcast 6
> burst ami moon
> see beargate
: Ami whistles at the trees. There's a noise like a rug being shaken, and a bear comes down the lane, puts both paws on the top bar, and leans.
: The gate leans back. So Juni gets in beside all that fur, puts her shoulder down, and shoves.
> anim juni thrust 8
> shake 0.8
> sound boom 0.4
> wait 500
> shake 1.2
> set gate
> anim juni sit 6
> anim ami sit 6
> burst 22 8 dark
: It goes all at once. So do they.
juni.laugh: Ow! That was *your* elbow!
ami.laugh: That was *my* elbow! I felt it twice!
> wait 700
> idle juni ami
> face juni ami
> face ami juni
juni.look: What'll we do with it?
ami.look: ...Burn it?
> wait 700
juni.dry: Well. You'd know how.
: It's a joke. It's the first one either of them has made about it. They both hold very still, to see if it'll bear the weight.
> wait 500
: It does.
> set gatefire
> goal acre 13 17 Sit down for a minute, on the low wall

# treaty
> move juni 13 19
> move ami 14 19
> place juni 13 18.1 down
> place ami 14 18.1 down
> lift juni 20
> lift ami 20
> anim juni sit 6 chair
> anim ami sit 6 chair
> look 14 15
: There are two smooth places on the top of this wall. They've got rather small.
juni.look: There used to be a loose stone. Third one along. We kept a...
ami.soft: It won't still be there.
> sound chest 0.4
> see treatytin
: It's still there.
> note
: *THE TREATY. One. No biting. Two. The high end is Ami's on Tuesdays. Three. Cores at BRAM only.*
> note
: *Four. NOBODY GOES HOME WITHOUT SAYING. Signed, J. Fairweather. Signed,* and then there's a drawing of an owl.
> wait 700
juni.look: You broke number four.
ami.sad: They got us up at four in the morning. Your gran had had her row with the elders, and we were going, and it was *now*. I said I had to go and tell you. They said there wasn't time.
ami.sad: I was right under your window. I could have shouted. I thought I'd wake your gran.
juni.sad: I sat up here every day till Easter.
> wait 900
juni.look: What was it even *about?*
ami.look: Old Row. The elders wanted to burn it, before it spread. She wouldn't have it.
juni.look: ...They were right. Weren't they?
ami.dry: They were very *rude*.
> wait 600
: The gate burns down to red. All the way up the hill there's nothing in the way.
ami.dry: So. Truce?
juni.dry: Till the full moon.
ami.dry: Till the full moon. Then I'm going back to not being able to stand you.
juni.warm: So am I. I'm looking forward to it.
> idle juni ami
> lift juni 0
> lift ami 0
> place juni 13 19 right
> place ami 14 19 left
> anim juni thrust 5
> anim ami thrust 5
: They shake on it. It's a perfectly good handshake. It ought to have been over some time ago.
> wait 600
ami.shy: It's got dark.
juni.shy: So it has.
ami.shy: The Lady'll be open.
> idle juni ami
> set truce
> heartseed
> goal mere 27 34 Take the south road out of Sill, to the Moonmere

# acre_path
[!letter] : There's a gate across it, and then the hill, going up into the dark.
[letter !gate] ami.grave: That's the way we came down.
[gate !home] : The old hill path. It goes round the back of everything, a whole day's walk, up to the Pale Hills. There's nothing across it now.
[home !pk_0] ami.warm: They'll be down when the snow comes. All forty of them. I hope you like the smell of wolf.
[home !pk_0] juni.warm: I've started cooking.
+ [pk_done] : There's a path worn into it now, going up. You can see it from the house.
+ [pk_done] ami.soft: They'll be down again when it snows.

# acre_stump
[!met] juni.soft: I'll be back tomorrow.
[met !ash] : Ami walks round it, as if it might be asleep.
[ash !home] juni.look: It's quiet now. It's just a stump.
[home] > see shoot
[home] : Green comes back after fire. It's taken its time. There's one leaf on every one of them, all nineteen, all the same morning.

# rematch0
nan: There you are. There's a ribbon owing, isn't there? It was never settled.
juni.warm: It *was* settled.
ami.dry: It was not.
? Be Juni => juni
? Be Ami => ami
? Leave it for today => no
= no
> end
= juni
ami.warm: Loser does the washing up.
> fight bout2
> go on
= ami
juni.warm: Loser does the washing up.
> fight bout3
> go on
= on
> set rematch
> face juni ami
> face ami juni
dorrit: And that's a win! Whose was it? I wasn't looking.
nan: She was looking at *me*, dear.
ami.warm: You let me do that.
juni.warm: I did not. I could feel you were going to do it, and I still couldn't stop you.
: They're both a bit out of breath. Neither of them lets go of the other's stick.
juni.shy: ...Shall we go home?
ami.shy: There's washing up.
`;
