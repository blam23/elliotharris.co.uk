+++
title = 'GameJam Retrospective - GMTK 2025'
date = 2026-12-07T12:00:00Z
draft = true
description = 'In The Loop (About Aliens), our GMTK 2025 entry: a hand-drawn roguelike bullet hell where an alien keeps you in a time loop.'
tags = ['gamedev', 'godot', 'game-jam']
series = ['gamejam']
+++

![In The Loop (About Aliens)](cover.webp)

> A mysterious alien has reached out to you, it seems to have been trapped by the government in Area 51. It also seems to have the power to reverse time? Something strange is going on, and only you can get to the bottom of this mystery. Fight the government, find the aliens.. discover their dark secrets?

> **TODO (draft):** everything below is built from the itch.io page. Swap in your own story where marked, then remove `draft = true` from the front matter to publish.

# Overview

## Play it!
In The Loop (About Aliens) is available to play in your browser @ https://blambear.itch.io/gmtk-2025

## The team
Same three roles as the [previous GMTK jam](../gmtk-game-jam-2024/): programming by me, art by NeonNewt, and music by Joe Black.

> **TODO:** how the team worked this year, and anything you prepped beforehand.

## Theme & Ideas
The theme for GMTK 2025 was 'Loop'.

We leaned into it literally: the alien keeps resetting time, putting you in a time loop until you're able to free it.

> **TODO:** the ideas you went through before landing on this one.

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

Some cards are a gamble. **Double or Nothin** doubles the strength of your current power-ups, with a chance to fail and remove them instead.

![The Double or Nothin card, between Slippery Boots and Gloop's Minor Blessing](double-or-nothin.webp "Feeling lucky?")

Protip from the itch page: the SMG is very strong, so if you're struggling, make sure you give it a go!

![The player firing a spread of shots down a corridor at an agent](sniper.webp)

> **TODO:** the technical story. What went well, what broke, anything you learned about Godot since last year.

## Post-Jam Thoughts

> **TODO:** results, rankings and comments from the jam page, and what you'd do differently.
