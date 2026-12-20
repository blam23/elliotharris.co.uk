+++
title = 'QuickVolumeBar: per-app volume at a glance'
short = 'QuickVolumeBar'
date = 2020-03-19T12:00:00Z
description = 'QuickVolumeBar is a tiny Windows utility that lists every application currently making sound, with a volume bar for each, letting you set per-app or global volume from one window.'
tags = ['windows', 'c#']
+++

![QuickVolumeBar](cover.png)

> Quickly change volume for Windows overall or for specific applications. Just one window with a slider per app, so you don't have to dig through Settings.

## Overview

Windows does have per-app volume control if you feel like hunting for it: right-click the speaker icon, open the volume mixer (or Settings → System → Sound → App volume and device preferences, depending on your version of Windows), scroll a list of truncated process names, find the app you want, and drag its slider. For something you touch every few minutes, that's way too slow. And when someone in a call is too quiet, it helps to immediately see *which app is making sound* before you start digging.

QuickVolumeBar is a small WPF utility that keeps a window open with one row per application that currently has an active audio session: the app's name, its icon, and a volume slider you can drag right there. Dragging a row changes that app's volume, and the master volume sits at the top. The list refreshes as apps start and stop playing, so it always shows what's actually making noise.

## How it works

Windows' per-app audio isn't exposed through any friendly high-level API. It lives in the Core Audio COM interfaces, and .NET doesn't ship wrappers for them, so the whole thing uses hand-rolled COM interop (about a thousand lines, no third-party audio libraries):

- `IMMDeviceEnumerator` walks both the active playback **and capture** endpoints. Checking capture endpoints turned out to be really important: Discord's communication sessions can live on a different default device than its playback sessions, so only checking render endpoints made Discord disappear.
- `IAudioSessionManager2` and `IAudioSessionControl2` list sessions per endpoint, giving access to process IDs, volumes, mute states, and peak levels.
- Session metadata (display name, icon path, grouping parameter) comes from the session itself with a fallback to the process, which is how you get "Discord" instead of `pid 4312`.
- Master volume goes through the endpoint volume interface, and per-process volume goes through the session control.

The UI is a transparent, borderless WPF window (updated with acrylic material in a 2026 revisit) that refreshes on a timer. You can also control volume from the keyboard via registered Win32 hotkeys.

## Updates over the years

I originally wrote QuickVolumeBar in March 2020 as a quick weekend utility for a minor annoyance, fully expecting to forget about it. Instead I've come back to it every couple of years whenever something broke or annoyed me again: exception handling for invalid PIDs in 2023, global volume control in 2025, and acrylic plus a Discord diagnostics window (showing which processes are doing voice and on which device) in 2026.

## Source

It's on GitHub at [github.com/blam23/QuickVolumeBar](https://github.com/blam23/QuickVolumeBar) (.NET Framework, WPF, Windows only).