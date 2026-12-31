// After the first adventure: what became of Wick. New saves get it before the sea letter; old ones find her under the tree whenever they look.
export default String.raw`
# wk_0
> set wk_0
> fade out 900
> place juni 8 8 down
> place ami 6 8 down
> title Two Cups | The start of the summer
> fade in 900
: It's a fortnight before anybody asks. Everybody thought that somebody else knew.
> spawn nan 7 10 up
> spawn dorrit 8 10 up
nan: We don't like to bother you, dears. It's only... how's Wick?
juni.worry: Isn't she with you?
dorrit: We thought she was with *you*.
> wait 700
ami.grave: She went off to the edge of the trees. To have a word with somebody. That was the night it all came right.
nan: I've been keeping a plate hot. I thought, she'll come when she's ready.
dorrit: She's kept *fourteen* plates hot.
ami.look: I know where she'll be.
nan: Then we'll go on ahead of you, to Sill, and get a fire lit.
> unspawn nan dorrit
> goal clearing 14 28 Look for Wick, at the edge of Grandmother's clearing. The Rootway will get you there

# wk_1
> goal none
> set wk_0
> place juni 15 29 left
> place ami 16 30 left
> face wick right
: She's sitting where she went to sit, that night. She's got a very small fire. There's half a rabbit next to her. It's been left there with great tact, by something with teeth.
wick: I'm just going, loves. I'm only getting my breath.
juni.soft: Have you been here all this time?
wick: I stood up. I got as far as the path. And I thought, now, which way's home? And I *knew*. That was the trouble.
ami.look: What's the matter with home?
wick: There are two cups on the table.
> wait 800
: They've both seen those cups. They carried them, for a minute, down there in the dark.
wick: She hadn't finished hers. I got up from the table, and I went out, and I left them. I've sat under a tree for forty years so as not to wash up a cup.
juni.sad: Oh, Wick.
wick: If I go in, and they've gone, then somebody's moved her. And if I go in, and they haven't, then I've got to.
? "We could go in first." => first
? "You could come to ours." => ours
= first
juni.soft: We could go in first. We could come out and tell you which.
wick: That's kind. But then I'd only be sat outside, waiting to hear. I've done that. It's no different from this.
> go on
= ours
juni.soft: You could come to ours. There's soup. There's always soup.
wick: That's kind. But then I'd only be sat under a different tree.
> go on
= on
> wait 600
ami.look: I'm not good at doors, either. I've only been doing it for a fortnight.
wick: What did you do?
ami.shy: I got cross. It's a lot easier if you're cross. I'd never have knocked if I'd been polite.
> wait 500
ami.soft: You could be cross about the cups.
: Wick thinks about it. You can see it arrive.
wick: She *never* washed up.
ami.warm: There you are.
wick: Not once! Not one time! She'd put her feet on the fender, and she'd say, *leave it, love, it'll keep!*
> wait 900
> emote wick !
: And it has. It's kept for forty years. Wick hears it at the same moment that they do. The noise she makes is like an old gate, and it goes on until she's got to hold on to somebody. It's Ami.
> burst wick gold
wick: Well, I'm not *having* it. Help me up.
> fade out 900
> set dusk
> goto sill 19 39 up dark
> then wk_2

# wk_2
> set dusk
> place juni 17 38 up
> place ami 20 38 up
> spawn wick 18 38 up
> look 18 36
> fade in 900
: It's the little house past the well. Everybody in Sill walks round it. They've done it for so long that they've stopped noticing, the way you'd go round a puddle.
wick: Somebody's swept my step.
> move wick 18 37 slow
: She puts her hand flat on the door. She doesn't push it.
wick: I always knocked. At my own house! I'd go, tap, tap. And she'd shout, *who is it?* And I'd shout, *who do you think?*
> wait 700
: So she knocks. It's only what her hand does.
> sound blunt 0.25
> wait 1100
: *Who is it?* shouts somebody, inside.
> emote wick !
> wait 1200
: For about as long as it takes to blink, Wick's thirty years old.
> wait 1000
> sound chest 0.3
> spawn dorrit 19 37 left
dorrit: Well, who... oh. Oh, no. Oh, I'm sorry. I never thought. I was only doing the grate.
> wait 800
wick: No. Don't you be sorry.
wick: I've been waiting forty years for somebody to say that.
> wait 700
> fade out 900
> goto wicks 6 9 up dark
> then wk_3

# wk_3
> set dusk
> place wick 7 9 up
> spawn wick 6 8 up
> spawn nan 9 6 left
> spawn dorrit 4 7 right
> place juni 5 9 up
> place ami 8 9 up
> fade in 1000
> see twocups
: And there they are. Two cups. One's empty. The other's got an inch in it of something that used to be tea.
> wait 900
ami.look: There's no dust.
: There isn't, anywhere. The table's been polished. It's been polished right up to each cup, and round it, and on the other side. There are two pale rings where nobody's cloth has ever been.
nan: I do the dusting, dear. Of a Tuesday.
dorrit: Thursdays.
nan: We never moved them. We just went round.
> wait 900
wick: Every *week?*
dorrit: You'd left the window open. Somebody had to come and see to it.
> wait 700
dorrit: And I went down to you. The first of the month, till my knees gave out. You didn't know me. I never knew what you're meant to say. So I read you the paper.
> emote wick ?
wick: ...Was it about turnips?
dorrit: Was *what* about turnips?
wick: There was a voice. It was a very long way up. I never could tell what it wanted. But it was ever so cross, and it was about *turnips*.
> wait 700
dorrit: They'd gone up to *fourpence!*
> wait 900
: And Dorrit, who doesn't, bursts into tears.
> move nan 5 7
nan: She came home every time and said that you couldn't hear a word. I said, go again, you never know. I didn't believe it. I only said it.
> wait 600
> face wick up
: Wick rolls her sleeves up. She picks up the cup with the inch in it, and holds it in both her hands.
wick: *Leave it, it'll keep.* It won't, you know, you daft woman. It's gone off.
> wait 1000
: She washes it. It takes a long time, for a cup. Then she does the other one. There are two hooks over the sink, and she hangs them up, and stands back, and looks at them.
> wait 1300
: And then she takes them down again, because there are five people in the room, and it's getting late, and somebody's got to have some tea.
wick: I've only got the two cups.
juni.warm: We'll take turns. We're used to it.
> wait 500
wick: There were chairs. There was a yellow one.
: Nan and Dorrit look at each other, and then at the ceiling.
nan: They're put by, dear. They're quite safe.
> wait 500
: So they pass the cups round. The tea's as old as the washing-up was. It tastes of drawer. Nobody says so.
nan: Do you remember when we met, all of us? It was a Tuesday.
dorrit: It was a *Thursday*.
wick: It was a *Wednesday*. I was the one who introduced you.
> wait 1100
: Nobody's ever seen the pair of them with nothing to say before.
> fade out 1000
> set wk_done
> goto sill 27 41 down dark
> then wk_4

# wk_4
> set dusk
> place juni 26 40 down
> place ami 28 40 down
> fade in 900
: They're most of the way out of Sill before either of them says anything. The window's lit, behind them.
juni.look: Go on. You've been thinking so loudly that I've got a headache.
ami.look: If it's me that goes first.
juni.sad: *Ami*.
ami.grave: We said yes to it. We knew what it was. I'd just like to have it worked out.
> wait 700
ami.grave: You're not to go and lie down under a tree.
juni.sad: No.
ami.grave: You're to wash the cup.
> wait 600
juni.sad: Not on the first *day*.
ami.soft: No. You can have a week.
> wait 900
: Juni's holding her hand a good deal too hard. Ami lets her.
juni.soft: And if it's me?
> wait 1300
: It takes Ami as far as the last lamp.
ami.sad: I'd leave it on the table. I know that I would.
> wait 700
ami.soft: But I'd leave the window open. So that somebody'd have to come in and see to it.
> wait 1000
> emote juni heart
juni.soft: That's the most sensible thing that you've ever said.
ami.dry: I've been saving it.
> wait 500
: They've left a window open at home, as it happens. By the time they get there, the hens have found it.
> fade out 900
> unset dusk
> goal none
[!sealetter] > goto farmhouse 7 8 up dark
[!sealetter] > fade in 700
[!sealetter] > then letter
> fade in 800

# wk_talk
[!wk_t1] wick: I've had a bath. I sang in it. I got every word right, and it wasn't half as good.
[!wk_t1] > set wk_t1
[!wk_t1] > end
[t_done !wk_t2] wick: I heard it creak. All the way home, I kept on hearing it. You mind that you sit on it. It's no good to me quiet.
[t_done !wk_t2] > set wk_t2
[t_done !wk_t2] > end
[t_laid !t_done] wick: You're doing her supper. I know. Dorrit can't keep a thing in. I'll come, and I'll be no trouble, and I'll want feeding.
[t_laid !t_done] > end
[!wk_t3] wick: Dorrit still comes to read me the paper. I've told her that I can see to read it. She says that isn't what it's for.
[!wk_t3] ami.warm: What's in it?
[!wk_t3] wick: Turnips are *down*.
[!wk_t3] > set wk_t3
[!wk_t3] > end
wick: Mind the step. She's swept it again.

# wk_cups
> see twocups
: Two cups, on two hooks. One of them's got a chip in it. That's the one that gets used.

# wk_shut
: A little house with its curtains drawn. Nobody's lived here for forty years. Somebody's swept the step.
`;
