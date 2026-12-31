// The first snow: the Pack comes down to the barn. Found at the hearth once the harvest supper is over (or once Slate is), so any save can get to it.
export default String.raw`
# pk_0
> set pk_0
> fade out 900
> set snowy
> place juni 7 6 down
> place ami 9 10 down
> title The First Snow | Fairweather Orchard, the end of the year
> fade in 900
: Ami smelled it at breakfast. She's been standing by the door ever since, with her nose up, like a dog that's heard a cart.
ami.soft: There. That's it. It's started.
> see onionpot
: Juni's been cooking since noon. It's the big pot, the one that takes two people to lift.
juni.warm: They'll be hungry. It's a whole day's walk, isn't it? I've done forty bowls. And I've done the barn. And I've hung up the...
ami.dry: I've seen the curtains.
juni.laugh: They're *nice* curtains!
> wait 500
juni.look: How long after it starts do they come?
ami.look: They'll be at the top of the hill by now. They'll be down by dark.
> fade out 800
> set snownight
> wait 500
> place juni 7 8 right
> place ami 8 9 up
> fade in 800
: It gets dark at five. At seven Juni puts the lid back on. At nine she takes it off again, and looks in, and puts it back.
juni.worry: Perhaps they stopped to look at something.
ami.grave: For four hours?
> wait 600
juni.worry: You did tell them. About the barn.
ami.look: I told Tam.
juni.look: And Tam told the rest of them?
> wait 700
ami.sad: ...Tam says everything as if it's a joke.
? "They'll have gone round." => round
? "They'll come. They've got the marks." => marks
= round
> set c_pkround
juni.sad: They'll have gone round, then. Over the tops. In *this*.
ami.grave: They might be just late.
> go on
= marks
juni.soft: They'll come. They've got your marks to follow.
ami.sad: If they can see them. There's a foot of snow on everything.
> go on
= on
> wait 500
: They sit up until the candle's gone. Then there isn't anything else to do, so they go to bed.
> fade out 900
> place juni 10 6 down
> hide ami
> wait 900
: Some time in the night Juni wakes up.
> sound blunt 0.25
> wait 500
> sound blunt 0.25
: Something's going, down at the bottom of the hill. Tap, tap, tap. It goes on and on.
: It's only the wind in the gate. She pulls the pillow over her ears. She's halfway to turning over.
> wait 1200
: There isn't a gate.
> show ami
> place ami 9 7 right
> fade in 200
> emote juni !
juni.shock: Ami! *Ami!* We *burned* it!
ami.shock: What? What did we burn?
juni.shock: The *gate!* Get your boots on! There's somebody *knocking!*
> set tired
> goal acre 22 12 Somebody's knocking. Run down to the Low Acre

# pk_1
> goal none
> place juni 21 11 up
> place ami 23 11 up
> spawn sorrel 22 8 down
> spawn tam 21 8 down
> spawn pack1 20 8 down
> spawn pack2 23 8 down
> spawn pack3 24 8 down
> spawn pack4 21 6 down
> spawn pack5 23 6 down
> spawn wolf 20 6 down w1
> spawn wolf 24 6 down w2
> set pk_1
> look 22 9
: There hasn't been a gate here for months. There's one post left. They've stopped at it, all forty of them, in the snow, in rows, as if somebody had drawn it.
> sound blunt 0.25
: The old woman in the middle has got a stick. She's knocking on the post.
> wait 600
juni.shock: Why didn't you come *in?* There isn't any gate!
tam: I *said* that! I said there were curtains! They thought it was one of mine.
sorrel: Is that Fairweather's girl?
juni.shy: It's Juni.
sorrel: You've got odd boots on, Juni.
[t_done] sorrel: I didn't come to your supper. I told them it was my feet.
[t_done] : It wasn't her feet. You can hear that it wasn't.
> wait 500
sorrel: The last time we stood here, nobody came. So I said we'd knock. If it was no, we'd be on our way before it got deep.
ami.worry: How long have you been *knocking?*
tam: What time is it?
: It's snowing on all of them. There's a small boy asleep on somebody's back, with a white hat on that isn't a hat.
? "I heard you. The last time." => told
? "There's always a barn." => barn
= told
> set c_told
juni.sad: I've got to say something first. I heard you. The last time.
> go on
= barn
juni.soft: There's always a...
: It's three more words. Gran said them every winter of her life. Juni gets as far as the second one, and it won't come out. There's something in front of it.
juni.sad: No. I've got to say something first. I heard you. The last time.
> go on
= on
: Ami's hand comes and finds hers. It's freezing.
juni.sad: I was in bed. I wasn't asleep. I knew it wasn't the wind. And I didn't come.
> wait 1300
: Nobody says anything. Forty people don't say anything. Tam's looking at his boots.
> wait 700
sorrel: I know you did.
> emote juni !
sorrel: I was at the front. I saw a candle go on, and I saw it go off again.
ami.shock: You never *said!*
sorrel: Who to? You were carrying a dog.
> wait 700
sorrel: I thought, that's a girl on her own in a house, in the middle of the night. And there's forty of us at the bottom of her hill, and the last she knew of us was smoke.
sorrel: I'd have put it out too.
> wait 1000
: Juni's crying too hard to see. It doesn't matter. She knows where everything is.
sorrel: Well? I've got very old feet.
> face juni ami
juni.sad: There's...
ami.soft: Go on.
> face juni up
juni.soft: There's always a barn.
> wait 900
sorrel: Yes. That's what *she* said.
> anim juni emote 5
> sound wolf 0.3
: The old grey wolf's first over the line. He doesn't look at it. Then it's everybody.
> fade out 900
> then pk_2

# pk_2
> set pk_1
> goto barn 9 10 up dark
> place juni 8 10 up
> place ami 10 10 up
> spawn sorrel 9 7 down
> spawn tam 12 8 left
> spawn pack1 4 7 right
> spawn pack2 6 6 down
> spawn pack3 14 7 left
> spawn pack4 5 10 right
> spawn wolf 13 11 left w1
> fade in 900
> look 7 5
: The curtains are yellow. They've got pears on.
> look off
tam: See? *See?* I said!
> wait 400
> see hotpot
: It takes two of them to get the pot down the hill, and it takes about a minute to empty it. Juni goes round with the ladle. She gets to the old woman, and says what you say.
juni.warm: Have some more. I made too much.
> wait 1100
: Sorrel puts her spoon down.
juni.worry: What? What did I say?
ami.soft: That's what your gran used to say. Every night. *I've made too much.*
sorrel: Every night, for eleven winters. We all knew. You'd see her smoke start at noon.
> wait 500
sorrel: When did she stop doing it?
> wait 900
juni.look: She didn't.
> emote ami ...
juni.look: Every first snow. She'd do the big pot, and she'd stand at the back door with the lid in her hand. And then she'd say she couldn't think what had come over her. We'd be eating it till the Sunday after next.
juni.sad: I thought she couldn't *count*.
> wait 1500
: Somebody's put a log on. It takes a long time to catch.
sorrel: I told her that street wanted burning. She said over her dead body. I said that could be arranged.
sorrel: I was going to come down in the spring, and say sorry. When she'd cooled off. And then I thought, next spring. There were such a lot of them.
juni.soft: You swept the floor.
sorrel: I couldn't think what else to do.
> wait 900
> face juni ami
: Ami's gone rather quiet, over by the wall. It's too much in one go, for somebody who can feel two people's worth of it. Juni looks about for something to do with her hands.
juni.warm: *Tam!* Socks. I knitted you some.
> move juni 11 9
> face tam juni
> see sock
tam: Ah, now. You'll have done one of them too big. I've only got...
> wait 700
: He's got his boot off. He's putting it on. It's got a pear on it. It's got a place for every toe, the way they do them for children. There are three places.
juni.shy: Eight. I counted.
> wait 900
tam: That's... that's quite a good joke, Juni Fairweather.
: He has to go and look at a wolf for a while.
> move ami 14 10
> face ami right
ami.look: What's that hat doing on a nail?
juni.shy: It's my hat. The other one. I thought, he never got to finish it.
> wait 1200
: It's hung quite low down. It's at about the height a dog could reach.
> emote ami ...
: Ami goes and stands with her face in the front of Juni's bodice for as long as it takes. Nobody looks. They're a very polite pack.
> fade out 900
> hush
> place juni 8 10 up
> place ami 9 10 up
> place sorrel 9 7 up
> place tam 11 8 left
> wait 600
> fade in 900
: Last thing at night they do the names. Juni knows about it. You could hear it from the house, when she was small. She's never been in the middle of it.
> see sadwolves
> sound wolf 0.35
: They go round, one after another, low, all of them together. Everybody gets one. *Sorrel. Tam. Grey*, which Grey does himself.
> sound wolf 0.35
: Then they all go up a third, and hold it. That's Ami. She looks at the floor as if she'd paid for it.
> wait 900
: And it stops. And one very old voice goes on, all by itself. It's a name they don't do.
> wait 700
sorrel: *Fairweather*.
> emote juni !
juni.shy: Oh. You don't have to. I'm not...
tam: That isn't you. That's your gran.
> wait 1600
: Nobody helps her with it. She holds it for sixteen years' worth. It cracks in the middle, and she goes back, and does it again properly.
> wait 1200
tam: *Now* it's you.
> sound wolf 0.5
> shake 0.3
: Forty people, and eleven wolves, and they've all been wanting to for months.
: Juni's never been in the middle of anything that loud. She'd say thank you, if she'd got anything left to say it with.
> fade out 1200
> hide sorrel
> hide tam
> place juni 9 6 down
> place ami 8 6 down
> anim juni sit 6
> anim ami sit 6
> wait 500
> fade in 900
ami.shy: Would you mind if we didn't go back up to the house?
juni.soft: I was hoping you'd say that.
: They get about a foot and a half of hay, between a small boy and a wolf. Somebody's elbow's in Juni's ear. Something's licking Ami's feet.
juni.soft: They'll go again. Won't they? When it thaws.
ami.look: Yes. They always do.
> wait 700
ami.grave: I hate that bit.
> fade out 1200
: It smells dreadful. It's lovely.
> set pk_2 tired
> unset snownight
> heal
> goto barn 9 11 up dark
> fade in 900

# pk_3
> set pk_3
> fade out 1000
> set snownight
> place juni 10 6 down
> place ami 8 9 down
> title The Thaw | Four in the morning
> fade in 1000
: It's the drip that wakes her. It's coming off the roof, all the way round the house.
: It's four in the morning. Ami knows what four in the morning sounds like. She's got her boots on before she's opened her eyes.
> wait 600
: They're moving about, down there. They're being quiet. There's a wolf being told to hush.
> emote ami sweat
ami.shock: No. No, no. Not *again*.
: She doesn't think. She's eleven. She goes straight out of the door, and down the hill, and she runs all the way.
> fade out 700
> goto acre 24 18 up dark
> hide juni
> place juni 27 21 up
> place ami 24 18 up
> spawn sorrel 23 14 down
> spawn tam 26 14 down
> spawn pack1 21 13 down
> spawn pack2 20 15 right
> spawn pack3 28 14 left
> spawn wolf 19 14 right w1
> look 24 16
> wait 400
> fade in 800
: They've got their packs on. They're all in a line. It's *now*.
> move ami 24 16
sorrel: There you are. It's going to be wet. We want to be over the top before it gets soft.
ami.shock: I've got to go and tell her! I've got to go up and say! You can't just, you never give anybody any *time*, I've got to...
> wait 1100
sorrel: Well, go and get her, then.
> wait 700
ami.sad: ...What?
sorrel: Go and get her. We'll wait.
ami.look: How long?
sorrel: I don't know. How long does it take?
> wait 900
: Ami opens her mouth. There's nothing in it. She's been getting ready to have this row for sixteen years, and there's nobody on the other side.
sorrel: I should have said that the last time. You were hopping from one foot to the other, just like that. I've thought about it a good deal.
+ [u_night] sorrel: We knew how to do it, too. We sat by a wall for you once. Three nights.
> wait 1000
> show juni
> move juni 25 17
juni.soft: It's all right. I'm here.
> face ami juni
juni.soft: You ran straight past me. I was sitting on the step with my boots on.
ami.shy: *Why?*
juni.warm: It's four in the morning, love. I know what day it is.
> anim ami emote 5
> wait 700
: So they do it properly. It's number four. *Nobody goes home without saying.* There are forty of them, and eleven wolves, and everybody gets a turn. It takes until noon. Some of them go round twice.
> fade out 900
> unset snownight
> place juni 23 16 up
> place ami 24 16 up
> place sorrel 23 13 down
> place tam 25 14 left
> fade in 900
tam: I'm wearing them. Look. All eight.
juni.warm: Don't you get them wet!
> face ami sorrel
sorrel: Are you coming? You can always come. I'm bound to ask.
> wait 700
ami.soft: No. I live here.
> wait 900
: She's never said it out loud before. It's quite a short sentence. She looks round to see if anybody's going to argue.
sorrel: We used to say that you were half gone.
ami.look: I know. I used to hear you.
sorrel: We had it the wrong way round. You'd only half got here.
> wait 1300
: She puts her old hand flat on top of Ami's head for a moment, the way you'd check a loaf. Then she goes.
> sound wolf 0.4
> fade out 1100
> unspawn sorrel tam pack1 pack2 pack3 w1
> set pk_gone
> wait 700
> goto barn 9 10 up dark
> place juni 9 9 up
> place ami 9 11 up
> wait 300
> fade in 1000
: Afterwards Juni goes to see to the barn. She doesn't come out for some time.
> move ami 10 10
ami.worry: Juni? What is it? What's the matter?
> wait 700
: There's straw everywhere. There are forty bowls. One of the curtains is on its last nail, and something's been sick in the manger.
juni.sad: Ami, *look* at it.
ami.worry: I'll do it. You sit down. I'll get the...
juni.laugh: No! Don't! They haven't *swept up!*
> wait 1200
> emote ami !
: You only sweep the floor if you don't think you're coming back.
> wait 900
> anim juni emote 5
: They stand in the middle of it, holding on to each other. It really does smell awful. It's a good while before either of them sees the nail.
> look 15 9
> wait 500
> look off
ami.look: Where's your hat gone?
> wait 1100
: There are tooth marks in the wood. And outside, going up the hill, there's one line of paw prints that isn't with the others.
ami.soft: He's taking it up to Button.
> set pk_done tired
> unset snowy snownight
> fade out 900
> goto acre 32 20 down dark
> place juni 32 20 down
> place ami 33 20 down
> heartseed
> fade in 900

# pk_air
: It's quiet in here now. It still smells. They've agreed not to do anything about it.
juni.warm: I'm only airing the curtains.

# pk_sorrel
[!c_pks1] sorrel: She used to stand just there, with the ladle. She was the only person who ever shouted back.
[!c_pks1] juni.soft: What was she like? When she was shouting?
[!c_pks1] sorrel: Loud. Right, about half the time. You could never tell her which half.
[!c_pks1] juni.laugh: No. You couldn't.
[!c_pks1] > set c_pks1
[!c_pks1] > end
[c_pks1 !c_pks2 c_told] sorrel: You said it first, out there. Before I'd even got my foot over. That's more than I ever managed.
[c_pks1 !c_pks2] sorrel: That one's stopped looking at the door.
[c_pks1 !c_pks2] ami.shy: I'm standing *right here*.
[c_pks1 !c_pks2] sorrel: Yes. That's what I'm saying.
[c_pks1 !c_pks2] > set c_pks2
[c_pks1 !c_pks2] > end
sorrel: We'll go when it thaws. You'll hear it, from the hearth. Have an evening in. You've earned it.

# pk_tam
[!c_pkt] tam: They said, *is it one of your jokes, Tam?* And I said, *no, there really are curtains.* And they laughed for a mile.
[!c_pkt] ami.dry: What did you say then?
[!c_pkt] tam: I said they'd got pears on. That finished them off.
[!c_pkt] > set c_pkt
[!c_pkt] > end
tam: My feet are warm. I keep telling people. They've asked me to stop.

# pk_grey
: He's lying underneath the hat. He isn't touching it. He's only making sure.

# pk_p1
pack1: Forty years I've been coming down hills. It's the first time that there's been a *rug*.

# pk_p2
pack2: Is she always like this, your one? She's mended my coat. I was in it.
ami.warm: You get used to it.
ami.shy: I haven't, yet. But I'm told you do.
`;
