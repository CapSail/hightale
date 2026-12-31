export default String.raw`
# t_eve
juni.worry: That's everybody. That's everybody who said yes.
ami.grave: That's everybody.
> wait 500
: So they light the lamps, and put the soup on, and Juni changes her clothes four times.
> fade out 900
> set t_sup
> goto supper 29 17 left dark
> party juni ami
> title The Long Table | Fairweather Orchard, that evening
> fade in 1200
> place juni 29 17 left
> place ami 30 17 left
> look 18 17
> wait 900
: They only went to shut the hens in. They were gone for ten minutes.
> wait 700
juni.shock: Oh.
> wait 500
> see supper
: It's full. All eleven yards of it. There are lamps in the pear trees, and somebody's got a fiddle, and everybody's talking at once, with their mouths full of Pella's bread.
ami.shock: They *came*.
juni.soft: You're squeezing my hand.
ami.soft: You're squeezing mine.
> goal supper 17 16 Say hello to people. When you're ready, take the two chairs in the middle

# sp_gate
ami.soft: We can't leave. We *live* here.
# sp_nan
nan: Sixty-one! I've counted. She only ever got to forty!
juni: Where's Dorrit's shoe?
nan: Under the table, dear. It's a long story. It's the same story as last time.
# sp_dorrit
dorrit: That bread's too good. People will expect things.
# sp_wick
wick: Don't tell me how many it is. Nan's told me three times. My Linnet would be *livid*. She'd be going up and down the lane in her slippers, looking for a sixty-second.

# sp_pella
[lettersdone] pella: This is Annis! She makes the soap! She's had two loaves! I've been up since three, and I've never been so happy in my life, and I can't feel my arms!
[lettersdone] > end
pella: I've been up since three! I've made ninety loaves! I've never been so happy in my life, and I can't feel my arms!
# sp_bram
bram: Only me! And the hens. They wouldn't be left. One of them's in the salad.
# sp_hesper
: Hesper's sitting down. She's got a plate, and a drink that somebody else poured.
hesper: Nobody's asked me for anything in forty minutes. I keep getting up. And then I remember, and I sit down again. It's like being on a boat.
# sp_hanne
hanne: That's my net they've got the lamps hung on. I said they could. That stargazer they've put next to me says the soup's wrong. She's right. I like her.
# sp_ottoline
ottoline: The woman on my left has said four words to me, and all of them were *no*. I'm having a perfectly nice time.
> see whitemouse
: There's a white mouse asleep in her cuff.
# sp_osk
osk: I've been sat down an hour. I keep thinking it's dark somewhere. And then I look up, and there's that.
: He means the moon.
osk: Who lights it?
# sp_pell
pell: He asked me to dance, dear. He's got a stamp for it. He stamped my hand.
# sp_tam
tam: Sixty wolves, and not one of them has bitten anybody. Grey said grace. It went on a bit.
: He's put his chair next to Ami's. He's had to move two people to do it.
# sp_maris
maris: I can see six hills from here! And you put the pudding on fire! On *purpose!*
# sp_corin
corin: I've told her it's only brandy. I've told her that hills don't get cold at night. I don't think she believes in any of it. I think she just likes me to go on.
# sp_bear
: Somebody's given him a tablecloth. He's holding his bowl in both paws, very carefully, like something with an egg in it.
ami.warm: He wants to know if it's every night.
# sp_ink
: He's by the hedge. It's an excellent hedge.
inkcap: I've been here an hour and ten minutes. I'd planned on four.
# sp_aunts
aunt1: We're not dancing, dear. We're only swaying.
aunt2: It starts with swaying, Agaric!
# sp_merrow
> see bucket
: The bucket's in the good spot, by the fire. There's a paper of chips balanced on the rim. A small wave comes up, and takes one, and goes back down.
> wait 400
: Next to it the Registrar is sitting very straight on a folding chair. He's got a form on his knee. It says *Reason for attending*, and he's been looking at it since six o'clock.
juni.warm: You could leave it blank.
registrar: I could *leave it blank*.

# t_sit
juni.soft: Are we ready?
? Sit down => go
? In a minute. I want to look at it => no
= no
ami.soft: Take your time. It isn't going anywhere.
> end
= go
> goal none
> place juni 16 15 up
> place ami 17 15 up
> look 17 15
: There's a gap in the middle, on the long side, where the two stools were. The stools have gone. Pella's cousins are on them.
juni.shock: Oh! We're two chairs short.
ami.dry: I can stand.
> move nan 15 13 and
> move dorrit 18 13
> face nan juni
> face dorrit ami
nan: No, you can't.
> wait 600
: She and Dorrit have been waiting for this all evening. You can tell. They've each got hold of something with a sheet over it.
dorrit: They were in our roof.
nan: Forty years. We went and got them in out of the rain, the night after. We always said we'd give them back when somebody...
dorrit: You're making a speech.
nan: I'm not making a speech!
> wait 500
: They take the sheets off.
> see twochairs
: They're only kitchen chairs. One's been painted yellow, badly, by somebody in a hurry. The other's plain, and it's very well made, and it's been mended at the back with one neat peg.
> wait 900
juni.sad: Those are Linnet's. That's Linnet's and Wick's.
dorrit: They're for sitting on.
> wait 800
: Nobody says anything. All the way down the table, people have put down their forks.
+ [wk_done] : They're all being very careful not to look at Wick.
ami.worry: We can't take those.
+ [wk_done] wick: Nobody's asking you to *take* them. They're asking you to sit down. Your soup's going cold.
+ [wk_done] juni.worry: Wick, it's your *chair*.
+ [wk_done] wick: I made that one, and she painted that one. She got more of it on the cat. Forty years with a sheet on! She couldn't sit still for ten minutes!
+ [wk_done] > wait 700
+ [wk_done] wick: I'm not crying. It's the onions.
+ [wk_done] : There aren't any onions. It's leek.
+ [wk_done] wick: Go on, love. You have the yellow one. It creaks. I want to hear it.
[!wk_done] nan: They've been up there with a sheet on for forty years, being sad, dear. That's no life for a chair.
> wait 700
> place juni 16 16 down
> place ami 17 16 down
> anim juni sit 6 chair
> anim ami sit 6 chair
: So Juni sits in the yellow one. And it creaks. And everybody breathes out at once, and somebody drops a pie, and it all starts up again, twice as loud.
+ [wk_done] : Wick's got her eyes shut. *There*, she says, to nobody. *There you are, you noisy thing.*
> card lanterns
> wait 600
: There's a great deal of soup. It's leek. There's a pie that people pass along without a word, and one very old woman who has it all to herself. Bram tells the story of the hens. The hens tell it better. Grey sings. Nobody has ever found out how to stop Grey.
juni.soft: Look at them. Look at them all. I want to do it every year.
ami.warm: You've got soup on your chin.
juni.shy: You could tell me where.
ami.warm: I could.
> card off
> then t_gate

# t_gate
> place juni 16 16 down
> place ami 17 16 down
> anim juni sit 6 chair
> anim ami sit 6 chair
> look 26 17
> music off
> wait 600
: It's Tam's wolves who go quiet first.
> spawn auctioneer 28 17 left
> wait 700
: There's a man at the gate. He's got a red coat, and it doesn't fit him as well as it did. He hasn't got a hammer.
> emote pella !
> emote bram !
pella: That's him! That's the one who sold my laugh!
> wait 500
: People are getting up. Hanne is getting up. She's got the ladle.
auctioneer: I'm not selling anything.
> wait 500
auctioneer: I've nothing left. I was only walking. There was a mark cut in a tree. And then another one. I thought, that'll be for somebody. And I'd nowhere else to...
> wait 500
auctioneer: What's the price?
juni.grave: Of what?
auctioneer: Of *that*.
: He means the table. He says it like somebody who's been hungry for a good long while, and has only just been told what the word is.
> wait 600
: Everybody looks at Ami. She was the one he sold.
> wait 900
? The card says everybody => yes
? Make him ask properly => ask
= ask
ami.grave: You could ask.
> wait 600
auctioneer: I don't know how that's done.
ami.look: No. I didn't either. You just say it, and then you have to stand there. The standing there's the horrible part.
> wait 700
auctioneer: ...May I sit down?
> wait 800
ami.soft: There. That's all it is.
> go yes2
= yes
: Ami gets the card out of her pocket. She's had it there since the first day. She reads it all through again, as if there might be something on the back.
ami.grave: It says *everybody*. It doesn't say *except*.
> go yes2
= yes2
> idle ami
> place ami 17 15
> move ami 26 17
> face ami auctioneer
: She walks the whole length of the table to do it. She stops in front of him. He's a good deal smaller without the hammer.
auctioneer: What am I bid?
> wait 700
ami.warm: Nothing. It's supper.
> wait 1000
: He doesn't understand. He goes on not understanding all the way up to the table. Then somebody shoves up, and somebody puts a bowl in his hands. It's Hanne. She fills it right to the top, and she looks at him the whole time as if she'd like to drown him in it.
hanne: Eat. You're thin.
> unspawn auctioneer
> music tavern
> wait 600
> place registrar 17 16 down
> move ami 17 15
: Ami goes back to her chair. There's a Registrar on it.
registrar: I was told to mingle.
> face ami registrar
juni.warm: Oh dear. No chairs.
ami.dry: None at all.
juni.warm: It says to bring one.
> wait 400
> place ami 16.3 16.05 left
: So Ami sits down on Juni, in front of sixty-one people and a bear. There's a cheer. She puts her cold nose in the side of Juni's neck.
ami.warm: I made this one.
juni.laugh: You *found* this one.
> fade out 1200
> then t_after0

# t_after0
> party juni ami
> music camp
> set t_done
> place juni 15.5 18.9 down
> place ami 18 19 up
> lift juni 30
> anim juni sit 6 chair
> look 17 17
> fade in 1200
: It's past two. People have gone home, or they've gone to sleep where they were. Osk and Mrs Pell are still dancing, very slowly, to nothing at all. The bucket's gone out with the tide. He said thank you eleven times.
> move ami 17 19 slow
> place ami 16.5 18.9 down
> lift ami 30
> anim ami sit 6 chair
> see onechip
: They're sitting on the end of the table, with their feet on Linnet's chair and Wick's. There's one chip left in the paper.
juni: You have it.
ami: You have it.
> wait 500
: They have half each. It's cold. It's extremely good.
juni.soft: Ami. You had your back to the lane.
ami.worry: What?
juni.soft: All night. You sat down in that chair with your back to the lane, and the gate wide open, and you never once looked round.
> wait 1100
: Ami looks round. There's the lane. It's just a lane. It goes up to the road, and it comes back down again.
> wait 900
ami.shock: I didn't notice.
juni.soft: No.
> wait 700
: What comes along the thread is very quiet, for something that size. It's like a big animal lying down.
> wait 800
: The card's on the table, under a cup. Juni finds a pencil behind her ear. She thinks for a bit. She writes something under Linnet's chicken.
ami: What have you put?
> wait 500
> note
: *EVERY YEAR.*
ami.laugh: You've drawn a chicken.
juni.cross: That's a wolf!
> wait 600
: Ami laughs. She laughs so much that she has to lie down, right there on the table, among the crumbs. She holds up one hand to be pulled up by. And Juni takes it, and then doesn't pull.
juni.warm: It's a very strong table.
ami.warm: Is it?
juni.warm: It's oak. It's held up sixty-one people's elbows.
ami.dry: There are wolves about.
juni.dry: They're asleep.
ami.dry: There's a *bear*.
juni.warm: He's facing the other way. He's a gentleman.
> wait 500
: Ami gets one finger into Juni's collar, and winds the thread round it, once, twice, in no hurry whatever.
ami.warm: You'd better put out the lamp, then.
> heartseed
> heartseed
> coins 200
> xp 200
> fade out 1400
> note
: In the morning there's a new line cut in the wood, under all the others. *STOP IT, YOU TWO.* It's Dorrit's writing. Nobody can work out when.
> goto orchard 25 33 up dark
> fade in 1200
`;
