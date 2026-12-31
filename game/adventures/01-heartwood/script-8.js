// The first night under the roots, straight after the wound. A save that's already home gets it at the hearth, as something that happened a while ago.
export default String.raw`
# u_night
> set u_night
> fade out 900
[home] > goto under2 21 6 up dark
> party juni ami
> place juni 20 6 right
> place ami 23 6 left
> anim juni sit 6
> anim ami sit 6
[!home] > title The First Night | Under the roots
[home] > title The First Night | Under the roots, a while ago
> wait 400
> fade in 1000
: They don't get much further that day. Juni says they're stopping. Ami's legs say so too.
: They've got one candle. They blow it out, to save it. After that it's so dark that you can feel it on your face.
> wait 1000
juni.look: Are you asleep?
ami.dry: You know I'm not.
juni.shy: I was being polite.
: They've put their blankets as far apart as they'll go. It doesn't help. Each of them can feel exactly how awake the other one is.
juni.soft: It's too quiet for me. My house creaks. It goes on all night, like somebody turning over. What's yours?
ami.look: There's a lid on.
> wait 600
: Juni's still thinking about that dress, and all the blood on it, and *I've always just bled on the way.* Somebody has to teach you a thing like that.
? Ask who had her, before the Pack => ask
? Tell her something first => tell
= ask
juni.soft: Who had you? Before the Pack?
: It's like putting your hand on a stove. Everything over there shuts, all at once, with a bang.
ami.look: Nobody.
> wait 700
juni.soft: That was nosy. I'm sorry. I'll go first.
> go on
= tell
juni.soft: I'll tell you something. You don't have to give me one back.
: It goes very still, over there. It's how a deer goes still. She's listening.
> go on
= on
> wait 500
juni.look: I was six. Mum and Dad were taking the pears to the coast. It was raining, and they wouldn't let me come. So I got under the kitchen table, and I said I was never coming out.
juni.soft: Mum bent down. She said, *we're off, then, Junebug.* I could only see her boots. I didn't say anything. I wanted her to know how cross I was.
> wait 900
juni.soft: They were nice boots. They'd got yellow laces.
ami.soft: What happened?
juni.grave: There was a bridge. And then there wasn't.
> wait 1400
: She's told people that before. They take their hats off. She's never told it to somebody who was in there with her, under the table, looking at the boots.
: It doesn't get any smaller. But somebody's got hold of the other end.
> wait 700
ami.soft: *Number four.*
juni.shy: ...Yes. That's where that comes from. I've never missed one since. I say goodnight to the *hens*.
ami.sad: And then I went off without saying.
juni.soft: You were under the window. I keep thinking about that. I'm glad that you were under the window.
> wait 1500
: Nobody says anything for so long that Juni thinks that's the end of it.
ami.look: There's a road over the tops. The Pack came along it one spring, and I was sitting on a wall.
juni.look: How old were you?
ami.look: They looked at my teeth. They thought four.
juni.worry: What were you doing on a *wall?*
ami.look: Waiting, I think. I'd got my coat done up. I wouldn't get down.
juni.soft: Who were you waiting for?
> wait 800
ami.look: I used to know. I knew for ages. And then one day I went to look, and it wasn't there.
> wait 1000
ami.sad: So I don't know if I was left, or if I was lost. I'd like to know which. It's only one word.
ami.look: I had a pine cone in my pocket. I've lost that, as well.
> wait 900
juni.soft: What did they do? The Pack?
ami.look: They made camp. They thought I'd get down when I was hungry.
juni.soft: And did you?
ami.dry: No.
juni.look: What, all night?
ami.look: Three nights.
> wait 1000
juni.look: Ami.
ami.look: What?
juni.grave: They never stop *two*.
> emote ami ...
> wait 1400
: You can feel her counting. She gets to the end, and goes back, and counts it again.
ami.worry: ...Nobody ever said. I just thought I'd been slow.
juni.soft: That's forty people, sitting in the wet, next to a wall. Did they ever send you a bill for it?
> wait 600
ami.shy: I do a lot of the pots.
juni.laugh: Ami!
: And that's Ami laughing. It hurts her side, and it hurts Juni's side, and neither of them can stop.
> fade out 900
> idle juni ami
> place juni 21 6 right
> place ami 22 6 left
> anim juni sit 6
> anim ami sit 6
> wait 700
> fade in 900
: There used to be a good bit of floor between those two blankets. It's gone. Nobody mentions it.
juni.soft: Goodnight, Ami.
ami.look: You don't have to say it. I can feel it.
juni.soft: I always say it.
> wait 900
ami.shy: ...Goodnight, Juni.
: And Juni goes to sleep. It only takes her about a minute. Ami's never felt somebody do that from the inside.
: It's like getting down off a wall.
> wait 900
> fade out 1400
> wait 900
: So she has a go at it.
> wait 700
> heal
[home] > set tired
[home] > goto farmhouse 7 7 up dark
[!home] > idle juni ami
[!home] > place juni 20 7 right
[!home] > place ami 21 7 left
> fade in 1000
[!home] ami.cross: You're on my hair.
[!home] juni.shy: You're on my *arm*.
[!home] > goal under2 21 45 Find the bottom of the dark
[home] juni.warm: You were on my *arm*.
[home] ami.warm: You were on my hair.
`;
