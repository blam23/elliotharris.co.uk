+++
title = 'QuickVolumeBar: per-app volume at a glance'
short = 'QuickVolumeBar'
date = 2020-03-19T12:00:00Z
description = 'QuickVolumeBar is a tiny Windows utility that lists every application currently making sound, with a volume bar for each — set per-app or global volume from one window.'
tags = ['windows', 'c#']
+++

![QuickVolumeBar](cover.png)

> Quickly change volume for Windows overall or for specific applications. One window, a bar per app, no digging through Settings.

# The problem

Windows does have per-app volume control, if you enjoy hunting for it: right-click the speaker icon, open the volume mixer (or Settings → System → Sound → App volume and device preferences, depending on which version of the OS you're on), scroll a list of processes with truncated names, find the app you mean, and drag its slider. For a setting you touch every few minutes, it's absurdly slow. And when someone in a call is too quiet, you want to know *which app is even making sound* before you start hunting.

# What it does

QuickVolumeBar is a small WPF utility that keeps a window open with one row per application that currently has an active audio session: the app's name and icon, and a volume slider you can drag right there. Dragging a row sets that app's volume; the global master volume sits at the top. It refreshes as apps start and stop playing, so the list is always "what's making noise right now".

The name is honest: it's a volume bar, quickly. It's one window, it does one job.

# How it works

The interesting part is that Windows' per-app audio isn't exposed through any friendly high-level API — it lives in the Core Audio COM interfaces, and .NET has no wrappers for them. So the whole thing is hand-rolled COM interop (about a thousand lines, no third-party audio libraries):

- `IMMDeviceEnumerator` walks the active playback **and capture** endpoints. The capture flow matters more than it sounds: Discord's communication sessions can live on a different default device than its playback sessions, and enumerating only render endpoints made Discord invisible.
- `IAudioSessionManager2` and `IAudioSessionControl2` enumerate sessions per endpoint, giving process IDs, volumes, mute states and peak levels.
- Session metadata (display name, icon path, grouping parameter) comes from the session itself, falling back to the process — which is how you get "Discord" instead of a bare `pid 4312`.
- Master volume uses the endpoint volume interface, and per-process volume goes through the session control.

The UI is a transparent, borderless WPF window (with acrylic material as of a 2026 revisit) that refreshes on a timer, and volume changes can also be driven from the keyboard via registered Win32 hotkeys.

# A long life for a small tool

QuickVolumeBar was written in March 2020 — a weekend-sized utility for a weekend-sized annoyance, and the kind of thing you'd expect to be forgotten. It has instead been quietly revived every few years by whatever audio annoyance was current: exception handling for invalid PIDs in 2023, global volume control in 2025, acrylic and a Discord diagnostics window (which processes are actually doing voice, and on which device) in 2026. Small tools have funny half-lives.

# Try it

It's on GitHub: [github.com/blam23/QuickVolumeBar](https://github.com/blam23/QuickVolumeBar) — .NET Framework, WPF, Windows only. If you've ever lost thirty seconds to the volume mixer mid-call, it's for you.