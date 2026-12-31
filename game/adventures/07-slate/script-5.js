// The next longest night, and what came of it. Found at the hearth after ev_date, one evening after another: wd_0, wd_1, then the day itself (wd_2, wd_3, wd_night).
export default String.raw`
# wd_0
> set wd_0
> fade out 900
> place juni 5 8 right
> place ami 7 10 left
> title Five Nights | Home, the week before the longest one
> fade in 900
: There are a great many marks on the wall by the door. Ami's doing tonight's. She doesn't count out loud. You can see her lips move.
ami.look: Five.
juni.grave: Is it really? Goodness me. Doesn't it go.
> wait 500
: It's the voice. They both hear it.
: A year ago, under the sea, two people made a promise. One of them said, *till the next longest night*. And the other one promised to ask.
> face ami down
ami.shy: I'm only going to do the hens.
juni.look: You did the hens.
ami.look: I'm going to do them again.
> move ami 7 11 and
> wait 500
> hide ami
> sound chest 0.3
> wait 600
: She's been doing them again every night since October. She takes a knife. The hens are fine.
> wait 700
: Juni waits until she can't hear the boots. Then she goes to her pouch for the list.
: It's a good list. It's taken her since the summer. There are nine things on it. They're in order.
> wait 500
> emote juni !
juni.shock: Where's it *gone?*
> move juni 9 9 run
> move juni 4 7 run
> move juni 7 8 run
: It isn't in her pouch. It isn't in her other pouch. It isn't in the bread. She takes up a floorboard.
> wait 600
> show ami
> place ami 7 10 up
> face juni down
ami.look: Have you lost something?
juni.grave: No, no. It's only a recipe.
ami.look: What for?
juni.grave: ...Soup.
> wait 900
ami.shy: I'll keep an eye out.
> wait 500
: There's something coming down the thread that's been shut up in a box, with somebody sitting on the lid. There's one going the other way as well. Neither of them mentions it.
> fade out 900
> hide ami
> place juni 4 8 left
> anim juni sit 6
> wait 500
> fade in 900
: Ami's gone up. Juni says that she'll just see to the fire. There's nobody down here but the fire and {kit}, who's meant to be asleep.
juni.soft: Can I try something on you?
: {kit} opens one eye.
? Do it properly, standing up => stand
? Just say it => say
= stand
> idle juni
> face juni down
juni.grave: Dear Ami. I should be ever so grateful if you'd do me the very great honour...
: {kit} shuts the eye.
juni.sad: No. I wouldn't, either.
> go on
= say
juni.shy: Ami, will you... would you ever... it's just that I've been thinking, and you can say no, and I've made a pie.
: {kit} shuts the eye.
juni.sad: I haven't even made a pie.
> go on
= on
> wait 800
juni.look: She only ever said a year. She's kept it, too. She said she'd be back by dark, and she was back by dark. Every time. She's never once told me a lie.
juni.sad: And in five nights it's run out. She can go wherever she likes. And I'm the one who's got to go up to her, and ask her for *more*.
> wait 900
juni.sad: If I ask her, and it's no, then I've spoiled it. And if I don't ask, I've broken mine.
> wait 1100
: {kit} gets down. It walks across the hearth, and up her arm, and it puts its whole small weight on her shoulder. It hasn't got any advice. It's just warm.
> wait 700
juni.grave: ...Well. I did promise.
: So she finds a pencil, and she gets her coat. She goes down the hill in the dark, to an old wall, with a tin in it.
: She's out there until two in the morning. She gets as far as one word.
> set tired
> idle juni
> show ami
> place juni 6 9 right
> place ami 7 9 left

# wd_1
> set wd_1
> goal none
> fade out 900
> place juni 5 8 right
> place ami 9 8 left
> title The Longest Night | About four in the afternoon
> fade in 900
: They've both got their coats on.
juni: I thought we might go for a walk.
ami: I thought we might go for a walk.
> wait 700
juni.shy: Oh.
ami.shy: Right.
> fade out 900
> set snowy snownight
> goto acre 14 19 up dark
> place juni 13 18.1 down
> place ami 14 18.1 down
> lift juni 20
> lift ami 20
> anim juni sit 6 chair
> anim ami sit 6 chair
> look 14 16
> music camp
> wait 400
> fade in 1200
: There are two smooth places on the top of this wall. You have to sweep the snow off them first.
: They sit and look at the hill. The sun's a red line, and then it's a pink one. Then it's gone.
> wait 1100
ami.look: That's it, then. That's the year.
> wait 900
: Nothing happens. A bit of snow comes down off a branch. The thread's still there, and it's still warm. But there isn't a promise in it any more. There's only the two of them, on a wall.
ami.soft: I was never late.
juni.soft: No. You never were.
ami.grave: I was once. It was four minutes. There was a cow.
juni.warm: I'll let you have the cow.
> wait 900
: Juni's knee has started going up and down. Ami's has as well. It's the same knee.
juni.grave: I've got something to ask you. I've put it in the tin. I thought that if I wrote it down, I couldn't do it wrong.
> sound chest 0.4
> see treatytin
: It's the third stone along. Ami holds the paper up to what's left of the light.
> note
: *THE TREATY. One. No biting. Two. The high end is Ami's on Tuesdays. Three. Cores at BRAM only. Four. NOBODY GOES HOME WITHOUT SAYING.*
> note
: *Five.*
> wait 900
ami.look: It just says *five*.
juni.shy: I know. I got stuck.
> wait 600
juni.sad: I did have a list. There were nine things on it, and they were all good. I had it for months. And then last week I went and lost it.
> emote ami sweat
> wait 1100
: Ami's gone as red as her dress. She undoes the top button of her coat. She gets hold of something, down inside, and pulls it out. It's a piece of paper. It's been folded up very small.
> emote juni !
juni.shock: That's my *LIST!*
ami.shy: It fell off the table.
juni.cross: I took up the *FLOOR!*
ami.shy: I know. I helped you put it back.
juni.cross: You've had it for *five days!* You asked me what *soup* it was!
ami.look: I wasn't going to do anything with it. I just liked having it.
> wait 900
juni.shy: ...Did you read it?
> wait 700
ami.shy: Number six is very good.
> wait 600
: Juni laughs. She can't help it. It comes out as a white cloud, and it hangs there in front of them.
? Read her the list => list
? Put the list away => away
= list
+ > set c_wlist
juni.warm: Give it here, then. I'll do it properly.
: She smooths it out on her knee. She clears her throat. And it all goes stiff, from the neck up.
> go on
= away
+ > set c_waway
juni.warm: You keep it. I know it off by heart.
: She does, too. She turns round to face her. She opens her mouth. And it all goes stiff, from the neck up.
> go on
= on
juni.grave: Dear Ami. I should be ever so grateful if you would consider doing me the very great...
ami.soft: Juni.
juni.sad: I know. I *know* it's the voice. I can't get it *off*.
> wait 1000
ami.grave: Then no.
> music off
> wait 1600
juni.sad: ...No?
ami.grave: Not to that. It's got lovely manners. It thanked me for all my help once, and I was halfway up a hill before I'd finished being angry. I'm not marrying *that*.
> wait 700
ami.soft: You ask me.
> wait 1200
: That's a different thing altogether. You don't get anything to hold in front of you.
juni.sad: I'm frightened.
ami.soft: I know you are. I've got it here. I've got mine as well. It's quite a squash.
> wait 900
juni.sad: I don't want you to say it to be kind. And I don't want you to say it because I'd fall to bits, because I wouldn't. I'd be sad, and I'd be all right. I've got hens.
> wait 900
juni.soft: I just don't want to be *all right*. I want you. I want your boots where I fall over them. I want you to come in and tell me it's snowing when I'm *looking* at it.
juni.soft: I like you, Ami. I don't mean the other thing. I mean that as well. But I *like* you. You're my favourite person to be in a room with.
> music camp
> wait 900
juni.sad: Will you marry me?
> wait 1200
: None of that was on the list.
> wait 1500
: Ami doesn't say anything. So Juni sits there, on a cold wall, and lets her not say it. She doesn't help. She's never done anything so hard in her life.
> wait 1300
ami.grave: I told you I couldn't do *for ever*. It wouldn't come out true.
juni.soft: I know. It's all right. You can have another year. You can have as many as...
ami.cross: Shut up a minute. I'm being brave.
> wait 900
ami.look: I've tried it every morning. When I'm putting my boots on. I say it in my head, to see. *For ever*. And it'd always stick. It was like that drawer. It'd go in so far, and then it'd stop.
> wait 700
ami.look: And one day you'd lost your pencil. You were going all round the kitchen, looking for it. You looked in the bread. And it was behind your *ear*.
ami.soft: I wasn't even thinking about it. I'd only got one boot on. And I said it, the same as usual. And it just went in.
> wait 1500
juni.soft: ...When was this?
ami.shy: It was only a Tuesday.
juni.soft: *Which* Tuesday?
ami.shy: In May.
> wait 900
> emote juni anger
juni.cross: In *MAY?*
> shake 0.4
juni.cross: I've been going out of my *mind!* I've been practising on *{kit}!* Why didn't you *SAY?*
ami.cross: You'd promised to *ask!* I was leaving you *ROOM!*
> wait 1500
: It's very quiet in the Low Acre.
: They've had this row before. They both see it at the same moment.
juni.laugh: Oh, *no*.
ami.laugh: We're no *better!*
juni.laugh: We're exactly as bad as we *were!*
: Ami's laughing so much that she's got to hold on to the wall. Juni's got to hold on to Ami. There's snow going down everybody's neck.
> wait 1100
ami.soft: Yes.
juni.warm: Yes, what?
ami.soft: Yes. To the other thing.
> wait 1000
> emote juni heart
> emote ami heart
> burst juni gold
> burst ami moon
> flash #fff2cc
> sound holy 0.4
> wait 900
: It isn't much of a kiss. They're both crying, and both their noses are cold. They have to have another go at it. They have several.
> wait 800
ami.shy: I've got something, too. I was going to give it to you if you forgot.
juni.shock: If I *FORGOT?*
> wait 500
: She holds out her hand. There are two rings in it. They're made of wood. They aren't very round.
ami.shy: It's pear. It's from the little one, up by Button's stone. Number twenty. It wanted pruning.
juni.soft: That's what you've been doing. When you were doing the hens.
ami.shy: These are the good ones. There were eleven others. Grey ate two.
> wait 900
ami.grave: I burned nineteen. I thought I'd better make something out of the other one.
> wait 1500
: Juni can't say anything. She holds out her hand instead. It's shaking so much that it takes them three tries.
> wait 900
: Then she gets the pencil out from behind her ear.
> note
: *Five. FOR EVER. And she's to be asked again every longest night ALL THE SAME, because she likes it. Signed, J. Fairweather. Signed,* and then there's a drawing of an owl.
> wait 700
juni.warm: That's a much better owl.
ami.dry: I've been practising.
> wait 700
juni.soft: Can it be when the pears are out? In the spring? Then everybody could come.
ami.worry: *Everybody?*
> wait 700
> sound wolf 0.35
> emote juni ?
: A long way off, at the top of the hill, somebody's started to howl. Somebody else picks it up. Then it's all of them.
juni.shock: You *TOLD* them?
ami.shy: I only told Grey.
> wait 900
> heartseed
> heartseed
> fade out 1300
> idle juni ami
> lift juni 0
> lift ami 0
> look off
> unset snowy snownight
> set tired
> heal
> goto farmhouse 7 8 up dark
> fade in 900

# wd_2
> set wd_2
> goal none
> fade out 900
> hide ami
> place juni 7 7 down
> title The Day | Home, in the spring, twenty to ten
> wait 500
> fade in 1000
: Every tree on the Row's in flower. There are chairs all the way down the lane. Juni's been dressed since five.
> spawn bram 7 10 up
> sound chest 0.3
bram: Only me! Now, I don't want to worry anybody.
juni.look: What is it?
bram: Her boots have gone.
> wait 700
bram: She's not in the barn. She's not up with the wolf people, I've asked them twice. Nobody's seen her since it got light. It's twenty to *ten*, love.
> wait 900
juni.soft: What did she say?
bram: She said that she'd be back by ten.
> wait 500
juni.warm: Then she's got twenty minutes.
> wait 900
: Bram opens his mouth. He looks at her for a bit. He shuts it again. Then he goes out, without a word, and does the hens.
> move bram 7 11
> unspawn bram
> wait 700
: The thread's as thin as a hair. It goes out under the door, and right up over the tops. There's somebody on the other end of it. She isn't running. She's sitting very still.
juni.soft: You take your time.
> wait 1000
> music off
: So that's the hens done, and the chairs done, and there's nobody in the kitchen. It creaks a bit, like somebody turning over.
: Juni looks down at her boots. They're new. She went all the way to Sill for the laces. They're yellow.
> wait 1100
> see secondchair
: It's the same table. She's had her breakfast at it every day for twenty-two years. She's never looked under it since.
> wait 900
> move juni 10 8
> place juni 10 7.4 down
> look 9 7
> anim juni sit 6
: She gets down on the floor, and has a look.
> wait 700
: There's nothing there. There's a peg, and some crumbs. It's a lot smaller than she remembers.
> wait 1300
juni.soft: I'm off, then, Mum.
> wait 1800
juni.sad: I'm only going across the yard. I just thought I'd say.
> wait 1100
juni.sad: I wasn't cross for very long. I was going to come out. I'd counted to a hundred, and I was just going to come out and wave.
> wait 1800
: It's only a table. It doesn't say anything. But she's said it now. She'd carried it about for so long that she'd thought it was part of her.
> wait 1300
> music camp
> look off
> sound chest 0.4
> show ami
> place ami 7 11 up
> move ami 9 10
> face ami up
ami.soft: What are you doing under there?
juni.shy: I was saying goodbye to somebody.
> wait 700
ami.soft: Did they hear?
juni.soft: I think so.
> wait 700
juni.shy: You're *early*.
ami.dry: Six minutes. I ran the last bit.
: She's mud to the knees. She's got moss all down the back of the red dress, and half a hill in her hair.
juni.soft: Where did you go?
> wait 700
ami.look: There's a wall.
> wait 1100
juni.sad: Oh, *Ami*.
ami.look: I thought that somebody ought to say. In case they ever do come back to look. I've cut a mark in the gatepost. It's an arrow. It says which way I went.
> wait 900
ami.look: I sat up there for a bit. I did my coat up. And then I got down.
juni.sad: All by yourself?
ami.shy: It was only a wall.
> wait 1300
> move ami 10 9
> face ami up
: She holds out her hand, under the table.
ami.soft: Come on, Junebug. Your turn.
> wait 1700
: And Juni comes out.
> idle juni
> place juni 10 8 down
> emote juni heart
> wait 900
> fade out 1200
> then wd_3

# wd_3
> set wd_3 wd_day
> goto supper 17 14 up dark
> party juni ami
> place juni 16 15 up
> place ami 18 15 up
> spawn wick 17 13 down
> spawn nan 12 14 right
> spawn dorrit 13 14 right
> spawn bram 14 16 up
> spawn pella 12 16 up
> spawn hesper 20 16 up
> spawn hanne 22 14 left
> spawn sorrel 21 13 left
> spawn tam 22 16 up
> spawn ottoline 11 13 right
> spawn maris 10 15 right
> spawn corin 9 14 right
> spawn registrar 24 14 left
> spawn pack1 24 16 up
> spawn pack2 25 15 left
> spawn pack3 25 13 left
> spawn wolf 23 12 left w1
> look 17 15
> title Row and Pack | Ten o'clock
> music camp
> wait 500
> fade in 1300
> burst 10 10 petal
> burst 23 10 petal
: Somebody had put out two lots of chairs. One lot was for the Row, and one was for the Pack. Nobody took a bit of notice. They've all sat wherever they could see the cake.
+ : Hesper's sat in the front. She's poured at forty weddings, and she's never once sat down at one. She keeps getting up to see to people. Tam's got hold of her apron.
: Nobody gives anybody away, either. They walk up together, holding on.
> wait 700
: Wick's got her good shawl on. She looks at the two of them. She takes her time.
wick: The last Row and Pack to stand up like this were me and her.
> wait 900
wick: First time I set eyes on these two, I told them that it ends. I said it always ends. I was quite rude about it.
> wait 700
: You could hear a petal drop. Several do.
wick: Well, it does. I've not changed my mind. Only I never finished what I was saying.
ami.soft: What's the rest of it?
> wait 1100
wick: It ends, so put your cold feet on her *tonight*.
> wait 900
: Somebody at the back shrieks. It's Dorrit.
> wait 700
wick: Who's got these rings?
> spawn kit 20 11.1 down
> lift kit 88
> look 18 12
: {kit} has. It's had them since breakfast, and it's been very proud. It's sitting up on the lamp post with one on each ear, and it isn't coming down.
juni.worry: It's got stage fright.
ami.look: Nobody look at it.
> wait 500
ami.look: Look at something *next* to it.
> face wick left
> face hanne down
> face tam left
> face sorrel down
> face nan down
> face dorrit up
> wait 1100
: So sixty-one people, and eleven wolves, and a bear, all get very interested in a tablecloth.
> wait 1300
> lift kit 0
> look 17 15
> move kit 19 14
> wait 400
: There's a small thump. It gives Ami hers. It gives Juni hers. It looks round to see if anybody saw, and nobody did.
> face wick down
> face nan right
> face dorrit right
> face hanne left
> face sorrel left
> face tam up
> face juni ami
> face ami juni
wick: Go on, then, loves. You'll have to say it out loud. Like everybody else does.
> wait 900
: There's a lane behind Ami. It goes up to the road. She doesn't look round at it.
ami.shy: I'm no good at this. I've only ever made one of them.
> wait 700
ami.grave: I said, I'll go off up a hill, some days. I'll be a wolf about things. But I'll say when I'll be back, and then I'll be back. I said, one year.
> wait 1000
ami.soft: It's the same one. I've only taken the end off.
> burst ami moon
> wait 1500
: Hanne's lost her handkerchief. She uses Tam's sleeve.
juni.soft: I promised I'd ask you. Every longest night that there is. I'm still going to.
ami.warm: I'll only say yes.
juni.warm: You're to think about it first. I like it when you think about it.
> wait 900
juni.soft: And I'll sit down. I'll let you do the wood. I'll tell you when I'm not all right, and I'll use my own voice. I won't thank you for all your help ever again, not as long as I live.
> burst juni gold
> wait 1200
wick: Hands.
: She's got the ribbon. She winds it round the pair of them. Her fingers aren't what they were, and it's a dreadful bow. One end's a foot longer than the other.
ami.worry: That'll come undone.
wick: It will. Ours did. It came undone every day of the week.
> wait 900
wick: And then you do it up again. *That's* the wedding, love. This is only the cake.
> wait 1500
> twine
> flash #fff2cc
> sound holy 0.5
> see thread
: It comes down the thread, from both ends at once, and it meets in the middle. There's no telling whose it is.
> wait 900
> emote juni heart
> emote ami heart
> burst 17 14 petal
> burst 17 14 gold
> shake 0.5
> sound wolf 0.5
: And up it goes. It's the Pack, and it's the Row, and it's sixty-one hats. Osk's crying on a wolf. The bear's got to go and stand behind a tree.
> wait 700
> move registrar 23 14
registrar: There is a small matter of a form.
> note
: *FORM 1. Relationship to one another.* Somebody's crossed out *Luggage*. Somebody's crossed out *See attached*. The box has been ruled again, by hand, with a very sharp pencil. It's three times the size.
registrar: I thought that you might need the room.
> wait 900
> music tavern
> fade out 1100
> unspawn kit
> see lanterndance
: They dance until the moon's halfway down. Juni dances with Bram, and with Bram's hip, and with both of Hollister's twins. And every time she turns round, there's Ami.
> unspawn wick
> unset wd_day
> place juni 27 17 right
> place ami 29 17 left
> place sorrel 26 15 right
> look 27 17
> wait 700
> fade in 1000
: Later on there's a quiet bit. Ami's at the edge of the trees. It's just to get her breath.
> face juni ami
> face ami juni
> wait 700
ami.dry: Full moon.
> wait 700
juni.grave: So it is.
ami.dry: I can go back to not being able to stand you.
juni.dry: So can I. I've been looking forward to it.
> wait 1500
: One of them says the thing, and the other one laughs. That's how it goes.
> wait 700
ami.laugh: *Mind how you go!*
juni.laugh: *It's WET!*
> wait 1100
> move sorrel 26 18
> face juni left
sorrel: We thought that we'd stop on for a bit. If nobody wants the barn.
juni.warm: You stop as long as you like! How long were you thinking?
> wait 900
sorrel: Three nights.
> emote ami !
> wait 1500
: Ami doesn't say anything.
sorrel: Well, we've done it before.
> wait 1300
> move ami 27 18
: Ami walks straight into her, and holds on. It's a good while before she lets go.
> heartseed
> heartseed
> xp 100
> set wed
> title The Cake | It was a very good cake
> fade out 1200
> music camp
> goto farmhouse 7 8 up dark
> then wd_night

# wd_night
> set wd_night tired
> place juni 9 7 down
> place ami 10 7 down
> fade out 600 candle
: It's gone two. They've left their boots at the bottom of the stairs, all four in a heap. The bow's still on. Nobody's wanted to be the one to undo it.
ami.look: I've been trying something out. In my head.
juni.warm: What?
> wait 700
ami.shy: *Wife*.
> wait 1000
: It goes through Juni from top to bottom, like a bell. It gets to the end of the thread, and rings there as well, and comes back.
juni.shy: ...Say that again.
> hot
ami.warm: Which bit?
juni.shy: You *know* which bit.
: Ami's never been one for saying things. But she's found a word that does *that*, and she's got all night. She tries it in different places. She says it into the side of a neck. She says it to the inside of a wrist, just under the ribbon.
ami.soft: Wife.
juni.shy: Oh, that's not *fair*.
: They've only got one hand each. The other two are tied together, and they've both gone stubborn about it. So it takes both of them to do a button. It takes a good deal of talking over. A bodice ends up hanging off the bow, inside out, and has to stay there.
juni.laugh: We could just undo it.
ami.warm: We could.
> wait 600
: They don't. Juni gets the red dress down as far as it'll go, and kisses everything that she finds there. She's known all of it for a long time. She goes over it slowly, like somebody walking round their own garden in the evening, to see what's come out.
juni.soft: Wife.
> wait 700
: And that's Ami done for. Nobody had ever told her that it worked in both directions. She makes a sound that she'd deny, and she gets a leg round Juni, and pulls.
ami.shy: Come here. Come *here*. You're miles away.
juni.warm: I'm on top of you.
ami.shy: It's still miles.
> wait 700
: So Juni comes nearer. There turns out to be a nearer. They find it with their mouths, and their knees, and that one free hand each. They're slow about it, and then they aren't. The bed's saying something rude, over and over, in time.
: It's coming down the thread so thick that there's no use trying to sort it out. That might be her own hip. That might be her own hand, or Ami's, or what Ami thinks of it. Somebody says *please*. Somebody says *yes, there, love, I've got you*.
> wait 700
ami.shy: Don't let go.
juni.soft: I *can't*. We're tied on.
> wait 500
: That sets them off. They're laughing when it comes. It catches them both in the middle of it, with their mouths open, and their hands gripped together so tight inside that ribbon that it'll leave a mark, and it goes on, and on, and the laughing turns into something with no breath in it at all.
> wait 1300
> flash #ffe0b0
> wait 900
: The bow's held. It's the only thing in the room that has.
> cool
> wait 700
: Afterwards it's so quiet that you can hear forty people not listening, in the barn.
juni.soft: Are you asleep?
ami.dry: You know I'm not.
> wait 900
> emote juni !
juni.shock: *AH!* Your *FEET!*
ami.warm: There. Now you've got them.
> wait 1500
> fade out 900
> place juni 7 8 left
> place ami 6 9 left
> wait 700
> fade in 1000
: In the morning Ami gets the charcoal out of the hearth, to do her mark.
: She stands in front of the wall for some time. Then she puts the charcoal back.
juni.soft: Aren't you counting?
> wait 900
ami.warm: No. I'd only lose my place.

# wd_ask
> set wd_ask tired
> fade out 900
> set snowy snownight
> place juni 7 9 up
> place ami 9 9 left
> title The Next One | The longest night, a year on
> wait 400
> fade in 900
: There's snow up to the sill. The dough's rising. Ami's got flour to the elbows. Juni wipes her hands. She gets down on one knee, on the kitchen floor, next to the coal.
ami.look: What have you dropped?
juni.warm: Nothing. It's the longest night. I promised to ask.
> wait 700
juni.soft: Will you marry me, Ami?
> wait 900
ami.look: I'll have to think about it.
> wait 700
juni.warm: That's right. You do that.
: So Juni gets up again, and puts the bread in.
> fade out 900
> place juni 7 8 right
> place ami 11 8 left
> wait 400
> fade in 900
> see soup
: They have the soup.
> wait 900
juni.look: ...Are you *still* thinking about it?
ami.look: You said I'd got to.
> wait 700
: They do the washing-up. They bank the fire. Something's going round and round at the other end of the thread. It isn't cross, and it isn't sad. It's just *busy*.
juni.worry: Only it was meant to be a bit of fun.
ami.look: I know.
> wait 700
ami.look: I'm going out. I'll be back in a bit.
: And she puts her boots on, and goes.
> move ami 7 10
> sound chest 0.3
> hide ami
> wait 1300
? Go after her => after
? Put the kettle on => kettle
= after
> set c_askafter
: Juni gets as far as the door. She gets one arm in her coat.
> wait 700
: Then she takes it out again, and hangs it up. She said that she'd be back. *In a bit*, she said. So she will be.
> go on
= kettle
> set c_askkettle
: Juni puts the kettle on. It's what it's for.
: It boils. She lets it go off the boil. She puts it on again.
> go on
= on
> wait 1100
> sound chest 0.3
> show ami
> place ami 7 11 up
> move ami 7 10
> face juni down
: There's snow all over her. She's been up as far as the wall. You can tell by her skirt.
ami.grave: I had to go and see.
juni.worry: See what?
> wait 700
ami.look: Last year I'd tried it that same morning. *For ever*. So I knew that it went in. And I thought that you can't just say yes because you said it last time. That's only a habit. So I went and sat on the wall, and I tried it again.
> wait 1100
juni.shy: And... does it still go in?
> wait 1300
ami.look: No.
> wait 1700
> emote juni !
ami.shy: It's already in. I couldn't get it *out*. I had a really good pull.
> wait 1300
juni.cross: You had me stood here with a *KETTLE!*
ami.laugh: You said that you liked it when I think about it!
juni.cross: I like it for about a *MINUTE!*
> wait 900
> move ami 7 9
> face ami juni
: She's freezing. She's got snow in her eyelashes. She puts both cold hands down the back of Juni's neck, and Juni shrieks loud enough for Bram.
ami.soft: Yes. Ask me again next year.
> emote juni heart
> emote ami heart
> wait 700
juni.warm: I'll wear a coat.
> fade out 900
> unset snowy snownight
> heal
> place juni 6 9 right
> place ami 7 9 left
> fade in 900

# wd_end
> set wd_end tired
> fade out 1200
> music off
> set snowy snownight
> goto orchard 16 21 up dark
> hide juni ami
> look 15 15
> set wd_lamp
> title The Longest Night | A good many years after that
> music camp
> wait 900
> fade in 1800
: It's the middle of the night, and it's snowing on the orchard. There's one lamp lit.
> wait 1300
oldjuni: Are you asleep?
oldami: You know I'm not.
> wait 1500
> sound blunt 0.4
> wait 500
> sound blunt 0.4
> wait 500
> sound blunt 0.4
> wait 900
oldami: What on earth are you doing?
oldjuni: I'm banging on the wall with a stick.
> wait 700
oldami: I'm in the *bed*, Juni. I'm right here.
oldjuni: I said I would. I said, I'll be a hundred and four, and I'll bang on the wall with a stick.
oldami: You're a hundred and three.
> wait 900
oldjuni: I didn't like to leave it.
> wait 1700
: The snow comes down on the wall, and on the long table, and on twenty pear trees in the Low Acre that aren't stumps any more.
> wait 700
oldjuni: Will you marry me, Ami?
> wait 1300
oldami: I'll have to think about it.
> wait 900
oldjuni: You take your time.
> wait 1900
> sound wolf 0.3
: Up at the top of the hill they've started on the names. They aren't the same wolves. It's the same names, though. They get to the end, and they go up a third for the last two, and they hold it.
> wait 1500
oldjuni: ...That's a very long *minute*.
> wait 900
> shake 0.3
oldjuni: *AH!*
> wait 700
oldami: There. Now you've got them.
> wait 1500
oldami: Yes.
> wait 1300
oldjuni: Yes, what?
> wait 900
oldami: Yes, *love*. Go to sleep.
> wait 1500
: The lamp goes out.
> unset wd_lamp
> wait 1800
> fade out 2600
> title Hightale | Nobody goes home without saying
> wait 1500
> unset snowy snownight
> look off
> goto farmhouse 7 8 up dark
> show juni ami
> party juni ami
> fade in 1200
: *But that's a long way off. Here it's only a Tuesday, and the hens want letting out. Thank you for coming.*
`;
