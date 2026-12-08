+++
title = 'GameJam Retrospective - GMTK 2026'
date = 2026-08-16T18:00:00Z
description = 'Broadside, our GMTK 2026 entry: a pirate-ship auto-battler where you fight other players’ uploaded builds.'
tags = ['gamedev', 'godot', 'game-jam']
series = ['gamejam']
+++

![Broadside title screen](title.webp)

> A boat-based auto-battler where you wait for the ships to collide to decide who will win! Builds you make are automatically uploaded and other people will get to fight your build!

# Overview

## Play it!
Broadside is available to play in your browser (or download for Windows) @ https://blambear.itch.io/broadside-gmtk-2026

## The team
Same team, same roles: programming by me, art by John (NeonNewt), and music by Joe. That makes this my fourth GMTK jam with John (see [2023](../gmtk-game-jam-2023/), [2024](../gmtk-game-jam-2024/) and [2025](../gmtk-game-jam-2025/)), and my third with Joe.

## Theme & Ideas
The theme for GMTK 2026 was 'Count Down'.

As usual we threw everything into a big list. Some of my favourites that didn't make it:
 - **Time Tower:** an auto-battler where you fight the clock itself, with different clocks as bosses
 - **Hot Potato Tennis:** fight bosses with different trickshots, and make sure the exploding ball isn't on your side when it goes off
 - **Rocket Go Up Incremental:** the rocket gets higher, you upgrade the rocket, big number
 - **Dave the Diver, but oxygen is the countdown:** go deeper, get more oxygen, go deeper still
 - Waiting for your mum to pick you up after swimming (a classic countdown)

At the bottom of the list was a note that just said "Pirate ships", with four bullet points underneath: every 10 seconds the ships meet and attack, you make a build à la Oaken Tower, top-down fights, 1280x720. That's pretty much the game we made!

John and I had been playing a lot of The Bazaar and Oaken Tower before the jam, so we were already primed for the auto-battler genre. The theme gave us a twist on it: instead of items firing off whenever they're ready, everything counts down to *one* event where it all goes off at once, the broadside. That also solves something I find unsatisfying in some auto-battlers, where fights can be decided by an instant one-shot before anything interesting happens. Here you get to watch both ships build up, and the tension is all in the countdown.

# The Game

Broadside is an auto-battler. You spend each day in the shop, kitting out your ship's hold with cannons, barrels and other pirate kit. Then you set sail, and the fight is decided when the two ships meet.

