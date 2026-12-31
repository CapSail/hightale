export default String.raw`
# q_dog0
> set q_dog0
> see dog
: There's a dog at the gate. He's yellow, and rather thin, and he's sitting bolt upright with his back to them. He's looking down the lane.
juni.warm: Hello, you! Whose are you?
: He looks round. He's very polite about it. Then he goes back to looking at the lane.
bram: He's been about since the harvest. He belonged to a carter. An old boy, did the Mill Road twice a week. He died in the August, in his bed, down in Sill.
> wait 500
bram: Nobody's managed to tell the dog.
: The dog stands up. It's four o'clock. He shakes himself, and sets off down the lane, not fast and not slow, like somebody with an appointment.
ami.look: Where's he going?

# q_dog1
> set q_dog1
> see dogroad
: He's sitting at the bend in the Mill Road, where you can see furthest. He's sitting in exactly the same way.
: There's a worn place in the grass just there. It's the size of one dog.
juni.sad: He's waiting for the cart.
> wait 600
: Ami doesn't say anything. She goes and sits down next to him, in the road, and looks where he's looking.
> wait 700
ami.sad: It's not coming.
: The dog's ear turns. That's all.
ami.sad: I know. You think, if I just stop here a bit longer. You think that you must have got the day wrong. And you can't go, because what if you went, and then he came.
> wait 700
: Juni finds that she needs to look at a tree.
juni.worry: He's hungry, Ami. He'll not leave to go and eat. We could bring him something. A couple of eggs.
: *Bring the dog two eggs.*

# q_dog2
[!item:egg:2] : He's still there. He's still looking down the road. He'd like *two eggs*, if anybody asked him, but he won't get up for them.
[!item:egg:2] > end
> take egg 2
: He eats both of them, very neatly, without taking his eyes off the road.
> wait 500
: The sun gets down behind the mill. It gets cold. Nobody comes round the bend.
ami.sad: I can't make him come.
juni.soft: No. You can only ask.
> wait 500
: Ami crouches down. She talks to him the way she'd talk to a person who's had bad news.
ami.soft: There's a gate at our house. You can see the road from it. You could wait there. It'd be the same waiting. It'd just have a roof on.
> wait 900
: The dog looks at the road for a long time. And then he gets up, and shakes himself, and leans his whole weight on her leg.
> burst ami gold
juni.warm: What's he called? Does anybody know?
ami.soft: He'd have had a name. We can't ask for it. We'd better give him another, to be going on with.
? Biscuit => bis
? Mister => mis
? Pudding => pud
= bis
> set dog_biscuit
juni.warm: Biscuit! He's the right colour.
> go on
= mis
> set dog_mister
ami.dry: Mister. He's got the manners for it.
> go on
= pud
> set dog_pudding
juni.warm: Pudding. He will be, when I've finished feeding him.
> go on
= on
> set q_dog
> heartseed
> coins 40
: He walks home between them. Every so often he looks back. Every so often, so does Ami. She puts her hand down each time, and each time there's a head there.

# q_holl0
[!q_holl0] fen: Don't step on the wardrobe!
[!q_holl0] > see cart
[!q_holl0] : There's a cart in the ditch. It's got a wardrobe on it, and four chairs, and what looks like every seed packet in the world. It's only got three wheels.
[!q_holl0 !home] juni.shock: Hollister! What are you doing out here? Everybody's meant to be indoors!
[!q_holl0 !home] fen: So was the wheel.
[!q_holl0 home] juni.worry: Hollister! Are you all right?
[!q_holl0 home] fen: I'm all right. It's the wheel.
[!q_holl0] fen: It came off at the top of the hill, and it didn't stop to talk about it. It went right down the Mill Road. I heard it hit something wet.
[!q_holl0] ami.look: You're from the Row.
[!q_holl0 !home] fen: Far end. I do second-hand furniture. I did. Nobody's buying a sideboard with the world ending. So I thought, seeds. Folk'll want seeds. After.
[!q_holl0 home] fen: Far end. I do second-hand furniture. I did. Then the world nearly ended, and nobody's wanted a sideboard since. They want something to put in the ground. So I thought, seeds.
[!q_holl0] > wait 400
[!q_holl0] : The wardrobe says *why?* in a small voice. Then it says it again, in another one.
[!q_holl0] fen: Those are the twins. I can't leave them, and I can't roll the cart. If you're going down that way, and you see a wheel...
[!q_holl0] > set q_holl0
[!q_holl0] > end
[!q_wheel] fen: It went down the Mill Road, past the pond. I heard it hit something wet.
[!q_wheel] : *Why?* says the wardrobe.
[!q_wheel] > end
juni.worry: One wheel. It's a bit slimy.
fen: You little beauties! Hold that end. No, the other end. Ami, is it? Can you lift a cart?
: Ami puts two fingers in her mouth, and whistles. There's a noise in the trees like a rug being shaken, and then a bear lifts the cart. The twins stop saying *why*. They say *again*.
fen: That's the quietest they've been since Easter. Right. I'm going to set up by your orchard gate, if that's all right by you. It's the first place anybody's been nice to me.
> set q_holl
> give s_melon 2
> give s_blackberry 3
> coins 25
: *Hollister sells seeds by the orchard gate now. Some of them come from a long way off.*

# q_wheel
> see wheelslime
: There's a cartwheel by the pond. Something large and green has got it, and is wearing it like a hat.
juni.grave: Excuse me. That's somebody's wheel.
: It wobbles at them. Two bees come out of the spokes.
ami.dry: I don't think it's a sharer.
> fight h_wheel
> set q_wheel
: It leaves the hat behind. The wheel's sticky, and it smells of ponds, but it's round.
juni.grave: You take that side. If we roll it, it'll only get ideas again.

# fen1
[!fen_met] > set fen_met
[!fen_met] fen: All packed, all planted, all paid for. Well. All packed. Have a look. If it's got a funny name, it wants sun.
[q_gard !fen_slate] fen: Your Ezra Marl grew melons? In *Old Row?* He must have sat up with them all night.
[q_gard !fen_slate] > set fen_slate
: The twins are in the top drawer. They're being a boat.
> shop holl

# q_gard0
> set q_gard0
> see seedbox
: It's a tin box. It was under the last spadeful the old man ever dug. You'd never have found it if he hadn't stopped.
: It's full of paper packets, folded by hand, with the names in pencil. *TURNIP, LATE. BEET, GOOD. MELON. Never got it to take. Try again.*
juni.soft: He's saved his seed. All of it. Every year. Look, there's a date on each one.
> wait 500
ami.look: There's a letter.
> note
: It's never been posted. *To my boy, in Slate. You say nothing grows there, and you're too busy to come. I expect that's right. I've put you by some seed, all the same. You only want a crack to start in. Your father, E. Marl.*
> wait 800
juni.sad: He never sent it.
ami.look: He'd have wanted to put the melon in. He'd have been waiting till it worked.
> wait 500
juni.grave: Then we'll make it work. One of each. We'll grow them, and bring them back, and show him.
> give s_turnip 2
> give s_beet 2
> give s_melon 2
: *Grow one turnip, one beetroot and one melon, and bring them to Ezra's row.*

# q_gard1
[!item:turnip] : Ezra's row. There's a place on it for a turnip, a beetroot and a melon. *They haven't got the turnip yet.*
[!item:turnip] > end
[!item:beet] : Ezra's row. There's a place on it for a turnip, a beetroot and a melon. *They haven't got the beetroot yet.*
[!item:beet] > end
[!item:melon] : Ezra's row. There's a place on it for a turnip, a beetroot and a melon. *They haven't got the melon yet.*
[!item:melon] > end
> take turnip
> take beet
> take melon
> set q_gard
> see threeveg
: Juni sets them out along the end of the row, in order, where he could see them if he looked. The melon rolls a bit. She wedges it with a stone.
juni.warm: There. It took, Mr Marl. It wanted more water than you'd think, and somebody to be cross with it. Ami did that part.
> wait 700
: Nothing happens. It's only a warm afternoon in an old orchard. And then all the blossom comes down at once, on the pair of them, with no wind at all.
> burst juni petal
> burst ami petal
> wait 600
ami.look: What'll we do with the letter?
[!y_ivy] juni.soft: Keep it. In case we're ever in Slate.
[y_ivy] juni.soft: Keep it. We know somebody in Slate who ought to have it.
> heartseed
> xp 80
> give s_melon 2

# q_duke0
> set q_duke0
> see twohearts
: It's a playing card, face down on the bank, and it's soaking wet. It's the two of hearts. There are tooth marks in it. They're very small.
> note
: Somebody has written across it, with a good deal of trouble, in mud: *DOUBLE OR QUITS.*
juni.shock: Who plays cards in a *pond?*
> wait 400
ami.dry: Didn't you say that your gran won the well off a duke?
> wait 500
: They look at the pond. The pond has a bubble in it. It pops, in a haughty sort of way.
: *Fish in the pond at home. After a couple of ordinary ones, he won't be able to bear it.*

# q_duke1
> see duke
: He comes up out of the water like a bank manager getting out of a bath. He's a carp. He's the size of a sheep. He's got a gold ring through his lip, and a moustache, and he's furious.
: *Unhand me, madam,* says the fish.
> emote juni !
juni.shock: You *talk!*
: *I am the Duke of Lower Marsh. Naturally I talk. I have been in this puddle for sixty years, and not one person has had the courtesy to dig it deeper.*
ami.dry: How does a duke end up as a carp?
: *I lost.*
> wait 500
: *First I lost the horses. Then the well. She was a dreadful woman. She laughed the whole time. I said, "Double or quits! I'll put up my own skin!" It was a figure of speech. There was a witch at the table.*
juni.warm: That's my gran!
: *Is it? You've got her look. She used to bring her chair out here of an evening, you know, after that, and play me for buttons. She said that a debt was a debt, but there was no call to be lonely.*
> wait 700
: *She's not been out for some time.*
> wait 600
juni.sad: No. She died. It's five years now.
: The Duke doesn't say anything. One bubble comes up, slowly, and stays on the top of the water, and goes.
: *I see. I had supposed that I'd offended her.*
> wait 600
ami.dry: You've got a pack down there?
: *...I have forty-nine cards, and a beer mat.*
ami.dry: Deal.
> see cards
: He deals with his lips. It takes a very long time. He holds up a fan of soggy cards, and looks at them over the top of his moustache.
: *If I win I should like to be a duke again. If you win, I stay a carp. Those are the stakes. I warn you, madam, I have been practising.*
? Play to win => win
? Let him win => lose
? Look at Ami's cards => peek
= win
: Juni plays like her gran did. She laughs the whole time. She can't help it. He's *terrible*. He puts down three kings, and one of them's a beer mat.
> go on
= lose
: Juni does her best to lose. It's harder than it sounds. He throws away an ace, and then another ace. He gives her a queen, and tells her it's a gift. She wins in spite of everything.
> go on
= peek
: Ami's got a two, a four, and a bit of weed. Juni gets the giggles. Ami, who can feel that, gets them as well. They win by accident, while nobody's looking at the cards.
> go on
= on
> wait 500
: The Duke looks at the table for a long time. The table's a lily pad.
: *Beaten,* he says. He sounds extraordinarily happy. *Beaten hollow. By the same family! I couldn't possibly leave now. I should have to win it back.*
juni.warm: Thursdays?
: *Thursdays,* says the Duke of Lower Marsh. *Bring a chair. And tell me, madam. I've always wondered. How on earth did she get the well home?*
> wait 400
juni.warm: She'd only ever say downhill.
> wait 400
: *From MARSH?*
> set q_duke
> give goldie 1
> coins 90
> heartseed

# q_cook0
> set q_cook0
tam: Can I ask you something, and you're not to laugh?
juni.cross: I'd never!
ami.dry: I might.
tam: It's Grey's birthday. I think. I've decided it is. He's never had one. I want to cook him something. A real thing, on a plate.
> wait 400
ami.dry: What can you cook?
tam: I can hold a rabbit near a fire until it's sorry.
juni.warm: Right. We'll start with something that wants to be cooked. Two eggs, a morel, and a bit of garlic. We'll bring them up, and I'll stand next to you.
: *Take Tam two eggs, a morel and a head of garlic.*

# q_cook1
> take egg 2
> take morel
> take garlic
> set q_cook1
: Juni shows him. Fire low. Butter if you've got it. Eggs last. And then the most important thing, which is to leave it alone.
tam: I'm leaving it alone.
juni.worry: You're poking it.
tam: I'm leaving it alone with a *stick*.
> wait 700
> see panfire
: It catches fire. Nobody knows how. It's only an egg.
> flash #ffb060
> wait 500
> see blackpan
: They look at what's left. Sixty wolves look at what's left. It's black all over, and it's in the shape of the pan, because it *is* the pan.
tam.look: I'll tell him it's next week.
> wait 500
: Grey gets up. He comes round the fire, in no hurry. He smells the thing on the plate. He looks at Tam. He eats all of it, and then the plate.
> wait 500
ami.warm: He says it's the best thing that anybody's ever made him.
tam: Does he?
ami.soft: He says nobody's ever made him anything.
> wait 700
: Tam has to go and see to something on the other side of the hill. He's gone about five minutes. When he comes back he's washed his face.
tam: Same again next year, then.
> set q_cook
> heartseed
> give bilberry 5
> coins 40

# q_col0
> set q_col0
maris: I want to give Corin a present. She's got a grey hut, and a grey coat, and a grey bucket. She says that she likes grey. I don't think she's been *shown* anything.
juni.warm: You want to paint it!
maris: I want to paint it ALL of them. But I don't know what they're made of. The colours. Down there we just had blue, and dark blue, and Tuesday.
ami.dry: You can make them out of things. Berries. Leaves.
maris.warm: You can get it OUT of things?
: *Maris would like something red, something green, and something violet: two wild cherries, two sprigs of mint, and two violets. Look along hedges and in woods.*

# q_col1
> take cherry 2
> take mint 2
> take violet 2
> set q_col
: It takes a whole afternoon, and all the buckets. Merrow washes the brushes. He goes a bit pink round the edges, and says that it's lovely.
> see painthut
: By the end of it the door's red, and the shutters are green, and there's a violet stripe that goes right round the hut and across a chicken who was standing in the way.
corin: What have you done to my house?
> wait 800
: Maris has gone very still. There's red on her nose.
maris: You can put it back. We can get some grey. I could find out what it's made of.
> wait 700
: Corin walks all the way round. She walks round again the other way. She puts one finger on the door, and it comes away red, and she looks at the finger.
corin: I can see it from the boat.
maris: Can you?
corin: From right out. It'll be the only thing on the whole of that shore. I'll always know which way's in.
> wait 600
: She wipes her finger down Maris's nose, on the other side, so that it matches.
> heartseed
> coins 80
> give snapper 1

# q_rib0
> set q_rib0
: Nan waits until Dorrit's gone to argue with the stove.
nan: I hear you've been showing at the fair. I want a word about cabbages.
juni.shock: Dorrit's?
nan: She's grown one every year for thirty-six years, and it has never once come first. And I've been *judging*. I can't give it to her. It'd be favourites. I'd have to look at her across the breakfast.
> wait 400
nan: But if there were some great enormous thing at the back of the shed one morning. And she thought that she'd grown it. I'd have to give it first, wouldn't I? I'd have no choice.
: She's got her hands folded. She looks like a church window.
> wait 500
: The stove bangs. Dorrit comes and gets hold of Juni's elbow, and walks her out into the yard.
dorrit: Now listen. She's judged that fair for thirty-six years, and nobody's ever given *her* a ribbon. For anything. She doesn't mind. That's what's so annoying. I want something to put in for her. Something big. On the quiet. Name of Nan.
> wait 600
: Juni goes back in. She looks at Ami. Neither of them can say a word, so the thread has to do it.
: *They both want a prize vegetable. Grow two prize ones: they turn up most under a full moon. Then bring them to the cottage.*

# q_rib1
> take prize 2
> set q_rib
> see hidveg
: One goes behind the shed, in the dark, with a sack over it. One goes under the stairs. Ami carries both of them, because she's the only one who can.
> fade out 700
> wait 600
> fade in 700
> see twocloths
: The fair's on the green, with bunting. There's a cloth over each one. Nan takes the cloth off the first, and it's the size of a hen, and the card says *DORRIT*.
nan: Oh, my. Well, I'm afraid there's no question. First prize.
: Dorrit has the look of a woman who's never seen that vegetable before in her life. She takes the other cloth off. It's the same size exactly. The card says *NAN*.
> wait 800
dorrit: That's not mine.
nan: No, dear. It's mine. And that one isn't mine.
dorrit: No.
> wait 700
: They both turn round, very slowly, and look at Juni and Ami.
juni.shy: We ought to go and see to the hens.
> wait 500
> see ribbons
: Nan's laughing so hard that somebody fetches her a chair. Dorrit takes the ribbon off one, and the ribbon off the other, and she ties the two of them together, and puts the whole thing round Nan's neck.
dorrit: Thirty-six years. You could have just *said*.
nan: So could you!
> burst 27 24 petal
> heartseed
> coins 120
> give s_cabbage 6

# q_hes0
> set q_hes0
hesper: You two get about. You talk to people. I want you to find out something for me, and I don't want them to know who's asking.
juni.warm: That's very exciting.
hesper: It's onion soup. My mother made it, for this bar. I've had nineteen years of people telling me how good it was. I've never been able to do it. She'd only say, *you'll know when it's right.*
ami.worry: Who'd remember?
hesper: Nan and Dorrit had it every Friday. Bram's father used to walk down for it. And my mother got her butter off the wolf people. Don't ask me why. She'd come home with teeth marks in it.
: *Ask Nan, Bram and Tam about the soup.*

# q_hes_nan
> set q_hes1
juni.worry: What was in the onion soup? At the Goose? In the old days?
nan: Ohh. Mrs Gill's soup. Onions, dear. More than you'd think, and then the same again.
dorrit: And she'd let them alone. An hour. She used to sit on her hands.
nan: You'd come in wet through, and she'd put it in front of you, and she'd stand there with her hand on the back of your chair till you'd had the first spoonful. Every single person. That was half of it, I always thought.

# q_hes_bram
> set q_hes2
bram: Dad's soup? He walked four miles for that. In the snow. He said that it tasted of somebody having waited up.
juni.worry: What did he think was in it?
bram: Butter. He was sure it was the butter. He'd go on about it. He'd go on about it at *Christmas*.

# q_hes_tam
> set q_hes3
tam: That'd be old Marrin. She kept a goat, up on the tops. The wolves used to fetch it down for her in a pail, and they'd only have a bit.
ami.dry: So it's goat's butter, with teeth in it.
tam: It's any butter. It's just got to have come a long way, for somebody. That's what she used to say. She was full of that sort of thing. Nobody ever knew if it was cooking.

# q_hes4
> set q_hes
> see onionpot
: They cook it at the Goose, after closing, with the shutters down. Onions, and the same again. Hesper sits on her hands. An hour goes by. It's the longest anybody's ever seen her sit.
: She puts some in a bowl. She tastes it. She puts the spoon down.
hesper: No.
juni.worry: No?
hesper: It's good. It's what I always get. It's *good*. It isn't it.
> wait 800
: Ami's been looking at the back of Hesper's chair.
: She goes round behind it. She's got no idea what to do with other people's mothers, but she does know what it says to do. She puts one hand on the back of the chair, and stands there.
> wait 900
ami.soft: Go on. Have the first spoonful.
> wait 1000
: Hesper has it. For a good while she doesn't move.
hesper: Well, there you are, you old *besom*.
> wait 700
: She says it to nobody. She wipes her face with the bar cloth, all of it, like somebody washing a window.
hesper: I've been serving it over the *bar*. I've been handing it over, and going to see to the next one. She came *round*.
> heartseed
> coins 100
> give cider 3

# q_pump0
> set q_pump0
dorrit: I'll tell you who's been at my compost. The *King*.
juni.worry: Which king?
dorrit: There's a pumpkin rolled off my heap at the harvest. It went down the lane, and out as far as Old Row, and it's sat there under them flowering trees all this while, with nobody to tell it that it's a pumpkin. Well, it's got a *crown* on.
nan: It sent us a letter, dear. We've been *conquered*.
: *Go and see the King, in Old Row.*

# q_pump1
> see pumpking
: He's sitting under the blossom, on a heap of leaves. He's enormous, and orange, and he's made himself a crown out of a fork.
: *KNEEL,* says King Pumpkin.
juni: We've come about Dorrit's fork.
: *I HAVE NEVER HEARD OF DORRIT. I HAVE ALWAYS BEEN KING. I WAS BORN ON A HILL.*
ami.dry: You were born on a *heap*.
> wait 500
: There's an awful silence. All the flowers turn round to see what he'll do.
> fight h_pump
> set q_pump
: He sits down with a thump. The fork's over one eye.
: *...Is it true? About the heap?*
juni.warm: It was a very good heap.
> wait 500
: *I thought that if I was king, nobody would make me into anything.*
> wait 500
ami.look: Nobody's going to make you into anything. You can sit there. It's a nice row. There's an old man at the end who'd like the company.
> see fork
: He thinks it over. He takes off the crown, and holds it out, and it's just a fork.
: *COULD I STILL BE CALLED YOUR MAJESTY?*
juni.warm: On Sundays.
> give s_pumpkin 6
> give prize 1
> heartseed
> coins 60
`;
