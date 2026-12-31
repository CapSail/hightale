// Hesper and the sea. She said to ask her on a Monday. Starts by talking to her at the Goose, once the sea's been up (d_done) and she's been to supper (t_done).
export default String.raw`
# he_0
> set he_0
> place juni 6 9 up
> place ami 4 9 up
> face hesper down
> title Mondays Are Dead | The Slow Goose
> look 5 7
: There's nobody in. The fire's low. Hesper's polishing a glass that's been clean since breakfast.
ami.look: It's Monday.
hesper: Is it?
[fr_hesper2] ami.look: You said to ask you on a Monday. You said that you'd have your hat on.
> wait 500
: The hat's on its hook, behind the bar. It's straw. It's got nineteen years of dust on it, and a small spider, who's doing very well.
+ [!fr_hesper2] ami.look: Whose is that?
+ [!fr_hesper2] hesper: The hat? It's mine, love. I was eighteen. I was off to see the sea, and my mother put her back out. So I said I'd mind the bar, just for the week.
+ [!fr_hesper2] juni.sad: And you never got there?
+ [!fr_hesper2] ami.soft: You could go today. We'd mind the bar.
[fr_hesper2] hesper: Oh, *that*. Well, I would, love. Only there's a man coming about the barrels.
+ [!fr_hesper2] hesper: Well, I would, love. Only there's a man coming about the barrels.
juni.look: When?
hesper: Thursday.
> wait 700
hesper: And there's the step wants doing. And I've got a soup on.
ami.soft: Hesper.
hesper: It's nine hours! I can't be away for nine hours. Somebody might come in!
> spawn dorrit 9 12 up
> sound chest 0.3
> move dorrit 7 7
> face dorrit left
: Somebody does. It's Dorrit. She marches up to the bar, and ties on an apron.
dorrit: Well? Go on, then. Off you go.
hesper: You can't pour!
dorrit: I'm not going to pour. I'm going to tell them all that they've had enough.
> wait 900
: So that's the barrels, and the step, and the soup. She hasn't got anything left to hold up in front of her. She puts the glass down.
hesper: I'll tell you what it is.
> wait 700
hesper: It's been a very good sea. I've had it nineteen years. I've had it on wet nights, when the last one's gone home and I'm doing the floor. It's *enormous*. It does all sorts. What if I get there, and it's only some water?
> wait 900
? "It is only some water." => water
? "Then you'll have two." => two
= water
> set c_hewater
ami.look: It is only some water.
hesper: Well, there you are.
ami.soft: It goes on a bit, though.
> go on
= two
> set c_hetwo
juni.soft: Then you'll have two of them. You don't have to give the other one back.
: Hesper looks at her for some time.
> go on
= on
> wait 600
: Ami's got the hat down. She blows on it. She puts the spider somewhere safe. Then she stops, and turns it over.
ami.look: There's something in the band.
> wait 500
: It's a coach ticket. It's gone the colour of tea. *SILL to THE COAST. Monday.*
juni.warm: You had your *ticket!*
hesper: I'd forgotten that was in there.
> wait 900
ami.grave: It's a single.
> music off
> wait 1500
: You can hear the soup.
hesper: ...Yes. It would be.
> wait 900
hesper: I never told anybody that. I always say that I was going to *see* the sea. I was going to go, and not come back.
> wait 700
hesper: I'd got a bag. I hadn't left a note, I was going to post one. And I came down those stairs at six in the morning, and there was Mum on the kitchen floor, with her back gone, and she said, *oh, thank God, you're up*.
> wait 1300
hesper: So I put the kettle on.
> wait 1300
juni.sad: Did you ever tell her?
hesper: What for? She'd only have been sorry.
> wait 900
: She's got a cloth in her hands. She's folding it. She's got it down to about the size of a stamp.
hesper: So I can't very well go now, can I? I mean, what if I get there, and I'm still eighteen? What if I just keep walking?
> music camp
> wait 1200
: Ami thinks about that. She's the only one in the room who can.
ami.grave: I've done that. I've done it a lot.
> wait 700
ami.soft: You want to get a return.
> wait 1500
> emote hesper !
: It's a long time before Hesper laughs. It starts somewhere down by the barrels. When it gets to the top there's a good deal of water in it.
hesper: Nineteen *years!* And nobody ever said!
> wait 700
dorrit: The coach goes at ten.
> wait 500
: Hesper puts on her hat.
> fade out 1200
> unspawn dorrit
> look off
> then he_1

# he_1
> set he_1
> goto strand 20 17 down dark
> party juni ami
> place juni 19 16 down
> place ami 22 16 down
> spawn hesper 21 15 down
> face merrow down
> title The Top of the Last Hill | Lantry Strand, about seven in the evening
> music camp
> set dusk
> wait 400
> fade in 1200
: The coach puts them down at the top of the path. Hesper's got her eyes shut. She's had them shut since the last milestone.
hesper: I can smell it. Is that it? It smells like a wet dog with money.
juni.warm: That's it.
hesper: Don't tell me. No. Tell me. What's it doing?
> wait 500
ami.soft: Come and see what it's doing.
> move juni 20 24 slow and
> move ami 23 24 slow and
> move hesper 21.5 24 slow
> look 22 25
: They take an elbow each. It's all downhill. The path gets soft under her boots, and then it isn't a path.
> wait 700
ami.soft: Now.
> wait 1600
: Hesper opens her eyes.
> wait 2000
hesper: Oh.
> wait 1100
hesper: It's not as big as I said.
juni.worry: Isn't it?
> wait 1300
hesper: ...Oh, no. Hang on. It keeps *going*.
> wait 1500
: She doesn't say anything clever. She's got a hundred stories, and she looks for one. They've all stayed at home.
> wait 1100
> move merrow 24 25
> face merrow left
merrow: Excuse me. I'm so sorry. Is one of you called Hesper?
> emote hesper !
hesper: Who wants to know?
merrow: I'm the sea.
> wait 900
hesper: Well, you would be.
merrow: It's only that I've got something of yours. It came down the river. I'd have sent it back, but it didn't say where from. So I've been keeping an eye out.
> see bottle
: It's a cider bottle. It's from the Goose. You can still see the goose. There's a bit of paper in it, rolled up small.
> wait 900
hesper: I'd forgotten that. I dropped it off the bridge. I'd only been behind the bar an hour.
> note
: *Dear Sea. I am ever so sorry but I have been held up. I will come next Monday. Yours, H.*
> wait 1600
: Nobody says anything. A small wave comes in, and thinks better of it.
merrow: I didn't know which Monday.
> wait 900
merrow: So I've been looking out on all of them.
> wait 1900
: Hesper's a big woman, and she's got a big voice, and she's stood behind that bar for nineteen years with everybody's troubles going into her like coats into a cupboard. Nobody's ever seen her cry. She does it standing up, with her hat on.
hesper: I'm *late*.
merrow: No, no. It's still Monday.
> wait 1300
> look 22 26
> move hesper 22 28
> move hesper 22 29
> move merrow 24 26
: She gets her boots off. She goes in as far as her ankles, and she shrieks.
hesper: It's *FREEZING!*
merrow: I'm so sorry! I could...
hesper: Don't you *dare!*
> wait 900
: She goes in up to her knees. She's got her trousers rolled up, and she's holding her hat on. She stands there. Something goes by, and has a look at her toes.
hesper: What do you do all day?
merrow: I go in and out, mostly.
hesper: That's what I do.
> wait 1100
> look 22 27
> move juni 19 25
> move ami 20 25
> face juni right
> face ami right
> anim juni sit 6
> anim ami sit 6
: Juni and Ami sit down on the shingle. They've got a bag of chips. Nobody's asked them for anything, either.
juni.worry: Do you think that she'll come back with us?
> wait 700
ami.soft: She's got a return.
> wait 700
juni.soft: So did you. In the end.
ami.shy: I had to get mine off a tree.
> wait 1300
: It gets dark. The lamps come on, out in the bay, one after another. Down by the water there's somebody in a straw hat, talking and talking, and the whole of the sea has gone flat, so as not to miss a word.
> fade out 1400
> idle juni ami
> unset dusk
> unspawn hesper
> then he_2

# he_2
> set he_2
> goto inn 9 11 up dark
> place juni 6 9 up
> place ami 4 9 up
> face hesper down
> title Tuesday | The Slow Goose
> look 5 7
> wait 400
> fade in 1000
: The hat's back on its hook. It's gone a funny shape. It's dripping on the barrels.
hesper: He'd got no idea about tides, you know. He just *does* them. I had to explain it to him.
> wait 600
juni.soft: Was it as good as yours?
> wait 700
hesper: No. It was a lot colder. And it hadn't got any whales in, and it never once turned into a horse.
> wait 900
hesper: It *waited*, though. I'd never thought of putting that in.
> wait 1300
: She's got a pin in her mouth. She's putting something up on the wall, over the pump, where everybody'll see it. It's a coach ticket. It's quite a new one, and there's a corner off it.
> note
: *THE COAST to SILL. Return.*
> wait 1100
ami.look: What's the bucket for?
> wait 500
: There's a bucket, down at the end of the bar. It's got a cushion under it, and a clean glass next to it. Hesper goes rather pink.
hesper: Mondays are dead. I said that he could come up on the tide.
> wait 600
juni.warm: *Hesper*.
hesper: It's only a *bucket*.
> wait 900
: She wipes down the bar. She does it all the way to the end, and round the bucket, and she's humming. It goes in, and it goes out.
> look off
> heartseed
> give cider 2
> set he_done
: *The bar at the Goose is shut on Mondays now. There's a sign. "Gone to see a man about some water."*
`;
