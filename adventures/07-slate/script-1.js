export default String.raw`
# y_road
juni: That's the old city road. Nobody goes that way. There's nothing at the end of it but a city.

# y_start
> set y_start
bram: Only me! And this. It came with the post, and the post boy says that he's not to go home without an answer. It's got a *stamp* on it.
> note
: It's a very neat envelope. *TO: ANY DRUID. URGENT (IF CONVENIENT).*
> wait 400
> note
: Dear Druid,
> note
: I am a clerk, third class, in the city of Slate. There is something green in the Great Street. It is coming up between two stones. I have looked it up, and I am nearly sure that it is a *tree*.
> note
: We have not had a tree for sixty years. I do not know what they eat. I have put a bucket over it, so that nobody will see. The Sweeper comes on Thursday.
> note
: Please could you come. I am sorry to bother you. Yours, Ivy Marl.
> wait 600
[won_gard] ami.look: *Marl.* Like Ezra Marl? In Old Row?
[won_gard] juni.look: The old man who couldn't stop digging. He had a boy who went off to the city.
[!won_gard] juni.look: Marl. That's an Old Row name. They all planted, the Marls.
: Down the thread comes a feeling like a kettle starting. Ami knows it. She sighs, and goes to get the bag.
juni.sad: No trees *at all*, Ami. Sixty years. There'll be people there with grandchildren who've never stood under one.
ami.grave: What day is it?
bram: Tuesday.
ami.grave: Then we'd better walk quickly.
> goal standing 38 22 Take the old city road, west out of Old Row

# y_wood0
> set y_wood
> title The City With No Trees | The old city road
> move juni 38 22
> move ami 39 23
juni.warm: Oh, this is nice. I didn't know there was a wood here.
: Ami's stopped. She's got her head on one side.
ami.worry: There isn't one. I came through here when I was nineteen. It was a field, with a cow.
juni.laugh: You can't have. Look at the size of them. They're a hundred years old!
ami.grave: Juni. They're in *rows*.
> look 28 17
> wait 900
> see treelines
: They are. They're standing in two straight lines, the same distance apart, all the way down. And between them there are street lamps, very rusty, leaning over. One of the trees has got a railing round its middle, like a belt that's got too small.
> look off
> wait 1500
juni.worry: Who plants a wood like that?
ami.grave: Nobody. That's not how you plant a wood. That's how you plant a *road*.
> goal standing 22 18 Go on through the wood

# y_elms0
> move juni 32 22
> move ami 32 24
> see elmroots
: Something creaks. Two of the bare ones have lifted their roots out of the path, and put them down again, right across it. They haven't got any faces. But you can tell that they're asleep.
: *...no,* says one, very slowly, like somebody turning over. *...no more. It's Sunday. Ask somebody else...*
juni.worry: We're not asking for anything!
: *...they all say that...*
> fight y_elms
> set y_elmed
: They stop. They shuffle back to their places, one root at a time. They feel about for the exact spot, and settle, and sigh. All down the rows the others sigh too.
juni.sad: They're so *tired*, Ami. Did you feel that? I've never felt a tree that tired.
ami.grave: There's somebody sitting over there.
> goal standing 22 18 Talk to whoever is sitting under the big one

# y_plate
> note
: It's a stone with a brass plate on it, gone green. *THIS TREE WAS PLANTED FOR THE USE OF THE PUBLIC.*
: Underneath, something's been scratched with a twig. It's a long scratch. It might only be weather. It might say *AND WAS.*

# y_alder0
[y_wall !y_told] > then y_alder2
[y_alone !y_wall] alder: You're only half here. Where's the other one? The one who doesn't sit down.
[y_alone !y_wall] : Ami hasn't got an answer that will help. She goes back.
[y_alone !y_wall] > end
[y_told] alder: You know what I know. It isn't much. Mind how you go.
[y_told] > end
[y_alder] alder: The city's that way. It's always that way. If you want shade, there's some there. If you want firewood, take the low ones. People do.
[y_alder] > end
> set y_alder
: He's sitting on the ground with his back against nothing. He's old. He's brown all over, and his face is all lines, and there's moss in his beard. It takes a moment to see that he hasn't got a coat on. That's bark.
alder: If it's shade you want, have it. If it's firewood, take the low branches. I shan't look.
juni.soft: We don't want anything, thank you. We were only going by.
> wait 700
: He opens one eye. He looks at her for quite some time.
alder: Nobody's only going by.
ami.worry: Who are you?
alder: Alder. I'm an elm. It was a mistake on the form.
juni.worry: Are you all right? All of you? You're worn right out.
> wait 900
: He looks as if he's been asked something in another language. He used to speak it, once.
alder: ...What did you say?
juni.soft: I said, are you all right?
: He doesn't answer. He thinks about it for so long that a bird sits on him and goes away again. When he does speak, it's to Ami.
alder: Does she ever sit down, that one?
ami.dry: No.
alder: Hm. You want to watch that.
> goal slate 27 25 Go on to Slate. Find Ivy Marl, in the Great Street

# y_wait1
ami.grave: Not yet. I want to know who that is first.

# y_notwithout
ami.grave: No. I'm not going a step further away from her than I've got to.

# y_arrive
> set y_slate
> title Slate | A city of forty thousand people
> move juni 48 24
> move ami 49 25
> look 28 20
> wait 1400
> look off
> wait 700
> see slate
: It's grey. It isn't dirty, and it isn't ugly. It's a very well-kept grey. The roofs go on for ever, and every one of them's the same. The people walk quickly, and look at the ground.
: There's something missing. Juni keeps turning round to see what it is.
juni.worry: There's no noise. In the air, I mean. There are no leaves.
ami.grave: There aren't any birds.
> wait 500
: A man goes by with a bag. Two women go by with bags. Nobody's rude. Nobody bumps into them. It's like being a stone in a stream.
juni.look: Nobody's standing *still*.
> goal slate 26 26 Find Ivy Marl. She is by a bucket, in the Great Street

# y_ivy
[y_shoot] ivy: It's *Thursday*, isn't it? It's all right. I'm being quite calm. I've made a list of ways to be calm.
[y_shoot] > end
[y_ivy] ivy: It's under the bucket. Please don't look as if you're looking at it.
[y_ivy] > end
> set y_ivy
ivy: Walk past. Walk past, please, and then stop, as if you'd remembered something.
> see bucketroad
: She's about twenty, with ink on her cuffs. She's standing in the exact middle of the widest street in the city, next to a bucket. The bucket has a card on it. *OUT OF ORDER.*
ami.dry: It's a bucket.
ivy: Yes! I couldn't think what else it might say!
juni.warm: You're Ivy. You wrote to us.
ivy: You *came*. Oh. I put *if convenient*. I didn't think that anybody ever would, if I put that.
> wait 500
ivy: I'm named after a plant. I've never seen one. I've read about it. It *clings*, apparently.
juni.soft: Can we see?
: Ivy looks up the street, and down it. She bites her lip.
ivy: Quickly.
> goal slate 28 25 Look under the bucket

# y_shoot0
> spawn city1 19 22 right
> spawn city2 37 22 left
> spawn city3 27 16 down
> spawn city4 36 26 left
> spawn city5 38 24 left
> move city1 25 22 and
> move city2 31 22 and
> move city3 27 22 and
> move city4 30 26 and
> move city5 32 24 and
> move juni 27 24
> move ami 29 23
: Juni kneels down in the road. She lifts up the edge of the bucket.
> set y_shoot
> sound chest 0.3
> wait 700
> see sprout
: It's as long as a finger. It's got two leaves, folded together like somebody in church. It's come up between two paving stones that a cart couldn't shift.
> wait 700
juni.soft: Oh, *hello*.
> glow juni #9ad05a
> see sproutopen
: She puts one fingertip against it. It's only to say good morning. And it leans on her. It leans its whole weight, as a kitten does, and opens both its leaves.
> burst 28 24 leaf
> glow juni off
> wait 600
> face city1 juni
> face city2 juni
> face city3 juni
> face city4 juni
> face city5 juni
: There's a small sound behind them. It's people, stopping. First one, and then everybody.
> wait 700
: They've put down their bags. There's a boy with his mouth open. There's a very old man in the front, with his hat off. He's crying, and he doesn't seem to know.
city4: That's a *leaf*.
city1: Did she make it do that?
city2: Miss? Excuse me, miss? I've got a window box. It's only got a brick in it. Could you just...
juni.warm: Of course I could!
city3: My mum's back's bad. Can you do backs?
juni.warm: I can have a look!
: Ami's watching the people. There are more of them than there were.
> wait 500
> sound horn 0.6
> shake 1
ivy: Oh, no. Oh, no, it's *early*. It's never early!
> then y_swept0

# y_swept0
> shake 2
> see sweeper
: It comes round the corner of the Great Street on long brass legs. It's as wide as the road. Somebody made it to look like a beetle. They must have thought that was friendly.
ivy: That's Number Four! It does the cracks! It's been wound up for sixty years, and nobody knows where the key is!
: *KEEP CLEAR,* says the Sweeper. *KEEP CLEAR. KEEP CLEAN. KEEP CLEAR.*
> unspawn city1 city2 city3 city4 city5
ami.grave: Will it stop?
ivy: It's *never* stopped! It swept up a *bishop!*
: Everybody else has gone to the walls, very neatly. There's nobody left in the road but the two of them, and a clerk, and something green the length of a finger.
: Ivy looks at the Sweeper. She's gone the colour of paper. She picks up her bucket, and holds it like a shield, and stays where she is.
ami.warm: I like her.
juni.grave: So do I. Get behind us, love.
> fight y_sweep
> set y_swept
> shake 2
> see sweeperdown
: It goes over on its back. The brushes run down, slower and slower. One last spring comes out, and rolls away along the gutter, and falls over with a *ting*.
> wait 800
: Nobody in Slate has ever heard the Great Street without that noise in it. It's so quiet that you can hear forty thousand people wondering if it's allowed.
> spawn city1 25 22 down
> spawn city2 31 22 down
> spawn city3 27 22 down
> spawn city4 30 26 up
> spawn city5 32 24 left
> wait 600
: And then they cheer.
> heartseed
city2: Miss! Miss, my window box!
city1: There's a crack in my yard, could you just look...
city4: My sister hasn't been out since the spring...
juni.laugh: One at a time! I'll get to everybody! I *promise!*
> wait 500
: She's glowing. It's coming down the thread like the sun off a wall. She's never been wanted by so many people at once in her whole life.
ivy: The Provost wants to see you. He's sent a note. He's sent *three*. It's that big door at the top.
> goal office 12 9 See the Provost, at the Office, at the top of the north street

# y_shut
> note
: There's a slot, with a sign over it. *PLEASE PUT YOUR ENQUIRY THROUGH THE SLOT.* You can hear it land on a lot of other enquiries.

# y_door
[y_done] > see mint
[y_done] : There's a pot of mint on the step. It's got a label on it. *MINT (ONE). SMELL IT.*
[y_done] > end
: Nobody comes. A curtain moves. It's a grey one.

# y_c1
[y_done] city1: I sat down yesterday. On that. For a *quarter of an hour*. Nothing happened! It was marvellous!
[y_done] > end
city1: Can't stop. Sorry. Can't stop.
# y_c2
[y_done] city2: I've got a leaf in my window box. It isn't doing anything. I keep going to see it not do anything.
[y_done] > end
[y_swept] city2: It's only a small thing. I wouldn't ask, only she's so *good* at it.
[y_swept] > end
city2: Are you lost? You're standing still.
# y_c3
[y_done] city3: She told me *no*, your wife. Yesterday. I'd asked if she could do my mum's back. She said, no, but would I like to come and sit down. So I did. So did my mum. It's a lot better.
[y_done] ami.warm: She's not my... go on. Say it again.
[y_done] > end
city3: Mind your backs. Coming through. Mind your backs.
# y_c4
[y_done] city4: I was a girl when they went. You could hear them at night. I'd forgotten that I'd forgotten.
[y_done] > end
city4: There were trees here when I was a girl. All down the middle. We had swings on them. We had notices on them. We had the *trams* tied up to them. And then one morning we got up, and there were just holes.
[y_swept] ami.sad: Somebody cut them down?
[y_swept] city4: No, dear. That's what was so odd. There weren't any stumps.

# y_green
> see rulerfence
: It's got three leaves now. It's got a small fence round it that somebody's made out of rulers.
[y_night1] : There are forty-one notes tied to the fence. They all start with *please.*
`;
