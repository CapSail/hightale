// What was in the egg. Found at the hearth after ev_egg, once there's been a winter (pk_done) or once Slate is over. {kit} is the name the player picks.
export default String.raw`
# eg_0
> set eg_0
> fade out 900
> place juni 6 8 right
> place ami 9 9 left
> spawn hen 7 9 down
> title What the Hen Had | Two in the morning
> fade in 900
> see egg
: The hen's making a noise like a kettle with a grudge.
juni.shock: Ami! It's *cracking!* Towels! Hot water!
ami.dry: What's the hot water for?
juni.shock: I don't *know!* They always say hot water!
> wait 500
: There's a line down the side of the egg, as thin as a hair. They wait. They wait for an hour. It doesn't get any longer. The purring's stopped.
juni.worry: Why's it stopped? What's the matter with it?
ami.look: There's too many people looking at it.
juni.worry: There's only us!
ami.grave: Put the lamp out. You don't look straight at them. You look at something next to them, and you wait.
juni.look: How do you know?
> wait 600
ami.look: It's how they got me to come to the fire.
> fade out 900
: So they sit in the dark, and look next to it.
> wait 1200
> sound bones 0.25
> wait 700
: Something small and wet and extremely cross puts a foot on Ami's hand.
> wait 500
> spawn kit 8 8 down
> fade in 900
> emote juni !
juni.soft: Oh. Oh, what *is* it?
: It's got ears like a cat, and a tail like a cat. It's got a beak. It's about as big as a fist, and most of that's eyes.
> face juni right
: It looks at Juni. It looks at the hen. It looks at Ami, and it goes on looking.
> wait 700
: The hen has a good look as well. Then she gets down off the basket, and walks out, like somebody who's done her bit.
> unspawn hen
juni.warm: It thinks you're its mother.
ami.shock: I'm *not!*
juni.laugh: Don't tell me! Tell *it!*
> face ami left
ami.look: I'm not. All right? I don't know anything about it. I'm only somebody who was here.
> wait 500
: It goes straight up the front of her dress, one foot after the other. It gets in under her hair, behind her left ear, and goes to sleep.
> unspawn kit
juni.warm: You explained that beautifully.
ami.shy: ...Don't make me laugh. I'll wake it up.
juni.soft: What'll we call it?
? "Moth." => moth
? "Crumb." => crumb
? "Thursday." => thurs
= moth
> set c_moth
juni.warm: Moth. It'll be after the lamp all night.
ami.shy: It hates the lamp.
> go on
= crumb
> set c_crumb
ami.shy: Crumb. It's got down the back of my neck.
> go on
= thurs
> set c_thurs
juni.warm: It's Thursday. I mean, it is. It's gone midnight.
ami.dry: It's Wednesday.
juni.shy: Don't tell Nan.
> go on
= on
> fade out 900
> wait 500
: It won't eat.
: They try it with milk, and fish, and a bit of pear. They try it with a worm. Everybody's a bit embarrassed about the worm. By the second night it's stopped purring.
> place juni 7 9 right
> place ami 8 9 left
> fade in 900
ami.sad: It's lighter than it was. I can feel it. It's *lighter*.
juni.worry: Who'd know? Who'd know about something that came out of the longest night there ever was?
> wait 600
ami.look: Somebody who sat up in it.
> set tired
> goal watch 16 10 Take {kit} to Ottoline, at the observatory on Lantern Fell

# eg_1
> goal none
> set eg_1
> place juni 15 11 up
> place ami 16 11 up
> face ottoline down
ottoline: You've got something in your hair.
ami.worry: It won't eat. It's called {kit}. We don't know what it is. Have you ever...
> spawn kit 17 11 down
> wait 900
: Ottoline takes her spectacles off. She wipes them on Bess's cardigan. She puts them back on, and it's still there.
ottoline: Where did you get that?
juni.shy: It was under a hen.
> wait 700
ottoline: She *said*.
> move ottoline 18 10
: She goes along the shelf with one finger. She doesn't have to look for long. It opens by itself.
> see firstpage
: It's forty years old. There's a drawing in the margin, in a great hurry. It's all ears. It's all eyes. There's a beak.
> note
: *Saw it AGAIN! On the gatepost, by the east lamp. O. says it was an owl. O. says it was a cat. O. is going to feel very silly.*
> wait 900
ottoline: Every hard winter. She'd come in with frost in her hair, and say that there'd been one on the gatepost. And I would say, Bess, there is no such animal.
ottoline: I said it for forty years. I had *charts*.
> wait 900
> move kit 18 11
: {kit} goes across the desk, and over the southern stars, and leaves small wet feet on all of them. It gets to the book. It sits down on its own picture.
> face ottoline down
> wait 1100
: She puts out one finger. It leans on it.
ottoline: Well. I feel very silly, Bess.
> wait 1500
: Nobody looks at her. They look at something next to her.
ami.grave: It isn't eating. We've tried everything. Did she write down what they eat?
> note
: *They won't eat by themselves. I left it a sardine, and it only looked at me. So I sat down on the step and had mine, and it came and had the other half. I think they like the company.*
> wait 700
ami.look: ...Is that all?
ottoline: You're to sit down, and have your supper.
> wait 500
: She's got her hand flat on the bottom of the page.
juni.look: What's the other bit?
ottoline: It's a private bit.
> wait 900
> note
: *You have to leave them a window. They've got to go out in it when it's clear, or they never get their growing. Mostly they don't come back. I cried all Sunday. O. thinks I've got a cold.*
> wait 1200
ottoline: I did think that she had a cold.
> face juni ami
: Ami's stopped smiling. She holds out her arm, and {kit} runs up it.
juni.soft: *Mostly*.
ottoline: Bess was a very careful observer. If she'd meant *never*, she would have put *never*.
> unspawn kit
> goal farmhouse 7 9 Go home, and sit down to supper

# eg_2
> goal none
> set eg_2
> fade out 700
> place juni 7 8 right
> place ami 11 8 left
> spawn kit 9 8 down
> fade in 900
> see soup
: So they sit down. They sit all the way down, with their boots off, and a bowl each. It's only leek.
: {kit} is on the table. It's looking at the wall. It's *not* looking at Ami's bowl, in a very particular way.
juni.soft: Shall I...
ami.soft: Don't look at it. Look next to it.
juni.soft: I'm looking at the pepper.
> wait 700
: Ami has some soup. She has some more. Then she puts the bowl down, a bit nearer the middle than she needs to, and gets very interested in a spoon.
> wait 1400
: There's a noise like a very small drain.
> emote juni !
juni.shy: *Ami*. It's...
ami.soft: I know. Don't say it so loud.
: She's crying into her supper. She doesn't stop eating it, though. It might put it off.
> fade out 1000
: After that it eats everything. It eats the leeks, and the string off the leeks. It gets as big as a loaf. It gets as big as two.
: It learns to climb, on the curtains. It learns to fly, by falling off things. There's only one place it'll sleep, and Ami goes about for a month with a crick in her neck, and won't hear a word about it.
> unspawn kit
> place juni 6 8 left
> place ami 5 9 left
> spawn kit 3 8 down
> title A Clear Night | A month later
> fade in 1000
: And then there's a clear night, with no wind. {kit} has been on the windowsill since supper, with its nose on the glass.
juni.soft: It wants to go out.
ami.look: It's cold out.
juni.soft: It's got a coat on.
ami.cross: It's only *little!*
> wait 900
: Juni doesn't say anything. It's all coming down the thread, and it isn't cross at all.
? Open the window => open
? "One more night." => wait
= wait
+ > set c_onemore
ami.grave: Tomorrow. We'll have one more night, and then tomorrow.
: So the window stays shut. Nobody sleeps. {kit} doesn't make a fuss. It just goes on sitting there, being good about it.
: At three in the morning Ami gets up.
ami.sad: I can't. It's being *polite*.
> go on
= open
: Neither of them moves. Then it's Ami who gets up.
ami.sad: I know. I *know*. I'm doing it.
> go on
= on
> move ami 4 8
> sound chest 0.3
: It's always been a stiff window. She has to lean on it. All the cold comes in at once, and all the stars.
ami.soft: Go on, then. You don't have to say anything.
> wait 700
: It looks at her. It puts its whole head against her face, once, hard.
> wait 500
> sound flap 0.5
> burst kit moon
> unspawn kit
> wait 1400
: And then it's only a window.
> wait 900
> move juni 5 8
> emote ami !
ami.shock: Don't *shut* it!
juni.soft: I wasn't going to. I was going to prop it open.
> fade out 700
> place juni 4 9 down
> place ami 5 9 down
> anim juni sit 6
> anim ami sit 6
> fade in 700
: They sit on the floor underneath it, with one blanket.
ami.sad: It's what they're for. Going. You can't keep them in. I *know* that. I know that better than anybody.
> wait 900
ami.look: Juni. Is this what it was like?
juni.look: What?
ami.grave: Me. When I went off. When I said I'd be back, and I didn't say when. Is this what you were doing?
> wait 900
juni.soft: Yes.
ami.sad: Every time?
juni.soft: Every time.
> wait 700
ami.cross: It's *horrible!*
juni.warm: It is, a bit.
ami.sad: How did you *stand* it?
> wait 600
juni.look: I made soup. I'd leave the lamp on, and tell myself that it wasn't for anybody. And then you'd come in, and say it was freezing in here. And I'd think, oh, good. She's complaining. She's stopping.
> wait 1000
ami.shy: I won't ever be late again.
juni.dry: You will.
ami.shy: Then I'll shout. From the gate. As soon as I can see the lamp.
juni.soft: That'd do. That'd do me very well.
> fade out 1200
: The fire goes out. It gets grey, and then it gets pink. There's frost on the blanket. There isn't anything on the sill.
> fade in 900
ami.look: *Mostly*, she said.
juni.soft: Mostly.
> wait 800
ami.sad: Well. It ate. And it was warm. And there was somebody who sat with it. That's more than some...
: She doesn't finish that one. Juni hears where it was going. She puts it by, for later.
> wait 1200
> sound flap 0.6
> shake 0.5
> spawn kit 7 9 down
> emote ami !
: Something comes in through the window like a thrown cushion, hits the table, knocks over the pepper, and skids.
> wait 500
> idle juni ami
: It's got frost on its ears. It's enormously pleased with itself. It's carrying something.
> move kit 6 9
: It walks across the floor, and puts it down in front of Ami. Then it sits, and looks at the wall.
juni.look: What is it? What's it brought?
> wait 700
ami.shock: It's a sardine.
> wait 900
: It's *half* a sardine.
> wait 1300
ami.sad: ...It's had its half.
: So Ami sits down on the cold floor, and has hers. It's got frost on it, and a bit of fluff. It's the worst thing she's ever eaten. She has every bit.
> wait 700
juni.worry: Whose sardine *is* that?
> wait 500
bram: *Only me! Has anybody seen my breakfast?*
> wait 900
: By the time they've stopped laughing it's gone up the front of her dress, and in behind her ear, and out like a lamp.
> unspawn kit
juni.soft: Shall I shut the window?
ami.soft: No. Leave it.
> wait 700
: So they did. It's been open ever since. It's always a bit cold in that kitchen now, and nobody's ever complained.
> set eg_done tired
> heartseed

# eg_pet
[!eg_p1] : {kit} has got the warm end of the hearth. When it purrs, the plates walk along the shelf.
[!eg_p1] ami.soft: Evening, trouble.
[!eg_p1] > set eg_p1
[!eg_p1] > end
[!eg_p2] : It gives Juni a long look. Then it puts one foot on her face, and leaves it there.
[!eg_p2] juni.shy: Is that good?
[!eg_p2] ami.warm: That's *very* good.
[!eg_p2] > set eg_p2
[!eg_p2] > end
[!eg_p3] : The hen looks in, every morning. She walks all the way round it. She puts one of its ears straight. Then she goes back to work.
[!eg_p3] > set eg_p3
[!eg_p3] > end
: It opens one eye. It's you. It shuts it again.
`;
