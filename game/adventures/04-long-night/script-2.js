// The week they stay on the fell, after Bess. It follows n_leads. A save that's past that gets it from Ottoline, as something that happened a while ago.
export default String.raw`
# n_week
> set n_week
> fade out 700
> goto watch 11 13 up dark
> party juni ami
> place juni 11 13 left
> place ami 15 13 left
> spawn ottoline 8 14 up
[!n_egg] > title The Week After | Lantern Fell
[n_egg] > title The Week After | Lantern Fell, a while ago
> fade in 1000
: There are nineteen casseroles. People walk up the fell with them, and put them down on the step, and run away.
juni.soft: Will you have a bit of this one? It's Nan's. It's got a crust on.
ottoline: No, thank you. I'm perfectly all right.
: She's been perfectly all right for three days. She's done the accounts, back to the year of the flood. She hasn't sat down, and she hasn't been to bed. She's got Bess's cardigan on. It's done up wrong.
> move juni 14 13
> face ami left
ami.worry: What do we *do?*
juni.look: The washing-up.
ami.look: We've done the washing-up.
juni.grave: Then we'll do it again.
> wait 700
juni.soft: When Gran died I had nine people telling me to sit down. And there was one who came round every morning and did the hens. He never said a word about it.
ami.soft: Who was that?
juni.soft: Bram.
> wait 500
ami.look: *Bram* never said a word?
juni.warm: Six weeks. I think it nearly killed him. It's why I let him talk so much now.
> fade out 1000
> place juni 5 21 up
> hide juni
> place ami 11 17 up
> place ottoline 7 13 up
> wait 500
> fade in 1000
: The third night, Ami comes down for a drink of water. There's a lamp on.
> move ami 9 14
ami.soft: You ought to be in bed.
ottoline: I'm in the middle of something.
> see marks
: It's the log. There's a line in it for every night for sixty years. Then there are pages of little marks, one for every breath. And then there's an empty line.
: She's got the pen in her hand. The ink's dried on it.
ami.look: You've left one out.
ottoline: I have *never* left one out. I put it in the night the roof came off.
ami.look: It was ten to seven. You said.
ottoline: I know what it was.
> wait 1200
ottoline: You two were on the other side of the roof. I expect you've wondered what she said.
ami.shy: We heard you laughing.
> wait 700
ottoline: She said, *Otty, if you write down the time, I'll come back and haunt you.*
> wait 1500
ottoline: So I can't write it down. And I can't leave it out. I've been sitting here for three nights.
> wait 700
ottoline: And the awful part is, I'd so like to be haunted.
> wait 1500
: Ami hasn't got anything. She goes all through herself, and there isn't one thing in there that's any use.
? Go and fetch Juni => fetch
? Stay where you are => stay
= fetch
: Juni would know what to say. Ami gets as far as the stairs. She looks back. It's a very big room, with one lamp in it.
: She comes back again.
> go on
= stay
: Juni would know what to say. But Juni's asleep. And it's a very big room, with one lamp in it.
> go on
= on
> move ami 9 13
> anim ami sit 6
: So she sits down on the floor, with her back against the leg of the desk. She doesn't say anything. She just doesn't go.
> wait 900
ottoline: ...There's a draught down there.
ami.soft: I've noticed.
> wait 700
: After a bit a cushion comes down.
> fade out 1200
> idle ami
> show juni
> place juni 11 15 left
> place ami 9 14 up
> place ottoline 7 13 down
> wait 500
> fade in 1000
: It gets light. Neither of them has moved.
[wk_done] > sound blunt 0.25
[wk_done] : Somebody knocks. It isn't a casserole.
[wk_done] > spawn wick 13 20 up
[wk_done] > move wick 10 14
[wk_done] wick: I won't stop. I've only come up to sit.
[wk_done] ottoline: I don't believe we've met.
[wk_done] wick: No, love. I'm the one who was under the tree.
[wk_done] > wait 900
[wk_done] : Everybody in the Vale knows about that. Ottoline looks at her for a long time. Then she moves a heap of star charts off the other chair.
[wk_done] ottoline: I'm perfectly all right.
[wk_done] wick: So was I. I was perfectly all right for forty years.
[wk_done] > wait 1100
[wk_done] wick: Have you been to bed?
[wk_done] ottoline: There's a dent in it.
[wk_done] wick: There will be. You don't have to do anything about the dent. You only get in on your own side.
[!wk_done] : Juni comes in with two cups. She takes a heap of star charts off the other chair, and sits down in it, as if she'd been asked.
[!wk_done] juni.soft: Have you been to bed?
[!wk_done] ottoline: There's a dent in it.
[!wk_done] > wait 700
[!wk_done] juni.soft: There was one in Gran's chair. I walked round it till Christmas. And then I thought, she'd be so cross. It's a good chair.
[!wk_done] juni.soft: You don't have to do anything about the dent. You only get in on your own side.
> wait 1500
: And that's what does it. It isn't loud. It goes on for some time.
> move juni 11 18
> anim juni sit 6
: Juni's been holding a casserole since she came in. She sits down on the step with it, and cries into Nan's crust. Ami feels it come down the thread, and goes and holds the other side of the dish.
> move ami 12 18
> anim ami sit 6
> fade out 1200
> idle juni ami
> place juni 9 15 up
> place ami 10 15 up
[wk_done] > place wick 9 13 left
> wait 600
> fade in 1000
: By the evening three of the casseroles are gone.
[wk_done] wick: Well, then. What would *she* have put?
[!wk_done] juni.look: What would *she* have put? In the log?
> wait 500
ottoline: Bess? She'd have put the wrong day. And then she'd have drawn a rabbit on it.
> wait 700
> emote ottoline !
: She stops. You can see it going in.
: She dips the pen.
> wait 700
> note
: *Moonset: when it was ready. A very good one. B. was warm.*
> wait 1500
: She blots it. She looks at it. Then she bends right down over the margin, with her tongue between her teeth, and draws something. It takes her a long time.
ami.soft: What is it?
ottoline: It's a rabbit.
> wait 600
juni.soft: It's got five legs.
ottoline: Yes. She couldn't do them either.
> wait 1100
> fade out 1200
[wk_done] > unspawn wick
> unspawn ottoline
: That night there's a light on, up in the dome, for about ten minutes. Then it goes out.
: In the morning there are two dents in the bed. One of them's new.
[!n_egg] > goto farmhouse 7 8 up dark
[!n_egg] > then n_home
> goto watch 15 11 up dark
> fade in 900
: It's a while ago now. The page is still open on the desk. She hasn't rubbed out the rabbit.
`;
