export default String.raw`
# alm0
> set almanac
[home] > see almanac
[home] : It's a fat green book, and it's been holding up the short leg of the stool for as long as Ami's been here.
[!home] : It's a fat green book, and it's holding up the short leg of the stool.
juni.shock: Oh. That's Gran's almanac.
ami.dry: You're standing a bucket on it.
juni.look: I know. I wasn't ready to open it, and it was the right height.
> wait 500
: Ami gets down on the floor and finds a flat stone for the stool. She wipes the book on her skirt. She puts it in Juni's hands, and doesn't say anything at all.
> see pages
: Inside there are eight pages, and every one of them has a heading, and five neat squares with nothing in them.
juni.soft: She was going to press one of everything. She only got as far as the headings.
ami.look: These pages are stuck. There's something behind.
juni.laugh: Honey. She got honey on everything.
> wait 400
ami.soft: What if we filled it in?
> note
: *Press one of each thing into Gran's almanac, here or from the menu. Every finished page helps for good. And comes unstuck.*

# alm_she
> set alm_she
> wait 500
: Juni reads it again. She's got a very odd look on her face.
juni.worry: Who's *she?* Gran never had a gardener.
ami.soft: You.
juni.shock: What?
ami.soft: It's you. *She's* you. She isn't writing to you. She's writing *about* you.
> wait 700
juni.look: Then who's she writing to?
> wait 600
: The hens can be heard thinking. Ami shuts the book, and puts it on the shelf, and stands there with one hand flat on the cover for longer than it needs.
ami.grave: We'd better do another page.

# pg_bed
: The last corner of the last leaf goes down, and the page gives a small sticky sigh, and becomes two pages. There's writing on the inside. It's quick, and square, and it doesn't waste ink.
> note
: *Carrots want a light hand and no conversation. She'll talk to them. You won't stop her. Water after she's gone in.*
[alm_she] juni.cross: I don't talk to them that much!
[alm_she] ami.dry: You told one about your knee.
[!alm_she] > then alm_she

# pg_hedge
: The page comes unstuck with a crackle, and lets out a smell of leaves.
> note
: *Everything in a hedge is free if you don't mind bending down. She doesn't look where she puts her feet. Go in front.*
[alm_she] : Ami's gone in front since the day they met. Nobody told her to. She reads it twice, and looks extremely smug.
[!alm_she] > then alm_she

# pg_water
: This one's been wet. The ink's run at the edges, but it's all still there.
> note
: *There's an old fellow in the pond. Leave him be, he's had a hard time of it. She'll want to give him a name. He's got one. He'll say it's worth more than mine.*
[alm_she q_duke] juni.shock: He did say that! That's exactly what he said!
[alm_she !q_duke] juni.shock: There's a *who* in the pond?
[!alm_she] > then alm_she

# pg_summer
: The page opens as if it had been left in the sun.
> note
: *She burns. Nose first. She'll tell you she doesn't. There's a hat behind the door, and she'll say it makes her look like a mushroom. It does. Make her wear it.*
[alm_she] : Ami goes and looks behind the door.
[alm_she] juni.cross: No.
[alm_she] ami.warm: It's *lovely*.
[alm_she] juni.cross: I look like a mushroom!
[alm_she] ami.warm: I know. She said.
[!alm_she] > then alm_she

# pg_dark
: This page is heavier than the others. It comes away slowly.
> note
: *What keeps: potatoes. Onions. Temper. About once a year, at the back end, she'll go quiet. It's nothing you've done. Don't fix it. Sit there.*
[alm_she] > wait 500
[alm_she] juni.soft: I didn't know that she knew that.
[alm_she] : Ami doesn't try to fix it. She sits there.
[!alm_she] > then alm_she

# pg_shelf
: A bit of string comes out with this one, and a very old raisin.
> note
: *Top shelf's for anything she mustn't find. Birthdays and so on. She can't reach it, and she won't admit it. You might be able to. I don't know how tall you are.*
[alm_she] : They both look at the top shelf. Then they both look at Ami, who comes up to about Juni's chin. Ami gets the stool, and puts a crate on the stool, and gets there.
[alm_she] ami.warm: So *that's* why there's a shelf there.
[alm_she] juni.worry: What's up there? Ami? What have you *put* up there?
[!alm_she] > then alm_she

# pg_shore
: There's sand in the fold. It must be sixty years old.
> note
: *I never got her to the sea. I always meant to. There was always something wanted picking. You take her, will you. Don't let her say the pears need her. They don't.*
[alm_she d_done] ami.soft: I did. I took you.
[alm_she d_done] juni.soft: You did. You got me right to the bottom of it.
[alm_she !d_done] juni.look: I did always say that. That the pears needed me.
[alm_she !d_done] ami.grave: Then we'll go. I'll carry you if I've got to.
[!alm_she] > then alm_she

# pg_last
: It's the only page with no heading. It comes unstuck quite easily, as if it had been waiting.
> note
: *I've left this till last because I'm no good at it. She'll have told you I was a tough old boot. I was. I had to be both of them. I taught her to graft and to keep a fire in, and I taught her not to need anybody, and that's the one I'd take back.*
[alm_she] > wait 700
[alm_she] : Neither of them reads the next bit out. They've both got to it at the same time.
[!alm_she] > then alm_she

# alm_all
> wait 600
: That's all eight. The whole book's fatter now, and it smells of every month of the year. When Juni closes it, there's a lump at the back that wasn't there before.
ami.look: There's something in the cover.
> see pocket
: It's a pocket, sewn shut. The stitches are small and cross. Ami does them one at a time with the point of her knife, so as not to hurt anything.
> note
: *To whoever she brings home.*
> wait 900
> note
: *I don't know who you are. I've thought about you a good deal. I'd like to have had a look at you.*
> note
: *She'll say she's got one of everything and that's plenty. One bowl, one spoon. It's a lie. There were always two. When it got to be just her and me at the end, and then I could see it'd be just her, I put the other one by. I couldn't stand to think of it sitting there clean.*
> note
: *You'll be wanting it now.*
> wait 1000
> see spoon
: It's a spoon. It's quite an ordinary one. It's got a dent in it that matches the dent in the other.
> wait 900
juni.shock: I looked *everywhere* for that spoon.
> wait 500
: And then she isn't talking any more. Ami gets both arms round her, and the thread fills up to the brim, and for once Ami doesn't have to be told what to do. It's written down. *Don't fix it. Sit there.*
> wait 900
: There's one more line, squeezed in at the bottom, where the paper runs out.
> note
: *If you're not kind to her I'll know. If you are, well. Then I'll know that.*
> wait 700
> heartseed
> heartseed
> heartseed
> xp 200
ami.soft: Goodnight, Gran.
> wait 500
: They have soup. They have it out of one bowl still, because you can't change everything at once. But there are two spoons in it.

# mo_1
> place juni 9 6 down
> place ami 10 7 down
: It's morning. It's the first one that nobody's had to run anywhere in.
juni.look: What do people do?
ami.dry: I don't know. I'm usually over a hill by now.
> wait 500
juni.warm: I could make tea.
ami.warm: ...You could make tea *slowly*.
: So she does. It takes forty minutes. It's the best tea either of them has ever had, and nobody gets attacked in the whole of it.

# mo_2
: Ami's side of the bed is empty, and cold. Juni's been lying there for a while, not thinking anything about it. She's not thinking it quite hard.
> wait 500
ami.dry: Why's your heart going like that? I'm on the *roof*. There's a slate off.
juni.shy: I knew that!
ami.dry: You didn't.
juni.warm: I know it *now*.

# mo_3
> see frogboot
: There's a frog in Juni's boot. It's been there all night. It's put some moss in.
juni.soft: Well, I can't wear that one.
ami.dry: It's a frog.
juni.warm: It's a frog who's *settled*.
: She does the whole day's work in one boot and one of Ami's. They're different heights. She goes round in a slight circle.

# mo_4
juni.warm: You were talking in your sleep.
ami.worry: What did I say?
juni.laugh: "No, that's *her* potato."
> wait 500
: Ami thinks about it, with a good deal of dignity.
ami.dry: Well, it was.

# mo_5
> see proudhen
: Something is standing on Juni's chest. It's a hen.
juni.cross: How did you get in?
: The hen looks at Ami. Ami's looking at the ceiling.
ami.soft: She was cold.
juni.warm: There are two more under the blanket, Ami.
ami.dry: They were *all* cold.

# mo_6
> see heights
: Ami's drawn a line on the door frame, with the date by it. It's just above Juni's head. She's drawn another one above her own.
juni.cross: I'm twenty-eight. I've stopped growing!
ami.dry: You don't know that.
: She's drawn a third one, low down, by the hinge. It says *HEN*.

# mo_7
: Juni wakes up with her nose in the back of Ami's neck, and an arm gone dead, and somebody's knee where a knee shouldn't be.
: She could move. She works out that she'd have to move about four things, and one of them's holding her hand.
: The arm's only been dead for an hour. She's got another one.

# mo_8
> see cowwindow
: There's a noise like a door being told off. It's Duchess. She's got her head in at the kitchen window, and she's eaten the curtain.
juni.cross: That was my good curtain!
ami.dry: That was your *only* curtain.
> wait 400
: Duchess breathes out. All the cups steam up.

# mo_9
ami: I made breakfast.
> wait 600
: They look at it together.
juni.worry: Which bit is...
ami.dry: That's egg.
juni.worry: And the black?
> see burntegg
ami.dry: That's also egg.
: Juni eats every bit of it. She has seconds. Down the thread, quite clearly, Ami can taste what it's really like. That's how she knows what it is to be loved.

# mo_10
> see dogbed
: The dog's on the bed. Nobody let the dog on the bed.
ami.cross: Did you let the dog on the bed?
juni: I thought you did.
: The dog keeps his eyes shut. One ear's up. He's listening to see how it comes out.
> wait 400
juni.warm: He's not *on* the bed. He's on *you*. It's different.

# mo_11
> see seajug
: There's a jug of sea water on the step. There's a note, and it's soggy. *I was up this way (rain). Sorry about the step. Love, Merrow.*
juni.warm: He *came to see us*.
ami.dry: He came as *drizzle*.
: They stand out in it for a bit, with their faces up, so as not to be rude.

# mo_12
: Juni's found a grey hair.
juni.shock: Look at that! That's not a leaf! That's a *hair!*
ami.look: Where?
: Ami looks at it from very close up for some time. Then she kisses it.
juni.cross: You'll be sorry when they're all like that.
ami.soft: I'd like to see it. All of them. I'd like to be there for the whole lot.
> wait 600
: She hears what she's said. She goes red, slowly, from the neck. But she doesn't take it back.

# mo_13
: It's a very wide bed. They each started off with half.
: Juni's got nine inches. Ami's lying across the rest like a bridge. The blanket's on the floor.
juni.warm: You slept in a *tree* for nine years.
ami.dry: I'm making up for it.

# mo_14
> see blackcard
: There's a card come through the door. It's thick and black, with a gold edge. It says: *No reserve. Tuesday. If you happen to be in. I have been learning to make scones.*
juni.shock: From the Auctioneer!
ami.cross: What does he want for them?
: Juni turns it over. On the back, in much smaller writing, it says: *Nothing. I keep checking.*

# mo_15
: Ami's sitting on the step with her boots on, and her coat on, looking at the lane.
> wait 500
: Juni stops in the doorway. She waits. She's got very good at it.
ami.shy: I was only going to see if the plums were out on the top road.
juni.warm: That sounds nice.
ami.grave: I'd be back by noon.
juni.warm: All right.
> wait 600
ami.look: I was sitting here because I wanted to say so first. Before I went. I've never *done* that.
juni.soft: Bring me a plum.
: She's back by eleven.

# mo_16
> see onestar
: There was a clear sky all night, and neither of them slept much, for looking at it. It's gone, now it's morning. There's only one star left. It's very low, and it's staying up late on purpose.
juni: Morning, Bess.
> wait 400
ami.dry: She says your pie needs less egg.
juni.cross: She does *not*.
ami.warm: She says you *know*.

# mo_17
> see egg
: The thing under the hen has moved. It was on the left of the nest, and now it's on the right.
juni.worry: Did you do that?
: The hen looks as though she'd very much like somebody to tell her what's going on. From underneath there's a sound like a cat being pleased inside a bell.
ami.shock: It *hums*.
juni.warm: So do I. You said it was annoying.
ami.warm: I said that I could hear it.

# mo_18
> see jam
: There's jam on the door handle. There's jam on the kettle, and the cat from next door, and on one page of the book about soil.
juni.worry: I only made two pots.
ami.worry: Where's the other one?
> wait 400
: They look at the ceiling.
juni.shy: Ah.

# mo_19
juni.warm: Say something nice about me.
ami.dry: Why?
juni.sad: I've just woken up, and I've got a face like a dropped pie.
> wait 700
: Ami gives it real thought. It takes so long that Juni's nearly asleep again.
ami.soft: When you come into a room I stop checking where the door is.

# mo_20
> see bigleaf
: There's a parcel from Slate. It's very well wrapped, with a label, and a label about the label. Inside there's a leaf.
juni.warm: From Sprig!
: It's as big as a plate, and it's a bit singed at one corner. Somebody has stamped it *RECEIVED: ONE (1) SUMMER.*
ami.warm: That's Ivy.
: They put it on the shelf, next to the lamp, where the sun gets at it.
`;
