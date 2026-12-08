+++
title = 'GameJam Retrospective - GMTK 2025'
date = 2025-08-24T18:00:00Z
description = 'In The Loop (About Aliens), our GMTK 2025 entry: a hand-drawn roguelike bullet hell where an alien keeps you in a time loop.'
tags = ['gamedev', 'godot', 'game-jam']
series = ['gamejam']
+++

![In The Loop (About Aliens)](cover.webp)

> A mysterious alien has reached out to you, it seems to have been trapped by the government in Area 51. It also seems to have the power to reverse time? Something strange is going on, and only you can get to the bottom of this mystery. Fight the government, find the aliens.. discover their dark secrets?

# Overview

## Play it!
In The Loop (About Aliens) is available to play in your browser @ https://blambear.itch.io/gmtk-2025

## The team
Same team, same roles as the [previous GMTK jam](../gmtk-game-jam-2024/): programming by me, art by John (NeonNewt), and music by Joe (Joe Black). Having the same three people again meant we could skip the "how do we work together" phase entirely and get straight into ideas.

## Theme & Ideas
The theme for GMTK 2025 was 'Loop'.

We did the same thing as last year, throwing everything into a shared spreadsheet: whole game ideas in one column, mechanics in another, and each of us marking the ones we liked. Some highlights that didn't make it: Rollercoaster Tycoon 4, a game about tying shoelaces, the water cycle, Sally Port the archer who fires through a 3 pixel wide loophole, Beyblade ballerinas who die if they stop spinning, and (for reasons I can no longer explain) pasta.

On the mechanics side we had loopholes, trains, orbits, portals, reincarnation, a radar that loops around and pings things, and a ghost of your previous run doing things alongside you.

The ideas that kept getting votes were roguelikes, Groundhog Day, being "out of the loop", and time loops where your choices carry into the next loop. These eventually mashed together into the note at the bottom of the sheet: you find an alien artifact that Groundhog Days you, you run into Area 51, and you collect alien stuff you get to keep between loops so you can push further each time. The working title is also the pun: you're the only one *in the loop* about the aliens.

The plan was also to have a twist, where you start off killing aliens, find out they're actually really nice, and then feel bad and stop killing aliens. That got cut down to a smaller twist at the end of the boss fight, but more on scope later.

# The Game

![Fighting a government agent in one of the facility's rooms](combat.webp "Fighting your way through the facility")

It's a top-down, hand-drawn roguelike bullet hell made in Godot. You fight room by room through the facility, against the government agents keeping the alien locked up.

The controls are deliberately small:
 - Move
 - Aim
 - Shoot
 - Dodge roll, which makes you immune while rolling

![A long line of enemy bullets heading towards the player](bullets.webp "Bullet hell, as promised")

## Blessings and power-ups
Clearing a room lets you pick one of three cards. There are straightforward upgrades like **Multishot** and **Slippery Boots**, healing like **Chocolate Chip Cookie**, and blessings from Gloop the alien that restore health whenever you clear a room.

![Choosing between Multishot, Gloop's Major Blessing and a Chocolate Chip Cookie](blessings.webp "Pick one of three after each room")

Some cards are a gamble. **Double or Nothin** gives you a bonus copy of all of your current power-ups.. or removes all of them.

![The Double or Nothin card, between Slippery Boots and Gloop's Minor Blessing](double-or-nothin.webp "Feeling lucky?")

## What went well
I'm really happy with how the game *feels*. The aiming, the shooting and the dodge roll all came together nicely, and John's animations sell it (the guns angle and recoil as you aim, which a few people called out in the comments).

The power-ups were the other highlight. They stack and interact with each other, so a run can snowball into something silly: multishot on top of multishot on top of a sniper is very satisfying when it lines up.

![The player firing a spread of shots down a corridor at an agent](sniper.webp)

## What went wrong
**Doorways.** Rooms are connected by doorways, and the player kept getting stuck on the edges of them. I ended up widening all of the doors and making the walls "bounce" the player off, so that clipping a corner nudges you through rather than stopping you dead. It still happens occasionally, but a lot less often.

**Balance.** The SMG was *at least* 10 times better than the shotgun. That's probably a function of it being the weapon I playtested with the most. In a weird way this added a difficulty selection by accident: pick the SMG for easy mode, anything else if you want a challenge. I ended up replying to several comments with "the SMG is OP, try that if you're struggling". I'd still much rather all of the weapons were fun to pick, and you then build around their characteristics.

**Scope.** We didn't have enough time to implement everything we wanted. The big casualty was permanent power-ups and progression between loops, which was a core part of the original idea (keeping alien stuff to push further each time) and got dropped entirely. The story also didn't get the time it needed to come across properly, so a few people were understandably confused about who they were fighting and why.

## Post-Jam Thoughts
We came in at **#584 out of 9,513 entries for Enjoyment**, which I'm really pleased with. Our full results:

| Criteria   | Rank   | Score |
|------------|--------|-------|
| Enjoyment  | #584   | 3.889 |
| Audio      | #1398  | 3.389 |
| Narrative  | #2485  | 2.667 |
| Artwork    | #2803  | 3.333 |
| Creativity | #5198  | 2.944 |

The [comments](https://itch.io/jam/gmtk-2025/rate/3768225) were very positive too. A few people said it had "big flash game energy" and reminded them of the Kongregate and Newgrounds games they used to grind for hours, which is exactly the vibe we were going for.

If I did it again, I'd spend more time on balance, and lean further into chaotic elements like Double or Nothin. That card was a lot of fun (one commenter lost a 14-round-burst sniper build going for a third double or nothing in a row), and more stuff like that would be great, especially for a game jam where people don't play for very long. You want the big moments to happen early!
