// Small talk. Tap the other one when she has a "..." over her head. Each is said once.
export const CHATS = [
  // [scene, where, when]
  ['ch_clear', 'clearing', 'ways !truce'], ['ch_mill', 'millroad', 'warmpear !slept'], ['ch_mill2', 'millroad', 'road0 !bees'], ['ch_sill', 'sill', 'sill0 !slept'], ['ch_sill2', 'sill', 'slept !truce'], ['ch_inn', 'inn', 'nanstory !slept'], ['ch_innroom', 'innroom', 'slept !freed'],
  ['ch_fern', 'fernway', 'met !truce'], ['ch_green', 'maygreen', 'met !truce'], ['ch_green2', 'maygreen', 'truce !freed'], ['ch_orch', 'orchard', 'ways !hour1'], ['ch_orch2', 'orchard', 'truce !freed'], ['ch_kitchen', 'farmhouse', 'visited !home'], ['ch_acre', 'acre', 'acre3 !letter'], ['ch_acre2', 'acre', 'truce !freed'],
  ['ch_hills', 'hills', 'met !letter'], ['ch_hills2', 'hills', 'truce !freed'], ['ch_path', 'merepath', 'bog !dried'], ['ch_mere', 'mere', 'cold !ring'], ['ch_mere2', 'mere', 'dried !freed'], ['ch_under', 'under1', 'u_in !wound'], ['ch_under2', 'under2', 'knot !camped'], ['ch_under3', 'under2', 'camped !worms'], ['ch_row', 'oldrow', 'nanstory !won_gard'], ['ch_row2', 'oldrow', 'won_gard'], ['ch_hollow', 'hollow', 'tamquest !won_alpha'],
  ['ch_home', 'orchard', 'home'], ['ch_home2', 'acre', 'home !pk_0'], ['ch_home3', 'hills', 'home'], ['ch_home4', 'sill', 'home'], ['ch_home5', 'maygreen', 'home'], ['ch_home6', 'clearing', 'home'],
];
export default String.raw`
# ch_clear
juni.look: You stacked that brush very neatly.
ami.dry: I had time.
juni.look: How much time?
ami.cross: *Some*. Walk.

# ch_mill
juni.shy: About the pear.
ami.shy: What pear?
juni.shy: Right. Yes. Good.

# ch_mill2
juni.dry: I'm not talking to you.
ami.dry: Good.
juni.cross: I'm just *telling* you that I'm not.

# ch_sill
ami.look: That's nine people with one curtain moving.
juni.dry: Wave at them.
> anim ami emote 6
: Ami waves. Nine curtains drop at once.

# ch_sill2
juni.shy: You talk in your sleep.
ami.worry: What did I say?
juni.warm: *Get off, that's mine.* You said it to the blanket.

# ch_inn
ami.look: Your gran never told you? About Linnet and Wick?
juni.look: She said there were two of them, and they were very happy. Then she'd go and check on the bread.
ami.grave: That song's got an end, then.

# ch_innroom
juni.dry: It's a very small room.
ami.dry: It was a very big bolster.

# ch_fern
juni.look: Why wouldn't you ever come round this way? For the show?
ami.dry: There's a shrine to string.
juni.cross: That's a *saint*.

# ch_green
ami.dry: That's where you sat down.
juni.cross: I never sat down anywhere!
ami.dry: One of us did. It's a very comfortable bit of grass.

# ch_green2
juni.look: Eleven years, we've stood on this grass and been horrible.
ami.look: I used to start looking forward to it round about March.

# ch_orch
ami.look: You moved the ladder.
juni.dry: It's been twelve years. I've moved it a few times.
: Ami looks at the place where the ladder was. She'd have gone straight to it in the dark.

# ch_orch2
juni.soft: Go on. Say good morning to them.
ami.dry: They're trees.
> wait 500
ami.shy: ...Morning, Beatrice.

# ch_kitchen
ami.look: It still smells the same.
juni.warm: What of?
ami.soft: Jam. And wet coats. And somebody being told to wipe their feet.

# ch_acre
ami.look: You don't believe me. About the letter.
juni.sad: I do. I can feel you meaning it. That's what's so awful.

# ch_acre2
juni.warm: You can see all the way up the hill, without the gate.
ami.warm: You could always see all the way up. You had to *stand* on it.

# ch_hills
juni.look: What's it like? Going to bed somewhere different every night?
ami.dry: Lumpy.

# ch_hills2
ami.look: Tam's told everybody you cried on a tree.
juni.shy: I did cry on a tree.
ami.dry: He's told them it was *his* idea.

# ch_path
juni.worry: Is there anything in there that's going to grab my leg?
ami.dry: Only me. If you keep asking.
> emote juni ...
: Neither of them says anything for a bit.

# ch_mere
juni.look: What would you drop in there? If it'd take anything?
ami.look: I used to have a list.
juni.soft: And now?
ami.dry: You're standing on my foot.

# ch_mere2
ami.shy: You've got my socks on.
juni.shy: You've got *mine* on.
: They look at each other. They leave it as it is.

# ch_under
juni.worry: Talk to me. It's too quiet.
ami.look: What about?
juni: Anything.
ami.dry: Your boots squeak.

# ch_under2
juni.shy: I'm not saying anything.
ami.shy: I know. You're not saying it very *loudly*.

# ch_under3
ami.grave: If it goes wrong, down there...
juni.grave: It won't.
ami.grave: If it does. I'm glad it was you. That they sent.
juni.shy: ...Even over the one with the hip?

# ch_row
juni.grave: Gran used to cross the road, so as not to look at this.
ami.look: The elders used to *make* us look at it. So we'd know.
juni.sad: And nobody ever came and helped him.

# ch_row2
juni.soft: They'd have burned it. She'd have left it. And all he wanted was somebody to hold the other spade.

# ch_hollow
juni.worry: How do you talk to a wolf that size?
ami.dry: Politely. You'd be very good at it.

# ch_home
juni.warm: Morning, Beatrice. Morning, Long Tom.
ami.dry: He's leaning.
juni.warm: We've *talked* about the leaning.

# ch_home2
ami.look: Tam says they'll be down by the first snow.
juni.warm: I've aired the barn.
ami.soft: You've put *curtains* up in the barn.

# ch_home3
juni.laugh: Look at that! There's six pears on it!
ami.warm: There's seven. I count them every time.

# ch_home4
ami.look: There's only one curtain moving.
juni.warm: They've got used to us.
ami.dry: Shall I kiss you in front of the fountain?
: Eleven curtains.

# ch_home5
juni.laugh: They've started a new board. *Row and Pack, together.* And then it says, *They wouldn't say which of them did what.*
ami.warm: I'd say. I did *most* of it.

# ch_home6
juni.soft: Evening, love.
: Up in the top of her, all the leaves turn over at once, and turn back.
ami.look: That was for me. That one was *definitely* for me.
`;
