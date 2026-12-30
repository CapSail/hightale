export default String.raw`
# t_tam0
> set t_tam0
tam: Supper. In a house?
juni.warm: At a table. Outside. Everybody's asked. The Pack as well.
> wait 400
tam: Wolves don't sit.
ami.dry: They can stand.
tam: It isn't the standing. They won't go down off the hill to a door. They don't know what one's for. Nobody's ever left them a mark that went to one.
> wait 500
> see scratches
: Ami's stopped smiling. She's looking at the nearest pine. There's a scratch on it at about the height of her shoulder, and older ones under that, going down to the height of a child's.
ami.sad: They're for leaving. The marks. I taught you that. You cut one when you go, so that whoever's behind knows which way.
tam: You did teach me that.
ami.look: You could cut one pointing the other way.
> wait 400
tam: Could you?
ami.look: I don't know. I've never been going to anywhere.
: She gets out her knife. She looks at it.
juni.warm: It's about four trees, I'd think. From here to our door.
tam: Our door, she says.
ami.shy: Don't *you* start.

# t_mark1
> set t_mark1
> anim ami slash 8
> sound claw 0.4
> wait 500
> idle ami
> see cutmark
: The old mark says *gone*. It's one long cut, slanting away downhill. Ami thinks about it for some time. Then she cuts another across the top of it.
juni: What does it say now?
ami.shy: *This way*. I think. It might say *cheese*. Nobody's ever done one before.

# t_mark2
> set t_mark2
> anim ami slash 8
> sound claw 0.4
> wait 500
> idle ami
: One of the bare trees, at the edge of Grandmother's clearing. You can see it from the hill road.
juni.warm: You're getting quicker.
ami.grave: There's something behind us.
juni.worry: What sort of thing?
ami.worry: Big. It's been behind us since the first tree. It stops when we stop. It isn't hunting. I don't know what it's doing.

# t_mark3
> place juni 31 14 up
> place ami 33 14 up
> anim ami slash 8
> sound claw 0.4
> wait 500
> idle ami
> see bigbear
: The third one, on the Fernway. And a shadow falls over the tree, and over Ami, and over Juni, and a good bit of the path.
> shake 0.7
juni.worry: Ami. The thing behind us.
ami.grave: Yes.
juni.shock: It's a bear.
ami.grave: It's not *a* bear. Look at the size of him. That's three bears.
? Stand very still => still
? Say good afternoon => hello
= still
: They stand very still. He comes down on all fours with a thump, right between them and the tree, and puts his nose on the cut. Then he turns round, with his back against it. It's his tree. It's got something on it.
> go fight
= hello
juni.warm: Good afternoon!
: He roars. Pine needles come off. It might only be how he says good afternoon.
> go fight
= fight
> fight t_grizz
: He sits down in the road. He isn't really hurt. He looks like somebody who's been told the shop is shut.
> wait 700
> see twobears
: Ami whistles, very low, and a second bear comes out of the trees, a smaller one, and sits down in the road with them. For a while the three of them say nothing to each other, in a very low voice.
> wait 900
ami.soft: He's old. He's the last one, on this side of the hills. He's been going round looking at the trees every night for years, in case somebody had put something.
> wait 600
ami.sad: And today somebody had.
juni.sad: Oh, no. He thought it was for him.
ami.soft: I've told him what it says. It says *this way*, and it goes to a supper. He wants to know who's supposed to follow it.
> wait 700
: Juni looks at the bear. The bear looks at his feet.
juni.warm: The card says *everybody*.
> wait 500
: He walks behind them, all the way home. He stops at every tree, and reads it again.
> set t_mark3

# t_mark4
> set t_tam
> place juni 14 19 up
> place ami 13 18 up
> face ami juni
: There's only one place left for the last one to go. It's the post beside the front door. Juni painted it this spring. It's the nicest bit of wood on the whole house.
ami.worry: I don't have to. I could do the gate.
juni.soft: Do the door.
> wait 500
ami.worry: It won't come off. They don't come off, that's the point of them. Anybody who comes by will be able to see that this is where...
> wait 600
juni.soft: Where what?
> see doorpost
: Ami cuts it. She takes a long time over it. She does it at the height of her own shoulder.
> anim ami slash 8
> sound claw 0.4
> wait 700
> idle ami
ami.soft: Where I went.
> wait 900
> burst ami moon
: Up on the hill, one wolf asks a question. Then there's a lot of discussion.
juni.warm: Are they coming?
ami.dry: They want to know if there's a dog.
> heartseed
> xp 60
> wait 400
: Juni runs her thumb down the cut. It comes along the thread to Ami as a shiver, right between the shoulders, as if it had been her own back.
ami.warm: ...Do that again. Indoors.

# cove_shut
: A path over the rocks. There's a bit of chimney smoke at the end of it, and a line with nets on.
ami.grave: Not that way.
juni.worry: Do you know who lives there?
ami.grave: No.
: That wasn't true, and they both felt it. Juni doesn't ask. She takes note of where the path is.

# hanne
[t_laid !t_hanne0 calm] > then t_hanne0
[t_hanne0 !t_net] hanne: He sits off the end of my rocks. He comes up when he's bored. Catch a couple of small ones first, and make a noise about it. He can't bear to be left out.
[t_hanne0 !t_net] > end
[t_net] hanne: I've got my whistle on the peg. I've got my net on the line. I've got nothing left to complain about. It's very hard on a woman my age.
[t_net] > end
hanne: You're thin. Is she feeding you?
juni.worry: I'm trying!
hanne: Sit. There's a pot on. There's always a pot on.
> see hook
: It's a very small hut, with a hook by the door where a peg used to be.

# t_hanne0
> set t_hanne0
juni.warm: ...and it's everybody. So it's you, first of all.
hanne: No.
> emote juni !
hanne: I came the once. I walked all night, I shouted, and I had some tea. I'm not walking into a room full of people with nothing in my hands. I'm a net maker. I'd bring a net. And I haven't got one.
ami.dry: You've got nine. They're on the line.
hanne: Those are other people's. *My* net. The blue one.
> wait 600
: Ami knows the blue one. She sat under it for a whole winter, holding the ends.
ami.sad: You were nearly done with it. When I...
hanne: I finished it that morning. I thought, I'll show the child. And you'd gone.
> wait 700
hanne: So I went fishing with it, in a temper. You shouldn't fish in a temper. There's a fish out there as long as a door, and he looked me in the eye, and he took it. He's been wearing it ever since. Like a shawl.
juni.shock: For sixteen years?
hanne: I see him on Sundays.
> wait 500
ami.grave: I'll get it back.
hanne: You don't owe me a net, girl.
ami.soft: No. I'd like to get it, though.
: Hanne looks at her for a bit. Then she goes and gets the good rod.

# t_net
> set t_net
> place juni 16 22 down
> place ami 17 22 down
: The radish doesn't bob. It just goes, as though somebody had shut a drawer on it.
> shake 0.6
juni.shock: It's him! I've got him! He's got me! Ami!
: Ami gets both arms round her from behind, and digs her heels in. Between the two of them they're about as heavy as one door.
> sound squish 0.5
> burst 16 25 moon
> wait 500
> see dukefish
: And up he comes. He's as long as a door. He's grey, and scarred, and very dignified, and round his shoulders, pinned with a crab, there's a blue net.
> wait 700
ami.grave: Hello, sir. That isn't yours.
: He considers this. He's got the face of somebody at the opera.
? Tell him somebody made it => made
? Offer him a swap => swap
= made
ami.grave: Somebody made that. She sat up all winter over it. I held the ends. I want to give it back to her, because I went off without saying anything, and it's the only thing I can think of to carry in.
> go give
= swap
> see scarf
: Juni's got a scarf in her pack. It's green, and Dorrit made it, and it has a mistake in it. She holds it out over the water.
juni.worry: It's wool. It'll be *awful* when it's wet. But it's very you.
> go give
= give
> wait 800
: The old fish looks at Ami for a long moment. Then he shrugs. It isn't easy, for a fish. The net comes down over his back, and floats in to the rocks.
juni.laugh: Thank you!
: He goes down backwards, so as not to turn his back on a lady.
> wait 500
> see whistle
: There's something caught in the blue, right in the corner. It's a tin whistle.
> give whistle
> emote ami !
juni: Is that hers?
ami.look: It's mine.
> wait 900
ami.sad: She gave it me the first week. I used to get lost on the rocks. She said, if you want me, blow that, and I'll come. Wherever you are.
> wait 600
ami.sad: The morning I went, I threw it in the sea. So that I couldn't.
> wait 1000
: For once in her life Juni doesn't know what to say. It lasts for about a wave and a half. Then she wipes the whistle on her shirt, and puts it in Ami's hand, and shuts the hand.
juni.soft: Go on.
ami.worry: It's been sixteen years. It's full of sand.
juni.soft: Go *on*.
> wait 500
> sound squish 0.3
: It sounds like a duck being brave.
> wait 900
: The door of the hut goes back with a bang. And she comes. She's seventy-one, and she's got a spoon in one hand, and one shoe, and she's coming over those rocks like a girl.
> spawn hanne 13 17 down run
> move hanne 16 21 run
hanne: What is it? Where are you? What's happened?
> wait 900
ami.soft: Nothing. Nothing's happened. I'm here.
> wait 600
ami.soft: I just wanted to see if it still worked.
> emote hanne heart
> wait 800
hanne: Of course it still works. Stupid child. I *said*.
: They stand there. After a bit the spoon falls in the sea.
> unspawn hanne
> heartseed
> xp 70
: Hanne's coming to supper. She's given Juni the secret of the pot, which is that you never wash it.

# cove_door
> see stones
: There's one bed, one bowl, and a hook. It's so tidy that it echoes. On the sill there's a row of flat stones, the sort a child would pick. There are a great many of them, and somebody dusts them.

# t_osk0
> set t_osk0
osk: Supper! On land? In the evening?
> wait 400
: You can watch it go out of his face, like somebody turning down a wick.
osk: I can't, though, can I? It's the evening I'm for. There's forty-four of them to light.
juni.look: Couldn't somebody do it for you?
osk: Who'd want to?
ami.warm: Show us. We'll do some tonight.
osk: Well. My knee'd be glad of it. There's five round the square. Mind you say good evening to them. I don't know that it helps. I've just always done it.
> see pole
: Osk hands over the pole. It's been held in the same place for so many years that there's a dip where the thumb goes.

# t_l1
> set t_l1
> sound faerie 0.3
juni.warm: Good evening!
: The lamp comes up slowly, like somebody opening one eye.
# t_l2
> set t_l2
> sound faerie 0.3
ami.shy: ...Evening.
: It comes on straight away. Juni says that that's favouritism.
# t_l3
> set t_l3
> sound faerie 0.3
: Under this one somebody's worn a dip in the step. It's where you'd sit if you were waiting for somebody.
# t_l4
> set t_l4
> sound faerie 0.3
: Mrs Pell pulls her blind up when it lights. She waves. She's waving at Osk. She takes a moment to see that it isn't him.
juni.warm: Oh! Did you see her face?
# t_l5
> set t_l5
> sound faerie 0.3
juni.worry: How does he do forty-four? My arms are coming off.
ami.look: Every night for thirty years. In case somebody's out.

# t_low
> place juni 37 42 up
> place ami 39 42 up
> see bluelamp
: The low lamp's the last one. It's always been the last one. It's as far from the square as you can get, and past it there isn't any more town.
> shake 0.4
ami.grave: Don't light it yet. There's something just the other side of where it reaches.
juni.worry: They're waiting for it to be late.
> wait 400
ami.grave: They're waiting for *him* to be late.
> fight t_glims
> set t_osk
> sound faerie 0.5
> flash #ffe6a8
> burst 38 41 gold
> see yellowlamp
: It lights. All the way back up the hill there are the others, one after another, like buttons on a coat.
> spawn osk 41 42 left
> spawn pell 42 43 left
osk: I heard a noise. I came as fast as I... you've done it. You've done the low one.
juni.warm: We said good evening.
> wait 500
ami.look: Osk. Who's it for?
osk: What?
ami.grave: The lamps. Who are they for?
osk: Well, for whoever's out. So they can see to get home.
ami: And if everybody in Lantry was at the same supper?
> wait 800
: You can hear him counting. His lips move.
osk: ...Then there'd be nobody out.
> wait 600
osk: There'd be nobody out! I could just... I could sit down! I've never thought of that! Pell! Did you ever think of that?
pell: I've thought of it every night for thirty years, dear. I've got a dress.
> emote osk !
> wait 700
: It's very dark down here, so nobody can be sure, but it does look as though Osk has gone the colour of a boiled lobster.
osk: I'll leave the one on, mind. The low one.
juni.soft: Who for?
osk: I don't know. You never do. That's what it's *for*.
> unspawn osk pell
> heartseed
> xp 70

# t_mer0
> set t_mer0
merrow: I'd like to come. I'd like it more than anything. Is that all right to say?
juni.warm: Then come!
merrow: I'm the sea.
> wait 600
juni.worry: Yes. I'd forgotten.
merrow: If I came up to yours, there'd be rather a lot of me. I did come up to somebody's once. It was a Wednesday. They were very nice about it, but they had to move.
ami.look: How much of you has to come, for it to be you?
> emote merrow ?
> wait 500
merrow: I've never been asked that. I suppose... it's all me. Any of it is.
ami.dry: So a bucket would do.
> wait 700
merrow: A *bucket*.
> emote merrow heart
merrow: Could it be a nice bucket?
juni.warm: It can be the best bucket you've ever seen.
merrow: And, only if it isn't any trouble. Could there be chips? I've smelled them. Somebody had some, on the pier, in the year of the big storm. I followed them home.
: Nobody in the orchard has ever made a chip. Juni thinks that carrots would do. You can try it at the pot at home.

# t_mer1
> set t_mer
juni.shy: Well, we've made them. They were lovely. We, um. We didn't bring you any.
ami.warm: She ate them on the step.
juni.cross: You ate them on the step!
merrow: What are they like?
> wait 500
: Juni opens her mouth. It's surprisingly hard to do.
juni.soft: They're hot. They burn your fingers, and you can't stop. You have them out of the paper, and there's never enough, and you always give the last one to somebody.
> wait 700
merrow: Who?
: Juni goes pink. Ami's looking at the horizon, with great attention, and there's salt on her lip.
merrow: ...I see. I'd like to have somebody to give the last one to.
ami.warm: Come up and we'll find you somebody.
> heartseed
> xp 40
: He's so pleased that all the boats go up a foot.

# t_ott0
> set t_ott0
ottoline: Supper. I see. How many people?
juni: All of them.
ottoline: I don't care for people. I had one, and she was enough.
> wait 500
: She's wearing Bess's cardigan. It's done up on the wrong buttons.
ottoline: What will there be to eat?
juni: What would you like?
> wait 700
ottoline: I should like Bess's pie.
juni.warm: Then that's what we'll have! What was it like?
ottoline: It was the most disgusting thing I've ever put in my mouth.
> emote juni !
> wait 400
ottoline: She made it every Sunday for sixty years. It was grey. There was a radish in it. It squeaked. I used to tell her it was *better than last week*. And now it's Sunday, and there's toast, and it's perfectly good toast...
> wait 800
> see chart
: She's looking very hard at a chart of the southern stars.
ottoline: I shouldn't think it can be done.
ami.warm: She'll do it. She can cook anything.
juni.worry: ...I can cook anything *nice*.
> note
: Bess left the recipe in a tin. It says: *flour, a radish, some grapes, you know.* You can try it at the pot at home. You'll have to do it as badly as you can.

# ck_badpie
> place juni 6 6 up
> place ami 8 6 up
> see goodpie
: The first pie comes out golden. It smells of butter. Juni looks at it in despair.
juni.sad: I don't know how it *happened!*
: For the second one she shuts her eyes. She puts in the radish. At the last moment her hand goes out, all by itself, and adds a pinch of salt, and then it's delicious.
ami.warm: You can't do it. You can't be horrible to a pie.
juni.look: Then it'll have to be you.
ami.dry: I can't cook.
juni.laugh: I know!
> wait 500
: So Ami does it, and Juni sits on her own hands.
ami.worry: How much flour?
juni.worry: I can't tell you! That'd be helping!
ami.worry: How long does it go in for?
juni.worry: Oh, this is awful. Ami. Ami, that's the wrong way up.
: Ami has flour to the elbows. There's some on her eyelashes. She's put her whole back into it, and her tongue's between her teeth, and she's never looked less like somebody who's leaving. Juni gets off her hands.
ami.shy: What are you doing?
juni.shy: You've got a bit of...
ami.cross: That's helping.
juni.warm: It isn't helping with the *pie*.
> fade out 900
: They forget the pie for an hour and a half. That was the step that Bess had left out.
> fade in 900
> see badpie
: It's grey. It's got a radish in it. When Ami pokes it, it squeaks.
> give badpie
> set t_pied

# t_ott1
> take badpie
> set t_ott
: Ottoline takes the cloth off. She looks for a good while.
ottoline: It's the right colour.
: She gets a fork. She sits down. She puts a piece of it in her mouth.
> wait 1200
: Her whole face goes in, like a glove.
juni.worry: Is it... is it all right?
> wait 900
ottoline: It's *disgusting*.
> wait 600
ottoline: Oh, that's exactly it. That's her to the life.
: She eats all of it. It takes her twenty minutes, and she cries for most of them, and at the end she turns the plate round, and looks at it, and says to nobody:
ottoline: Better than last week.
> wait 1100
ottoline: I'll come. I shall need a high stool. And I'm not to be sat next to anybody cheerful.
juni.warm: You're next to Hanne.
ottoline: Is she cheerful?
ami.dry: No.
ottoline: Good.
[t_pella] > wait 400
[t_pella] > see whitemouse
[t_pella] : Something small and white comes up out of Juni's collar, walks down her arm, and sits on the edge of Ottoline's plate.
[t_pella] juni.shock: Oh! That's the mouse from the mill. She goes where she likes.
[t_pella] : The mouse looks at Ottoline. Ottoline looks at the list on the wall. *Eat something. Mend the lens. Get a cat.*
[t_pella] ottoline: I shall call her Cat.
> heartseed
> xp 70
`;
