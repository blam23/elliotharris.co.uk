+++
title = 'GameJam Retrospective - GMTK 2026'
date = 2026-12-07T12:30:00Z
draft = true
description = 'Broadside, our GMTK 2026 entry: a pirate-ship auto-battler where you fight other players’ uploaded builds.'
tags = ['gamedev', 'godot', 'game-jam']
series = ['gamejam']
+++

![Broadside title screen](title.webp)

> A boat-based auto-battler where you wait for the ships to collide to decide who will win! Builds you make are automatically uploaded and other people will get to fight your build!

> **TODO (draft):** everything below is built from the itch.io page. Swap in your own story where marked, then remove `draft = true` from the front matter to publish.

# Overview

## Play it!
Broadside is available to play in your browser (or download for Windows) @ https://blambear.itch.io/broadside-gmtk-2026

## The team
I made Broadside with NeonNewt, who I've now done four GMTK jams with (see [2023](../gmtk-game-jam-2023/) and [2024](../gmtk-game-jam-2024/)).

> **TODO:** who did what this year.

## Theme & Ideas

> **TODO:** the GMTK 2026 theme, and how you got from it to a pirate auto-battler.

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

## Fighting other players' builds
Every build you make is uploaded automatically, and other players end up fighting it. Builds are shared using [Talo](https://trytalo.com/), and no personally identifiable information is sent apart from your IP address (it has to connect to a server, after all).

> **TODO:** how the build sharing works under the hood, and how matchmaking picks an opponent.

## Tech
Made in Godot 4.6.3, using the [Godot-Sqlite](https://github.com/2shady4u/godot-sqlite) and [Trauma Camera Shake](https://github.com/filipbasara/trauma-gd) addons. Nearly everything was made specifically for the jam, apart from a couple of fonts (Montserrat and PirataOne), a few sound effects and one explosion effect from [Tiny Swords](https://pixelfrog-assets.itch.io/tiny-swords).

> **TODO:** the technical story. What went well, what broke.

## Post-Jam Thoughts

> **TODO:** results, rankings and comments from the jam page, and what you'd do differently.
