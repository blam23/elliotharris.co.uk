+++
title = 'Janus: one-way directory sync, without the ceremony'
short = 'Janus'
date = 2016-10-20T12:00:00Z
description = 'Janus is a simple Windows tool that mirrors a source directory to a target one-way: new files copied, deleted files removed, with a tray icon and saved jobs.'
tags = ['windows', 'c#']
+++

![Janus](cover.png)

> A simple program to facilitate one-way synchronisation of directories. Give it a source and a target, and the target becomes a copy: new files copied across, removed files deleted there too.

## Motivation

I just wanted a directory mirror. Something to back up to a USB drive, copy build output to a VM, or keep a folder of exports up to date in one direction without merge conflicts, state machines, or cloud accounts. Most tools I found were either heavyweight apps with way too much UI, or command-line scripts you set up once and forget about. I wanted something lightweight that runs in the background and keeps the target directory matching the source.

## Features

You pick a source folder and a target folder, and Janus copies over any new files and removes anything from the target that no longer exists in the source. It recurses through subfolders by default since it's meant to mirror the whole tree.

Right now it's pretty minimal:

- Copy and delete mirroring with a retry on failure (USB drives and network shares fail in weird ways, and a half-copied backup isn't much use).
- Saved jobs that reload automatically, so whatever mirror you configured stays there after a restart.
- A tray icon so it can sit out of the way in the background.
- Basic include/exclude filtering, planned next so you can skip files you don't care about.

Under the hood, a `FileSystemWatcher` on the source folder feeds a queue of copy and delete operations. Job settings sit in a small local store, and I've been adding unit tests as I go (the delete logic is especially easy to get subtly wrong, and I'd rather catch that in a test than lose a file).

## Why keep it small

Most sync tools I looked at either tried to replace Dropbox or were quick scripts I didn't really trust with folders I cared about. Janus just handles the boring part: move files from A to B and clean up the ones that shouldn't be at B anymore. Maybe it'll get scheduling or notifications later, though I'd like the core mirroring to stay simple.

## Source

It's on GitHub at [github.com/blam23/Janus](https://github.com/blam23/Janus) (C#, WPF, Windows, MIT).