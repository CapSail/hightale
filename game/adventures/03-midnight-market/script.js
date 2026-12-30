export default String.raw`
# m_gate
> set m_in
> see curtain
: There's a stall at the end of the lane that wasn't there yesterday. It has nothing on it. At the back there's a black curtain, and behind the curtain, music.
> move ami 46 26 and
> move juni 48 26
> spawn usher 47 25 down
> face juni usher
> face ami usher
usher: Good evening. No names. No faces. Those are the rules.
juni: What happens if you break them?
usher: Then we know what you've got to sell.
> see masks
: He has a tray of masks. Juni takes a fox. She does it without thinking, and then she sees what she's done, and goes red behind it.
ami.warm: That's my fox.
juni.shy: It's *a* fox. What did you get?
: Ami holds hers up. It's a hen.
juni.laugh: Oh, that's perfect. Put it on. Put it on!
usher: Inside, you have never met. Please remember that. It's surprising how many people enjoy it.
> unspawn usher
> goal market 25 26 Look round the market for whoever is selling Lot 19
> goto market 25 37 up
> title The Midnight Market | Everything for sale
juni: So we don't know each other.
ami.dry: Never seen you before in my life.
juni.dry: How dreadful for you.

# m_dance
> move juni 23 24
> move ami 27 24
> face juni ami
> face ami juni
> look 25 22
: There's a fiddle going, and people are dancing on the paving, all of them masked, none of them talking. Juni loses sight of Ami. The thread hasn't. It gives a small, polite tug, from about five steps away.
: A tall woman in a hen mask is standing there with her hand out.
ami.dry: Good evening. Do you come here often?
? Who's asking? => who
? I'm waiting for somebody. => wait
? Is that a hen? => hen
= who
+ > set c_who
juni: Who's asking?
ami.dry: Nobody. I'm not allowed to say. I'm thought to be very mysterious.
> go dance
= wait
+ > set c_wait
juni.warm: I'm waiting for somebody. She's about your height. Terrible manners. Lovely hands.
ami.dry: She sounds like trouble.
juni.dry: She is. She burns the pears.
> go dance
= hen
+ > set c_hen
juni: Is that a hen?
ami.dry: It's a hawk.
juni.dry: It's got a little red comb.
ami.dry: It's a festive hawk.
= dance
> move juni 24 24
> move ami 25 24
> face juni ami
: She dances the way she does everything, as if somebody might be following. But she's got one hand in the small of Juni's back, and it's very sure of itself.
ami.look: May I tell you something? Since we're strangers.
juni.soft: I wish you would.
ami.soft: There's a woman I live with. When she's thinking, she puts a pencil in her hair, and then she can't find the pencil. There are four in there now. I've never told her. I like watching her look.
> emote juni heart
> wait 500
juni.shock: ...Four?
ami.dry: I count things.
juni.soft: There's somebody I live with, too. She pretends she isn't cold. So I pretend I've made too much tea.
: The hand on her back stops moving.
ami.soft: She knows about the tea.
juni.shock: Does she?
ami.soft: She thinks about it when she's up a hill.
> wait 500
: They've stopped dancing. The music hasn't. The hen and the fox are very close together, and there's a good deal of painted wood in the way.
juni.shy: I ought to say, I'm spoken for.
ami.warm: So am I. She'd be furious.
juni.warm: Behind the stalls?
ami.warm: Quickly.
> fade out 800
: Behind the stalls it's dark, and there are a lot of blankets. The masks come off. Neither of them says a single name. That's the rule, after all. It turns out there's plenty you can say without one.
> wait 700
> place juni 24 25 down
> place ami 25 25 down
> fade in 800
: When they come back Juni's fox is on upside down.
> set m_dance
> look off
juni: Look! There's Pella. Pella will know who's selling what.
> goal market 36 32 Ask Pella about Lot 19

# m_pella
[m_night] pella: They say it's the last night, love. I've shut up the stall to come, and I couldn't tell you what for.
[m_night] juni.soft: Are you going in to the auction?
[m_night] pella: I think I must be. I keep thinking there's somebody I should be shouting to.
[m_night] > end
[m_pella] pella: Sorry, love, are you buying? Only I'm trying to see the fiddler.
[m_pella] > end
> set m_pella
juni: Pella! It's us. Look, I'll lift the mask, nobody's watching. Listen, have you heard about a Lot 19?
pella: Sorry?
juni: Lot 19.
pella: No, I mean... sorry. Do I know you?
> wait 400
juni.laugh: Ha! Very good. We're not meant to know each other. I forgot.
pella: No, love. I'm asking.
> wait 700
: She isn't playing. She has a nice, helpful, empty look, the one she keeps for people off the coach.
[lettersdone] ami.worry: You sell her pears. Every week. You found her post.
[!lettersdone] ami.worry: You sell her pears. Every week. She shouts your name across the green.
pella: I get my pears off a lady on Orchard Row. I'd know her anywhere. She's got...
: Pella stops. She holds up a hand, near her own hair, as if something used to go there.
pella: Isn't that funny? It's gone.
> emote juni ...
> fight m_crowd
: They come out of the crowd all at once, very polite, with their elbows out. *Lot 19? Is that Lot 19? Is it out on view?* When it's over the crowd closes up again as if nothing had been there.
ami.grave: They're buying already. That's what's happening. Somebody's selling us a piece at a time.
juni.sad: That was Pella. That was Pella, Ami.
ami.grave: I know. Come on. The lots will be stored at the back.
> goal backrows 23 14 Search the Back Rows, west of the dancing, for Lot 19

# m_nan
[m_night !m_nan2] nan: Did we leave the door on the latch, Dorrit? I've a feeling somebody was coming to supper.
[m_night !m_nan2] dorrit: Nobody's coming. I laid for four, mind. I don't know why I did that.
[m_night !m_nan2] : Juni opens her mouth, and shuts it again. Ami finds her hand.
[m_night !m_nan2] > set m_nan2
[m_night !m_nan2] > end
[m_night] dorrit: We've got seats at the back. She likes to see who's bidding.
[m_night] > end
[m_nan1] nan: Oh, hello, dears. What lovely masks.
[m_nan1] dorrit: You said that. You said it to the same two.
[m_nan1] nan: Did I? They don't stick, do they?
[m_nan1] > end
nan: Good evening, dears. What lovely masks. Do we know them, Dorrit?
dorrit: No.
nan: They've got a look of somebody.
dorrit: Everybody's got a look of somebody. You're seventy-nine.
> set m_nan1

# m_hesper
[m_night m_hes2] hesper: Still got it. It's very warm, for a key.
[m_night m_hes2] > end
[m_night] hesper: I found a key in my apron this morning. It's for the last room. I've been trying to think who I was keeping it for.
[m_night] ami.soft: Hang on to it.
[m_night] hesper: I was going to. Funny you should say so.
[m_night] > set m_hes2
[m_night] > end
[m_hes1] hesper: It's no good. It's gone. There was a sneeze in it somewhere.
[m_hes1] > end
hesper: I had a whole shelf of stories once about two women and one bed. I can't think who was in it.
juni.sad: It was a good story.
hesper: It was, wasn't it?
> set m_hes1

# m_wait1
: There's a rope across, and rows of dark shelves beyond it. Ami looks at the rope as though it were a suggestion.
juni.grave: Let's find out who we're robbing first.
# m_wait2
> note
: *AUCTION. The last night only.* The doors are locked, and warm.

# stall_laugh
[!m_s1] mask1: Laughs. All second hand, all in working order. Try one?
[!m_s1] > see laughjar
[!m_s1] : She opens a jar. Somebody's grandfather laughs until he has to hold on to a door.
[!m_s1] juni.sad: Who'd sell that?
[!m_s1] mask1: Somebody who needed coal.
[!m_s1] > set m_s1
[!m_s1] > end
[m_pella !m_night] mask1: Something to cheer you up? You've both gone very quiet since you came in.
[m_pella !m_night] > end
[m_night] mask1: Last night, everything must go. I've one left that's two people laughing at the same thing. Nobody will split it.
[m_night] > end
mask1: No refunds. You'd be amazed how many people want a different one.
# stall_sleep
[!m_s2] mask2: A good night's sleep. Eight hours, no dreams, one careful owner.
[!m_s2] ami.look: What does it cost?
[!m_s2] mask2: Eight hours.
[!m_s2] : Ami thinks about that for longer than she'd like to.
[!m_s2] > set m_s2
[!m_s2] > end
[m_pella !m_night] mask2: I couldn't sell you one tonight. You'd only lie there and worry in it.
[m_pella !m_night] > end
[m_night] mask2: You've slept! Where did you get it? That's not one of mine. That's home-made.
[m_night] > end
mask2: Sleep, love? You look as if you've been counting something.
# stall_word
[!m_s3] mask3: Last words. Unused. People always think of a better one on the way home.
[!m_s3] juni: What's the best one you've got?
[!m_s3] mask3: "Mind the step."
[!m_s3] > set m_s3
[!m_s3] > end
[m_pella !m_night] mask3: Somebody's just brought me in "Do I know you?" It's still warm.
[m_pella !m_night] > end
[m_night] mask3: They're all going in to the auction. I'm told there'll be some very good last words.
[m_night] > end
mask3: I've one here that's just the word "bother." It's very moving, in context.
# stall_sock
[!m_s4] mask1: Socks.
[!m_s4] ami.dry: Whose?
[!m_s4] mask1: All of them. The other one of all of them.
[!m_s4] > see sock
[!m_s4] : Juni finds one of hers. It's green, with a pear on it. She has been looking for it for six years. She isn't leaving without it.
[!m_s4] > coins -5
[!m_s4] > heartseed
[!m_s4] > set m_s4
[!m_s4] > end
[m_pella !m_night] mask1: Have you heard? There's a pair coming up. A real pair, still tied. You don't see that, in socks.
[m_pella !m_night] > end
[m_night] mask1: I'm shutting early. I want a good seat for Lot 19.
[m_night] > end
mask1: You'll be back. It's always the left.
# stall_shadow
[!m_s5] mask2: Shadows, madam, madam. Shorten them, lengthen them. This one belonged to a very tall man.
[!m_s5] juni.worry: Doesn't he want it back?
[!m_s5] mask2: He says it's a weight off.
[!m_s5] > set m_s5
[!m_s5] > end
[m_pella !m_night] mask2: That's odd, madam. Yours has gone a bit thin since you came in. I'd see somebody.
[m_pella !m_night] > end
[m_night] mask2: Hardly any shadow on either of you now. But look at that. What there is, is holding hands.
[m_night] > end
mask2: Stand in the light a moment. Lovely. You've a good long one.
# stall_apology
[!m_s6] mask1: Apologies. This one's sincere. That one's cheaper.
[!m_s6] ami.dry: I could've used one of those, the morning we got tied.
[!m_s6] juni.warm: You called me a gardener.
[!m_s6] ami.warm: You are a gardener. I just said it in the wrong voice.
[!m_s6] > set m_s6
[!m_s6] > end
[m_pella !m_night] mask1: Who's upset you? I've got one here that would fit. They won't know what it's for, but they'll mean it.
[m_pella !m_night] > end
[m_night] mask1: Half price, the last night. People do find they want one, about now.
[m_night] > end
mask1: "I'm sorry you feel that way." Two for a penny. Can't shift them.
# stall_monday
[!m_s7] mask3: Mondays. People can't get rid of them fast enough.
[!m_s7] juni: I like Mondays. The hens are always pleased to see me.
[!m_s7] : The rose mask looks at her with something like pity, and gives her one for nothing.
[!m_s7] > give pear 2
[!m_s7] > set m_s7
[!m_s7] > end
[m_pella !m_night] mask3: You could have a nice quiet Monday, love, with nobody in it who knows you. No? Suit yourself.
[m_pella !m_night] > end
[m_night] mask3: There won't be a tomorrow, not here. I'm letting the Mondays go for nothing, and still nobody will have them.
[m_night] > end
mask3: There's one here with a wedding in it. Somebody was in a hurry.
# stall_nerve
[!m_s8] mask2: Nerve. By the ounce. I don't suppose you need any, madam.
[!m_s8] : He's talking to Ami. Ami looks at Juni, who's humming, and trying to see round the back of the stall.
[!m_s8] ami.soft: She's the one with the nerve. I just run fast.
[!m_s8] > set m_s8
[!m_s8] > end
[m_pella !m_night] mask2: You're both using rather a lot of it, madam. I can hear it from here.
[m_pella !m_night] > end
[m_night] mask2: Going in, are you? Then I'll put the lid on. I couldn't sell you any better than that.
[m_night] > end
mask2: Most people lose theirs. That's how I get my stock.
# mask_crowd
[m_night] : Nobody's dancing much. They're all looking up at the doors of the Auction House, and whispering a number.
[m_night] > end
[m_shelf] : They stop talking when you come near. Then they look about, as if they can't think why they stopped.
[m_shelf] > end
? Listen in => a
? Leave them to it => b
= a
: Two voices, behind two masks. One of them is saying it would never have worked. The other one hasn't let go.
> end
= b
: Everybody here has come with somebody. Everybody's pretending they haven't.
# mask_talk
[m_night] : *It's the last lot I'm staying for,* says the rose mask. *Two of them, tied. Imagine being missed by that many people, and not one of them knowing it.*
[m_night] > end
[m_shelf] : They look straight through both of you, and go on talking.
[m_shelf] > end
: *I sold my temper,* says the gold mask, *and now I can't get the lids off jars.*

# m_chest1
> see tins
: A tin of buttons, a tin of teeth, and a tin of money. Juni closes the middle one quite fast.
> coins 80
> give honeycake 2
> set m_chest1
# m_chest2
> note
: *Unsold.* One brave face. One stiff upper lip. A bottle of something for the nerves.
> give tonic 2
> give cider 2
> coins 60
> set m_chest2

# m_rows0
> move juni 25 14
> move ami 25 15
> see jars
: The shelves go back a long way. Every jar has a label. *A first snow. The smell of his coat. What I should have said.*
mask1: Customers aren't allowed in the back.
ami.grave: We're not customers. We're stock.
> fight m_rows
> set m_rows
> goal backrows 5 14 Look for Lot 19, at the far end of the shelves

# m_shelf0
> set m_shelf
> place juni 6 15 up
> place ami 5 15 up
> see lot19
: *Lot 19. Two names, tied.* It's a small brown jar, the kind honey comes in. There's a slip of paper under it, folded very small.
juni.look: Here's the seller's name. It's a child's writing. It's all in capitals. It says...
> wait 700
: She doesn't read it out. She doesn't have to. Ami has seen the paper. The thread drops like a stone down a well.
ami.shock: That's my writing.
> wait 700
juni.sad: "I, AMI, SELL MY NAME. SO WHEN I GO NOBODY WILL MISS ME AND BE SAD. AGED ELEVEN."
> wait 1000
ami.sad: There was an old woman. Hanne. She mended nets. I was with her a whole winter, and I had a peg for my coat. I told her I'd be back by spring. And then the Pack moved, and I could hear them going, and I...
ami.sad: I thought about her standing at the door. I couldn't bear it. So I must have come here.
juni.sad: You never said.
ami.look: I didn't know. I thought she'd just forgotten about me. I went back when I was twelve. She was very kind. She asked me if I was lost.
> wait 900
: Juni puts the paper down. She puts it down carefully, because her hands want to do something else with it.
juni.sad: Everybody you ever left. You thought none of them minded.
ami.sad: They knew me well enough when I was standing there. They just never minded when I wasn't. The elders used to say I was always half gone.
juni.grave: You were. Half of you was in here.
juni.cross: They weren't allowed to mind, Ami! Somebody had it in a jar!
> emote ami ...
ami.sad: And now you're tied to me. So it's got you too. They're forgetting you because of me.
juni.grave: We'll take the jar.
: Ami tries. Her hand goes through it, like a hand through smoke.
ami.look: It's sold goods. I can't steal it. I sold it.
juni.look: Then who's known you longest? Who might still have a bit left?
> wait 500
ami.worry: Tam.
> goal hills 15 33 Find Tam in the Pale Hills. Does he still know her?

# m_tam
> move ami 14 33
> move juni 14 34
> face ami tam
> face tam ami
ami.worry: Tam.
tam: Evening! You've come a long way up. Are you after the Pack?
> wait 700
ami.sad: Tam, it's me.
tam: I'm sorry. I'm bad with faces. Have some fire. You're cold. You're both cold. Where's your coat?
: He holds one out to her. He does it without looking, the way you'd reach for a lamp in your own house. Then he sees himself doing it.
tam: That's odd. I always bring two. I couldn't tell you why.
juni.soft: Tam. The marks on the trees. The ones down the hill. Who are they for?
tam: The marks?
juni.look: There are hundreds of them. They're fresh.
> wait 500
tam: I do them every night. When we move on. So that... so that somebody can follow.
> wait 700
: He looks at his knife as though it might tell him.
tam: And there's the howl. We do the names, you know. Everybody's, one after another. And there's this one place, just after Grey, where nobody sings. We all stop. I always thought we were breathing.
> emote ami sweat
ami.sad: How long has it been there?
tam: Always. Sixteen years.
: Ami doesn't say anything. She's crying, and she's furious about it, and Juni gets it all, the whole sixteen years, straight in the chest.
> see coat
: Then Tam, who doesn't know her, puts the coat round her shoulders, and does up the top button.
tam: I don't know who you are. But I think I've been worried about you.
> wait 900
> give honey 1
juni.shock: They took the name. They didn't get the rest of it. Ami! It didn't work!
ami.grave: The auction's tomorrow. Whoever buys the jar gets all of it. The coat. The marks.
juni.grave: Then we'd better go home and sleep. And write things down.
> set m_tam
> goal farmhouse 4 5 Go home, and sit by the hearth before the last night

# m_nightfall
> set m_night
> place juni 6 8 right
> place ami 8 8 left
: Bram's on the bench outside. He gets up and gives them a very polite little bow. *Evening, ladies,* he says. *Are you the new people?*
> wait 800
: Neither of them eats much.
juni.worry: What if I forget you? What if I wake up, and there's a strange woman in my kitchen, burning something?
ami.dry: Then I'll introduce myself. I'll say I'm looking for work.
juni.sad: Don't joke.
ami.soft: I'm not. I'd do it all again. I'd be rude about your trees.
> wait 600
> see charcoal
: Juni gets up and takes a bit of charcoal out of the hearth.
juni.grave: Give me your arm.
> card junicup
: She writes it on the inside of Ami's wrist, in good plain letters. *AMI.* Then on her shoulder. Then she moves the collar out of the way, and writes it there.
ami.warm: I think I've got it, now.
juni.warm: I'm being thorough. Turn round.
: She writes *burns the pears.* She writes *cold feet.* She writes *mine till the longest night, then ask*, all the way down, one word to each bone, and stops to blow the dust off.
> emote ami heart
ami.soft: Now you.
juni.shy: I know my own name.
ami.warm: Hold still.
: Ami has terrible writing. It takes her a long time. She writes where it tickles, and she writes where it doesn't. When the charcoal runs out, she carries on without it.
> card off
> fade out 1400 candle
: Outside, the hill is dark, and there's a place in the howl where nobody sings. In here, somebody says a name. Then she says it again.
> wait 1200
> heal
> place juni 6 8 down
> place ami 8 8 down
> fade in 1400
: Morning. Ami's awake first. She looks at the woman asleep beside her, with the red hair all over the pillow and soot on her nose.
> wait 900
: And there's nothing there. There's no word. It's like reaching for the bannister in the dark.
> emote ami !
> wait 900
: Then the thread moves. Just a little. Whoever she is, she's having a nice dream. Whoever she is, she's reaching out, asleep, to see if Ami's still there.
: Ami takes the hand. She turns it over. It's written on the palm, in her own terrible writing.
ami.soft: Juni.
juni.soft: Mm? What time is it?
ami.grave: It's time to go and get us back.
> goal house 13 23 The last night. Go to the Auction House, north of the dancing

# m_auction
> move juni 12 17
> move ami 14 17
> look 13 11
> spawn auctioneer 13 8 down
> spawn mask1 9 15 up a1
> spawn mask3 17 15 up a2
> spawn mask2 9 19 up a3
> spawn pella 17 19 up
> spawn nan 9 21 up
> spawn dorrit 10 21 up
> spawn bram 17 21 up
: Every seat's taken. Half of them are masks. The other half are people from Sill, who don't seem to know why they came.
auctioneer: Lot 19! Two names, tied. One old, one nearly new. Some wear. What am I bid?
collector: Everything I have.
> spawn mask1 13 13 down
> see pins
: It gets up in the front row, and goes on getting up. It has pins all down its sleeves, and on every pin there's something small.
collector: I have one of everybody. I do not have *two that match.*
> fight m_collector
> unspawn mask1
: It comes apart into pins. All over the room, people put their hands to their pockets, and find something they'd thought was gone.
auctioneer: The bidder has withdrawn! Do I hear any other offers? Madam?
> face ami up
ami.sad: I'll buy it back. I'll give you what you like. I've got a shelf of stones. I've got a mark on a wall.
auctioneer: Ooh. Now we're talking. That's fresh. What else?
ami.sad: I've got a peg for my coat.
juni.grave: No.
> move juni 13 13
> face juni down
> wait 600
: Juni takes off the fox. There's a noise in the room like a hundred people breathing in. She turns her back on the hammer, and faces the seats.
juni.grave: This is Ami.
auctioneer: No names, madam!
juni.soft: This is Ami. She'll tell you she isn't cold. She's always cold. She counts the doors when she comes in, and she sits where she can see them. She'll be rude to you for a week, and then you'll find she's mended your gate.
> wait 500
[won_alpha] juni.soft: She sat all night on a hill with a wolf the size of a pony, and held its head.
[!won_alpha] juni.soft: She sat on a cold hill with an old wolf, and counted him breathing till she was sure of him.
juni.soft: She gave me the last of her air at the bottom of the sea, and told me it was my turn. I've got her best ribbon, and she's never once asked for it back. She can't cook. She came back. Every time she said she would, she came back.
> wait 600
> emote pella ?
pella: She... she tipped me. For a cake. She gave me a whole silver piece, and pretended it was a mistake.
[nandone] nan: That's the one who found my flower. The pink one.
[!nandone] nan: They sat down at our table. They'd Twined. I told them about Linnet.
dorrit: They're the two with the one room.
bram: That's Ami. That's Ami! She's up at Juni's! And that's Juni! Only me!
> burst pella gold
> burst nan gold
> burst bram gold
> shake 0.8
: It goes round the room like a lamp being carried from house to house. *Ami. That's Ami. And Juni, with the pears.* In the brown jar, something has started to rattle.
juni.warm: There. Everybody's got it now. What will you take for a thing that everybody's got?
> wait 700
auctioneer: ...Nothing. It's worth nothing! You've ruined it!
ami.warm: Going once.
> fight m_auction
> flash #ffe6a8
> unspawn auctioneer
> see redcoat
: The hammer hits the floor and rolls. Where he was standing there's a red coat, and a gold mask, and nobody's name.
> sound chest 0.5
> see brokenjar
: The jar breaks. It isn't loud.
> burst ami moon
> burst ami gold
> wait 800
: And sixteen years come in all at once. Every door she ever walked out of. Every one of them had somebody standing at it.
> emote ami heart
ami.sad: Oh. Oh, they *minded*.
juni.soft: Yes.
ami.sad: They all minded. It's awful. It's awful, Juni. There are so many of them.
: She's laughing. She's crying as well. Juni holds on to her, in front of everybody, with her mask off and soot all down her neck, and half of Sill reading it.
dorrit: "Cold feet." Well, that's true.
> set m_done
> heartseed
> heartseed
> xp 80
> fade out 1200
> unspawn a1 a2 a3 pella nan dorrit bram
> goto farmhouse 7 8 up dark
> then m_end

# m_end
> party juni ami
> music camp
> fade in 1200
> place juni 5 8 right
> place ami 9 8 left
> see socks
: By the morning the stall at the end of the lane has gone. There's a ring of flat grass, and a great many socks.
: From the hills, very early, comes the howl. All the names, one after another. There isn't a gap in it any more. In the place where the gap was, they've gone up a third, and they hold it for longer than is strictly musical.
ami.warm: That'll be Tam.
> spawn bram 7 10 up
bram: Only me! There's a lady. She's walked from the coast. She wouldn't wait.
> move bram 6 10
> spawn hanne 7 10 up
> face ami hanne
> wait 800
hanne: You're late.
> wait 900
: Ami can't speak.
hanne: You said by spring. It's been sixteen springs. I came over all cross, last night, in the middle of a net. I thought, where's that child got to?
ami.sad: I'm sorry. I'm so sorry. I thought it'd be easier for you.
hanne: Easier? What did I want with easier? I kept your peg.
> wait 600
> move hanne 8 10
> face hanne ami
> see peg
: She's brought it with her. It's only a peg. She puts it in Ami's hand, and folds her fingers over it.
> card bread
: Juni makes too much tea. Everybody pretends not to notice. Later there's a hammer, and some bad language, and then there's a peg by the door, just above the mark on the wall. Ami hangs up her coat on it. She stands and looks at that for some time.
> card off
juni.warm: What did you do with the rest of your money, when you were eleven? What did they pay you?
ami.dry: A bun.
juni.laugh: A *bun?*
ami.warm: It was a very good bun.
> unspawn hanne bram
> then m_hook

# m_hook
: That night Ami goes to shut the hens in, and doesn't come back. Juni finds her in the yard, looking up.
> wait 700
juni.worry: What is it?
ami.worry: It should be up by now. It's never late.
> note
: In the pocket of the red coat there was a page from the ledger. They'd thought it was only their own. There's one more line, underneath. *Lot 20. The moon. SOLD.*
> set m_moon
> goal none
> title The Midnight Market | The end of the third adventure
: *Who buys a moon? That's the next story. Until then, everybody in the Vale knows who you are, and there's a new evening by the hearth.*
> backup

# ev_mask
> set ev_mask tired
> place juni 6 8 right
> place ami 8 8 left
> card amicup
> see twomasks
: They kept the masks. Juni says it's for the scarecrow.
[!c_hen] ami.dry: Good evening. Do you come here often?
+ [c_hen] juni.warm: Good evening, hen.
+ [c_hen] ami.dry: *Hawk*. Do you come here often?
juni.dry: I live here.
ami.dry: What a coincidence. So does a woman I know.
+ [c_wait] ami.warm: Did she ever turn up? That one you were waiting for?
+ [c_wait] juni.warm: She did. She still burns the pears.
+ [c_who] juni.dry: Who's asking?
+ [c_who] ami.dry: Nobody. I'm still very mysterious.
juni.warm: What's she like?
ami.warm: She's got five pencils in her hair.
juni.shock: Five?
: Ami takes them out, one at a time, and lines them up on the table. She isn't in any hurry about it. The hair comes down a bit more with each one. By the fourth, Juni's forgotten what they were talking about.
ami.soft: There. Now I can see who it is.
juni.shy: You're not supposed to know my name.
: Ami leans over and says it anyway, very quietly, right against her ear.
+ [c_name] juni.shy: Don't say it like that.
+ [c_name] ami.warm: Like what?
+ [c_name] juni.shy: Like it's got *corners*.
> fade out 900 candle
> hot
juni.warm: I ought to warn you, stranger. I'm spoken for.
ami.warm: Is she the jealous kind?
juni.warm: Terribly. She's got teeth.
: The stranger seems to have teeth as well. She tips the fox's nose up out of the way, and sets them very lightly in the side of Juni's neck, and leaves them there while she thinks. Then down comes the fox again.
ami.warm: I don't know my way about, you see. I'm not from here. You'd have to tell me what you like.
juni.shy: You *know* what I...
ami.dry: Do I? We've only just met.
> wait 600
: And she takes both her hands away. She stands there in the candlelight with her fox's face on, a hand's breadth off, not touching her anywhere, being polite.
juni.shy: You could... kiss me. If you like.
ami.warm: Where?
juni.shy: Well, on the...
ami.warm: You've got a great deal of *where*, madam. I'd hate to get it wrong.
: So Juni has to tell her. She says it to the floor, and the stranger can't hear her. She has to say it again to the mask. She goes scarlet from the hair to the hips.
> wait 500
: Up goes the fox's nose. The stranger does exactly that, and not one bit more, and then she stops and waits, with her head on one side.
juni.shy: ...And then the other one.
ami.warm: Like this?
juni.shy: Slower than that. Oh. Yes. Like *that*.
: It's a funny thing, but it gets easier. She's known what she likes for years, and never once had it all out in order and looked at it. By the third button she's stopped looking at the floor. By the last one she's giving *directions*.
> wait 500
ami.shy: You're very... clear. For a farmer.
juni.warm: I haven't finished. Take the mask off. I want your mouth, and it's in the way.
: The stranger loses her place, just for a moment. The fox goes on the floor. The hen goes after it.
> wait 700
: Now there's no mask, and they both go on pretending. It's worse without it. Ami looks her straight in the eye, and asks what's next, in that same polite voice, and it's got a shake in it.
: Juni tells her, and gets it. She tells her again. She's hanging on to the edge of the table, and the words are getting shorter. She's down to *there*, and *yes*, and *more*. She's run out of anything with two parts to it.
> wait 700
ami.soft: You'll have to say when.
: She's got that one left. She holds on to it for as long as she can, because once she's said it this will be over. She can feel Ami waiting for it with her whole body, like somebody at a starting rope.
> wait 1000
juni.shy: *Now.*
> flash #ffd9b0
: And then there's a name, after all. She says it four times, each one higher than the last, and the end of it hasn't really got any letters in it.
> wait 1300
: They probably heard it in Sill. Ami stays just where she is, with her cheek on Juni's hip, until the table stops shaking.
ami.warm: Is that what she's called? This woman of yours?
juni.shy: ...Mm.
ami.warm: Pretty. I'll look out for her.
> cool
: The hen and the fox are on the floor in the morning, nose to beak.
> fade in 900
> card off
`;
