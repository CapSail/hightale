export default String.raw`
# d_clerks0
> move juni 8 14
> move ami 8 15
> see hall
: The Hall is all shelves. The shelves go up into the dark. Two thin grey men get to their feet at exactly the same moment.
juni: We've got a Form 31!
: *A Form 31,* says the first one, *must be accompanied by a Form 30.*
: *There is no Form 30,* says the second one, with tremendous satisfaction.
ami.warm: Juni. Can I?
juni.laugh: Oh, go on.
> fight d_clerks
> set d_clerks
: Paper comes down like snow for some time afterwards.
> goal hall 25 14 Read the first page of the Vow, at the far desk

# registrar
: He has his back to them. He's stamping something, over and over, that's already been stamped.

# d_page0
> move juni 28 14
> move ami 30 15
> look 32 11
registrar: You have a Form 31.
juni: We have. It's stamped.
registrar: So I see. Then you may read the Vow. It's a public document. It has always been a public document. Nobody has ever asked.
: He takes down a book as long as his arm. He opens it to the last page.
ami.grave: The first page.
registrar: The first page is not in use.
ami.cross: The first page.
> wait 500
registrar: I have kept this town alive for three hundred years, young woman. Three hundred. On my own. I have not slept. I would like you to leave.
> shake 0.6
> fight d_registrar
> set d_page
: He sits down on the floor among his papers. He's a very old man, and he has ink on his cuffs.
> see firstpage
: Juni picks up the book. She turns back, and back, to the front. The first page is brown, and the writing on it is plain.
juni.look: "The sea asks one true promise, freely made, once in a hundred years. Let two people make it, and let them mean it." That's all. That's all there is.
ami.grave: And then?
juni.worry: Then it's different ink. "The two to be a Bride of Lantry and the Tide. The Bride to be chosen by lot. The Bride to be *fetched*."
> wait 600
registrar: They asked me to make it tidy. "Two people." Which two? Who would come? What if nobody did? I was a clerk. I thought, if I wrote it down properly, it would be sure to happen.
juni.sad: And it was.
registrar: It got up, one night. The Vow. It got up off this desk and walked out. It has been running things since. I only do the stamping.
registrar: Three of them. I sent three of them up that aisle for a mistake in the minutes.
: Nobody can think of anything to say. In the end it's Ami who sits down on the floor next to him.
ami.grave: There's one you haven't sent.
registrar: It'll come for her tomorrow night, whether I send her or not.
ami.grave: Then we'd better find the Tide and ask what he wants. Has anybody done that?
registrar: ...There isn't a form for it.
> goto lantry 47 24 left
> then d_quarrel

# registrar2
[d_done] registrar: I slept. Eleven hours. I'd forgotten that one's arm goes dead.
+ [e_d_registrar_stamp] registrar: I found the one you stamped. It's upside down. I've had it framed.
+ [e_d_registrar_hand] registrar: I keep looking at this finger. The dent's going.
[d_done] > end
registrar: Past the low street, the sea floor drops away. He'll be out there. He's always out there. He sends his regards every year. I file them.

# d_quarrel
> place juni 46 24 left
> place ami 48 24 left
juni.look: One true promise. Two people who mean it.
ami.look: Mm.
juni.worry: It doesn't have to be Maris. It doesn't have to be the Tide. It only has to be two people.
> face juni ami
juni.soft: Ami. It could be us.
> emote ami !
> wait 600
: Ami goes away. She doesn't move. But Juni feels her go, all down the length of the thread, like a door closing at the far end of a house.
ami.shock: No.
juni.worry: I'm not asking you to marry me. It says a promise. Any promise! You could promise to do the washing-up!
ami.worry: It has to be true. If I say it, and it isn't true, it leaks. You heard her. People drown.
juni.sad: So it wouldn't be true.
ami.cross: I didn't say that.
juni.cross: What did you say?
ami.cross: I said I don't know! I don't know what I'll be like in a year! Nobody does! You just say you do, and everybody claps!
> emote juni anger
juni.cross: I know what I'll be like in a year! I'll be there! I'll be in the orchard, same as always, wondering if you've counted the doors again!
> wait 500
: And that was true as well, and it goes down the thread like a dropped plate, and they both stand there and hear it break.
ami.sad: You said you didn't mind.
juni.sad: Well. I do.
> wait 900
: A shoal of small fish comes round the corner, sees them, and goes back.
juni.sad: ...Ami.
ami.cross: What.
juni.dry: I'm out of air.
> wait 700
ami.cross: You are not.
juni.cross: It's been an hour! I was busy shouting!
: They look at each other. They're both still furious. There's really only one way to do it.
> move juni 47 24 run
> sound faerie 0.4
> burst juni moon
: It's not a kind one. It's got teeth in it, and most of the argument. Ami has a brass buckle in each fist. Juni pulls her in by the ribbon and gives as good as she gets. It goes on for a good deal longer than air.
> emote juni heart
> emote ami anger
> wait 500
juni.cross: I'm still cross with you.
ami.cross: Good. So am I.
juni.cross: Fine.
ami.cross: You've got my ribbon.
juni.cross: I know I've got your ribbon.
: She doesn't give it back.
> set d_quarrel
> goal deep 20 33 Go south past the low street, into the deep, and find the Tide

# d_aunt0
> see aunt
: There's something lying on the sand, long and grey, the size of a cart. It has one eye open.
? Leave her be => no
? Go closer => go
= go
: She isn't angry. She's just old, and very large, and somebody's come too near her flower.
> fight d_aunt
> set won_aunt
: She has a good look at the pair of them. Then she goes off into the dark, with great dignity, like an aunt leaving a party.
> xp 40
> end
= no
ami.dry: Sensible.

# d_merrow
> move juni 18 34
> move ami 22 34
> look 20 36
: Beyond this the sand stops. There's no bottom to it. There's a rock at the edge, and somebody's trying to stand behind it. He's too tall.
juni.worry: Hello?
merrow: There's nobody here.
juni.soft: Are you the Tide?
> wait 400
> face merrow up
merrow: ...I'm called Merrow. I made myself small, to be polite. Is it small enough? I'm not certain how big you are.
juni.soft: It's very good. It's nearly right.
merrow: Is it tomorrow? I know it's tomorrow. I've been trying to be ill.
ami.look: You don't want to get married.
merrow: I've never even met her! I never met any of them! They come down the aisle crying, and everybody looks at me, and I didn't do anything! I only ever wanted somebody to say sorry to.
juni.worry: What for?
merrow: For the town. I was very young. I tripped.
> wait 700
> see edge
: He sits down on the sand and puts his arms round his knees. Out past him, something the size of the world breathes in, and stops, and breathes out.
ami.look: You're doing that. Aren't you? In and out.
merrow: Twice a day. I go all the way out. Then I come back.
: Ami sits down across from him. She's got her counting face on.
ami.look: Doesn't anybody mind? When you go?
merrow: Why would they mind? They know when I'll be back. Corin has it written on a board.
> wait 900
> emote ami ...
ami.shock: Say that again.
merrow: I go away every single day. Nobody's ever called it *leaving*. I say when I'll be back, and then I am.
: Juni looks at Ami. She can feel something going on down there, slowly, like furniture being moved. She has the sense, for once in her life, to keep quiet.
ami.grave: Merrow. If it wasn't a wedding. If somebody made you a promise that they meant. Would it be enough?
merrow: It would be lovely. Would it be to me?
ami.soft: No. But you could listen.
merrow: I'm good at that.
> shake 1.2
: Behind them, a long way up, a bell begins to ring. It's not a cheerful bell.
merrow: That's early. It isn't supposed to be till tomorrow. It must have heard you reading.
ami.shock: The Vow. Maris!
> set d_deep
> xp 60
> goal chapel 13 20 Run! The Vow has come for Maris, in the chapel north of the square

# merrow
[d_deep !d_done] merrow: The chapel! I'd come, but I'd fill it. I'll be right outside. I'm always right outside.
[d_deep !d_done] > end
merrow: There's nobody here.

# merrow_after
[t_done] merrow: I gave the last chip to a crab. We're both rather shy. I think it's going well.
[t_done] > end
[t_mer] merrow: I've been thinking about supper. I've practised sitting still. There was hardly any wave.
[t_mer] > end
merrow: I'm not late, am I? I said ten past.
juni.warm: You're very exactly on time.
merrow: I've been told about chips. I'd like to know more about chips.

# d_chapel
> spawn maris 13 9 down
> move juni 11 17
> move ami 15 17
> look 13 13
: Every lamp is lit. There's nobody in the seats. Maris is standing at the altar with her hands in fists.
maris: I didn't walk here! My feet did!
> music off
> sound wail 0.4
> wait 700
: The doors open behind them.
> spawn vow 13 21 up
> see emptydress
: It comes up the aisle by itself. A white dress, a white veil, and nobody in it. It got tired, a long time ago, of waiting for somebody to put it on.
> move ami 15 18 and
> move juni 12 18
> move ami 13 18
> face juni down
> face ami down
vow: *Dearly beloved.*
juni.cross: She said no.
vow: *It is not a question. It has not been a question for three hundred years.*
ami.cross: That's what's wrong with it.
vow: *To have. To hold. To keep. To KEEP.*
> shake 1
> fight d_vow
> flash #eaf6ff
> unspawn vow
> see dressfloor
: It comes down slowly, all that white, with nothing in it. It settles on the floor. It's only a dress. Somebody sewed it once, and took trouble over the cuffs.
> wait 800
> shake 1.4
> see bluelamp
: Then the lamps go down to blue, all of them together. The water in the chapel turns cold, and heavy, and wet.
> emote maris !
maris: The low street. It's stopped. There's nothing holding it up!
juni.worry: It wants the promise. It isn't going to wait for tomorrow. It's got to be now, and it's got to be true!
maris: Then I'll do it. I'll say it. I'll try to...
ami.grave: No.
> look off
> wait 500
: Ami's standing in the aisle with her hands at her sides. She's as white as the dress. She's looking at the door. There's one door. She's counted it.
: Then she turns her back on it.
> face ami juni
> face juni ami
> music camp
ami.sad: I can't do for ever. I've tried to say it, in my head, all the way up from the deep. It doesn't come out true. I don't know anybody it's true for.
juni.soft: Ami, you don't have to...
ami.cross: Shut up a minute. I'm being brave.
> wait 500
ami.grave: Till the next longest night. That's what I've got. I'll go off up a hill, some days. I'll be a wolf about things. But I'll say when I'll be back, and then I'll be back. One year. I promise.
> burst ami moon
ami.soft: And then ask me again.
> wait 1200
: Nobody breathes. Juni has a good reason, and it isn't that.
juni.worry: What if I ask you, and you say no?
ami.grave: Then you'll have had a year where I never once lied to you.
> wait 700
juni.soft: I promise to ask. Next longest night. And the one after. And every one there is. I'll be a hundred and four. I'll bang on the wall with a stick.
> burst juni gold
ami.soft: Not yet, then. For the other thing.
juni.laugh: I heard the *yet*.
> wait 500
> card lanterns
: She still has the ribbon. She ties it round both their wrists. She's never been able to do a neat bow and it isn't one now.
: It isn't for air. There's plenty of air. They've quite forgotten about the air.
> see thread
: The thread between them goes gold, and then silver, and then a colour there isn't a word for. It goes out through the walls, and down the low street, under every door, and into the dark where somebody very large is standing on tiptoe to hear.
> sound holy 0.4
: And the sea breathes in. It takes the promise the way you'd take an egg, in two hands. It was only ever hungry for one that was fresh.
> card off
> flash #fff2cc
: Down in the low street, somebody stops in the middle of a cough. After a moment, they start to laugh.
> face maris down
maris: Is that... is that it? Do I have to do anything?
ami.soft: No. That's the idea.
maris: Nothing? For a hundred years?
> set d_done
juni.warm: You could go and look at a hill.
> heartseed
> heartseed
> xp 60
> fade out 1200
> unspawn maris
> party juni ami
> goto hilltop 12 27 up dark
> spawn maris 13 24 up
> then d_hill

# d_hill
> music road
> fade in 1200
> title Morning | The Pale Hills
> see sunrise
: They bring her up at sunrise. She stops every few steps to look at the ground, and check it's still going up.
> move juni 11 17 slow and
> move ami 12 17 slow and
> move maris 14 14 slow
> look 13 13
: Then it stops going up. And she's just standing there. With nothing on top of her.
> wait 1400
maris: ...Oh.
> wait 900
maris: Nobody *said*.
: The wind gets hold of her sleeves. She laughs out loud, and puts both arms out, and lets it.
juni.soft: Look at her.
: Ami isn't. Ami's looking at Juni, in the first light, with salt in her hair and her nose gone pink. Juni feels it, and doesn't turn round, and goes pinker.
ami.soft: Three hundred and sixty-five.
juni: What's that?
ami.shy: Just counting.
> then d_home

# d_home
> fade out 900
> unspawn maris
> goto farmhouse 7 8 up
: Home. The kettle's where they left it. So's the washing-up.
> see onemark
: Ami takes a bit of charcoal out of the hearth, and makes a mark on the wall by the door, quite low down, where you'd only see it if you were looking. One mark. There's a lot of wall.
juni.dry: You know that's my gran's good plaster.
ami.dry: Yes.
: Juni goes and gets a jug, and puts it on the shelf underneath, with pear twigs in it, so that nobody will move the shelf.
> spawn bram 7 10 up
bram: Only me! There's two for you. This one's wet.
> note
: *FORM 1. Registration of a True Promise. Renewable yearly. No fee. (signed) The Registrar.* Under *Relationship to one another*, somebody has crossed out *Luggage*, and left it blank for them to fill in.
juni.warm: What shall we put?
ami.warm: Put "See attached."
bram: And there's this. It wasn't in the post. It was in my boot.
> note
: A black card, with silver edges. *The Midnight Market is coming to Sill. All things bought, all things sold. Lot 19: two names, tied. Going cheap.*
> emote juni ?
> emote ami !
ami.shock: Those are our names.
juni.cross: Who's selling our names?
> unspawn bram
> set d_card
> goal none
> title The Drowned Wedding | The end of the second adventure
: *The Midnight Market is still to come. Until then the Vale is yours, and so is Lantry, and there are two new evenings by the hearth.*
> backup

# hill_after
[!d_hillsat] > set d_hillsat
[!d_hillsat] : They sit down where Maris stood. There's a flat place in the grass, already. She's been back.
[!d_hillsat] juni.soft: Nothing on top of us.
[!d_hillsat] ami.warm: I could fix that.
[!d_hillsat] juni.shock: *Ami!* There are sheep!
[!d_hillsat] : The sheep, on the whole, are very decent about it.
[!d_hillsat] > heal
[!d_hillsat] > end
: The wind goes by. It isn't for anything.
> heal

# d_altar
> note
: Somebody has folded the dress and put it on the altar. There's a ticket pinned to it. *To be made into curtains.*

# ev_salt
> set ev_salt tired
> place juni 6 8 right
> place ami 8 8 left
> card amicup
: There's still salt on them. It's in everything. Ami finds some behind Juni's ear, and there's only one polite way to deal with it.
juni.shy: You could use a cloth.
ami.dry: I could.
: She doesn't. She goes on along the jaw, taking her time, like somebody reading a long letter from the beginning.
ami.warm: There's some here, too.
juni.shy: Is there?
ami.warm: And here. You're covered.
juni.warm: It's been an hour. I should think I need some air.
: There's air all over the kitchen. There's any amount of it. Neither of them brings this up.
> fade out 900 candle
> hot
: Salt gets everywhere. It's in the bend of an elbow, and the dip of a throat, and Ami's got a very careful tongue and no plans for the evening.
juni.shy: You're not... you can't still be finding any.
ami.warm: I'm nearly sure there's some here.
: There isn't. She knows there isn't. She does the other elbow, to compare.
juni.shy: You've salt on you as well, you know.
ami.warm: Have I? Where?
: So then it's a race, for a bit, and nobody can agree on the rules. The wet things come off, and stay where they drop. Juni finds a line of it along Ami's collarbone, as fine as frost. She follows it all the way to the end.
> wait 500
ami.shy: ...That's not where it stops.
juni.warm: Isn't it?
ami.shy: I'd keep going, if I were you.
: Juni keeps going, until Ami's holding on to the shelf. Then the shelf turns out not to be much of a shelf. Juni's legs give out at about the same time. They go down on the kitchen floor together, on a heap of wet coats that smell of the sea.
: They stay there a moment, nose to nose, getting their breath. They'd had to be so careful with breath, all that way down. They'd shared it out in sips.
> wait 700
juni.soft: We don't have to save any of it now.
ami.soft: No.
: So they don't. They kiss like people who've got a whole sky of it. When Ami goes back to looking for salt, she's stopped pretending that it's salt.
> wait 500
: She isn't in a hurry. She goes the long way round, by the ribs, and the soft underneath of a breast, and the hip. Everywhere she goes she stops, and breathes out, warm, on the place she's just made wet.
juni.shy: That's cold. That's... oh. Do that again.
: Juni can feel how badly Ami wants this. She'd plenty of wanting of her own, and now there's all of Ami's poured in on top of it, right up to the brim. She's afraid to move, in case it spills.
> wait 600
ami.soft: One more?
juni.shy: One more *what*?
: Ami doesn't say. She only looks up, along the whole length of her, with her eyes gone black, and waits to be told.
> wait 800
juni.shy: ...*Please.*
: It comes in like the sea does. There's a long pull back, first. It goes out, and out, and it takes all the sound with it, and Juni's fingers wind tight in that dark hair.
> wait 1100
> flash #cfe8ff
: Then it breaks. It breaks again. The thread carries every wave of it over to Ami, who hasn't stopped.
> wait 1200
juni.shy: Come up. Come up here, it's your turn...
ami.warm: I had mine when you had yours.
juni.warm: Then have another one.
> cool
> wait 500
> fade in 900
> card off
> see sugarbowl
: In the morning there's one clean plate, two burned pears, and a pearl in the sugar bowl.

# ev_year
> set ev_year tired
> place juni 6 8 right
> place ami 8 8 left
: Ami's gone up the hills since breakfast. She said she'd be back by dark. It's nearly dark.
> hide ami
: Juni isn't watching the door. She's just sitting where the door is.
+ [c_hold] juni.look: I'm a tree person. I'm famous for it.
+ [c_boot] juni.look: I've only got my boots on because my feet are cold.
> wait 900
: The thread gives a small tug, like a hand on a sleeve. Then there are boots on the step.
> show ami
> place ami 7 10 up
> move ami 8 8
ami.dry: By dark. I said.
juni.dry: I wasn't worried.
: They both feel how untrue that was. They both feel it getting truer.
> card bread
ami.shy: I got you something. It's a stone.
juni.soft: It's a lovely stone.
ami.shy: It's not a lovely stone. I just picked it up at the top, and I thought, I'll be back by dark, and I can give her this.
> card off
: Juni puts it on the shelf under the mark on the wall. By the spring there'll be forty of them, and the shelf will come down, and neither of them will mind that at all.
`;