![The shop: buying items for your ship's hold between battles](shop.webp "The shop, between battles")

You start with 5 lives and 200 health, and the run is a race to 6 wins before you run out of lives. Each day you earn income to spend in the shop, and anything you don't want can be sold back.

![Two ships counting down to a battle, both holds full of items](battle.webp "3... 2... 1... BROADSIDE!")

## Keywords
Items interact through a small set of keywords:
 - **BROADSIDE:** when the two ships meet (and also the name of the game, yipee!)
 - **SHIELD:** protects your ship. Damage comes off the shield before the ship's health.
 - **BURN:** damage over time, ticking every second after it's applied. Burn damage ignores shield.
 - **CHARGE:** instantly reduces an item's current cooldown. If the cooldown goes negative, the item keeps activating until it's positive again.
 - **HOLD:** the opposite of charge. It adds to an item's cooldown, delaying its next activation.
 - **MULTISHOT:** the item activates multiple times on broadside.
 - **SELL VALUE:** by default half an item's cost, but some items raise or lower their own or other items' sell value (try to find the cursed doubloon!)

## A data-driven item system
The part I'm proudest of is the item system. Every item is a JSON file, which made it really quick to add new items and tweak numbers without touching any code. Here's the Flame Cannonball (trimmed slightly):

```json
{
	"name": "Flame Cannonball",
	"attributes": {
		"FlameAmount": [4, 8, 16, 30],
		"Multicast": [0, 0, 0, 0],
		"Custom0": [1, 1, 1, 2]
	},
	"effects": [
		"increase_multicast_by_custom0_on_activation",
		"flame_on_broadside",
		"reset_multicast_after_broadside"
	],
	"tags": ["Cannonball", "Pyro"]
}
```

Each attribute has four values, one for each quality tier, and `Multicast` is what the game calls MULTISHOT. Items don't contain any logic themselves: they list **effects**, and each effect is another small JSON file that pairs a *trigger* with an *action* (or applies an *aura*):

```json
{
	"desc": "On Broadside: Apply Burn",
	"trigger": "on_broadside",
	"action": "burn",
	"tags": ["Flame", "Broadside"],
	"requires": ["FlameAmount"]
}
```

The triggers, actions and auras are where the real code lives, and they're deliberately tiny GDScript classes:

```gdscript
class_name OnBroadsideTrigger extends BaseTrigger

func on_broadside(holder : Item) -> void:
	trigger.emit(holder)

func subscribe(holder : Item) -> void:
	holder.broadside.connect(on_broadside)

func unsubscribe(holder : Item) -> void:
	holder.broadside.disconnect(on_broadside)
```

```gdscript
class_name ChargeCannonballsAction
extends BaseAction

func do_action(holder : Item):
	var balls := holder.grid.get_items_with_tag(Enums.Tag.Cannonball)
	for to_charge in balls:
		to_charge.charge(holder.get_attribute(Enums.Attributes.ChargeAmount))
```

The problem is gluing these together: the JSON just has strings like `"on_broadside"` and `"Cannonball"`, but the game needs real classes and enums. GDScript doesn't give you much to work with here, so I wrote a small editor tool that generates the glue code for me. It walks the `triggers`, `actions` and `auras` folders, scans each script for its `class_name`, and writes out a factory:

```gdscript
func find_and_generate(directory : String, output_gd_script_name : String, name_of_class : String, name_of_base : String, table_name : String):
	var arr := []
	
	var gen_gdscript_file := FileAccess.open(GEN_DIRECTORY + "/{0}.gd".format([output_gd_script_name]), FileAccess.WRITE)
	var header := "#generated - do not edit this file directly\nclass_name {0}\n\nstatic func create(id : int) -> {1}:\n\tmatch(id):".format([name_of_class, name_of_base])
	var footer := "\n\treturn null"
	
	gen_gdscript_file.store_string(header)
	
	var tracked_classes := []

	var current_id = 1
	for file in DirAccess.get_files_at(directory):
		if not file.ends_with(".gd"):
			continue
		var full_path := directory + "/" + file
		var name := file.substr(0, file.length()-3)
		var c_name := find_class_name(full_path)
		if c_name in tracked_classes:
			push_error("Class name '", c_name, "' mapped to multiple files, did you forget to rename the class?")
			continue
		tracked_classes.push_back(c_name)
		gen_gdscript_file.store_string("\n\t\t{0}: return {1}.new()".format([current_id, c_name]))
		arr.append({"name" : name})
		current_id += 1
	
	gen_gdscript_file.store_string(footer)
	gen_gdscript_file.flush()
	gen_gdscript_file.close()
	
	var res := db.insert_rows(table_name, arr)
	if not res:
		push_error("Failed to insert into ", table_name, " -> ", db.error_message)
```

Which spits out something like this:

```gdscript
#generated - do not edit this file directly
class_name Triggers

static func create(id : int) -> BaseTrigger:
	match(id):
		1: return OnActivationTrigger.new()
		2: return OnBroadsideTrigger.new()
		3: return OnVictoryTrigger.new()
		4: return PostActivationTrigger.new()
		5: return OnPostBroadsideTrigger.new()
		6: return OnPreBroadsideTrigger.new()
	return null
```

The names also go into a SQLite database (using [Godot-Sqlite](https://github.com/2shady4u/godot-sqlite)), so when the effects are imported their `"trigger"` and `"action"` strings are resolved to those ids up front, rather than doing string lookups mid-battle. The same tool generates real GDScript enums for tags and attributes, along with a parse function for each so the JSON strings map straight onto them:

```gdscript
static func parse_tags(s : String) -> Tag:
	if s == "Common": return Tag.Common
	if s == "Rare": return Tag.Rare
	if s == "Epic": return Tag.Epic
	if s == "Legendary": return Tag.Legendary
	if s == "Weapon": return Tag.Weapon
	# [...]
```

It's a bit of a sledgehammer for a jam, but it paid for itself quickly. It also catches mistakes when the data is imported: if two scripts share a class name, or an item uses an effect without the attribute it `requires` (like Flame Cannonball needing a `FlameAmount`), it shouts at you before you ever hit play. There are currently 25 items built from 46 effects, using 6 triggers, 36 actions and 9 auras, and adding a new item is usually just a JSON file.

All of the code was written by hand: no AI was used to make the game.

## Fighting other players' builds
Every build you make is uploaded automatically, and other players end up fighting it. This is all done with [Talo](https://trytalo.com/), which I can't recommend enough. It's a great service, and I've used it since in other projects too, such as my unreleased factory game (which you might recognise as the thumbnail for AxEng on my [homepage](/)).

Talo doesn't have a "store a pirate ship" feature, but it does have leaderboards, and leaderboard entries can carry extra data. So each build is uploaded as a leaderboard entry, with the current timestamp as the score:

```gdscript
func upload_build() -> void:
	await Talo.leaderboards.add_entry(DB_TO_USE, Time.get_unix_time_from_system(), { 
		day = str(day),
		build = to_encoded_str()
	})
```

The highest scores are then the latest builds, so asking the leaderboard for its top entries (filtered to builds from the same day as you) gives you the freshest builds to fight. On top of that there's some randomness: each page of results only has a chance of being used before moving on to the next, and then a random build is picked from that page. That way you don't always fight the same handful of ships, and because new builds are always coming in, the meta keeps evolving and reacting to what people are playing. It's a really simple trick, but it works surprisingly well, and the community side came up a lot in the comments ("Some people have strong builds", as one player put it).

No personally identifiable information is sent apart from your IP address (it has to connect to a server, after all).

## What went wrong
I fell behind the art! John made assets for items that I just didn't get time to implement. Once again I overscoped: I had grand plans for what could be added, and some of those really should have been shut down earlier given the time constraints.

## Tech
Made in Godot 4.6.3, using the [Godot-Sqlite](https://github.com/2shady4u/godot-sqlite) and [Trauma Camera Shake](https://github.com/filipbasara/trauma-gd) addons. Nearly everything was made specifically for the jam, apart from a couple of fonts (Montserrat and PirataOne), a few sound effects and one explosion effect from [Tiny Swords](https://pixelfrog-assets.itch.io/tiny-swords).

## Post-Jam Thoughts
The scores weren't as high as last year, out of roughly 10,500 entries:

| Criteria   | Rank   | Score |
|------------|--------|-------|
| Enjoyment  | #1590  | 3.600 |
| Audio      | #2785  | 3.133 |
| Creativity | #3231  | 3.533 |
| Artwork    | #4019  | 3.200 |
| Narrative  | #4103  | 2.533 |

But there was a lot of positive feedback in the [comments](https://itch.io/jam/gmtk-jam-2026/rate/4809544), especially about playing against other people's builds and the depth of the item synergies. I'm really happy with the art and music (as always), and the systems I coded for this game in particular were a lot of fun to implement and play around with.

If I did it again, I'd spend more time with John and Joe at the start, scoping out exactly how we want the game to play and what it needs. That way I can focus on exactly what needs implementing, and throw away my silly ideas quickly!
