+++
title = 'Janus: one-way directory sync, without the ceremony'
short = 'Janus'
date = 2016-10-20T12:00:00Z
description = 'Janus is a simple Windows tool that mirrors a source directory to a target one-way: new files copied, deleted files removed, with a tray icon and saved jobs.'
tags = ['windows', 'c#']
+++

![Janus](cover.png)

> A simple program to facilitate one-way synchronisation of directories. Give it a source and a target, and the target becomes a copy: new files copied across, removed files deleted there too.

# The problem

I wanted a directory mirror, not a sync engine. Back up to a USB drive, copy build output to a VM, keep a folder of exports in step with where it came from — one direction, no merge conflicts, no three-way state machines, no cloud. The tools that do one-way mirroring are either heavyweight (with a GUI the size of the directory tree it's syncing) or a command-line tool you configure once and forget. I wanted something that just sits there and keeps the target honest.

So I wrote Janus.

# What it does

You point Janus at a source directory and a target directory, and it copies any new files from the source to the target and deletes files from the target that have been removed from the source. Recursion is on by default — it's a mirror, not a one-level copy.

The current version is deliberately small:

- **Copy and delete mirroring**, with a retry on failure, because USB drives and network shares fail in interesting ways and a half-copied backup is worse than a late one.
- **Saved jobs** — jobs are stored and reloaded, so the mirror you set up on Monday is still there on Tuesday without you touching it.
- **A tray icon**, because the whole point is that it runs in the background and you forget about it.
- **Basic filtering**, arriving shortly: include/exclude patterns so the mirror only carries what you care about.

Under the hood it's a `FileSystemWatcher` on the source folder driving a queue of copy and delete operations, with a small data store behind the job settings and a growing pile of unit tests — the delete logic in particular is easy to get subtly wrong, and I'd rather find out in a test than in a lost file.

# Why bother

The sync tools I looked at either wanted to be a Dropbox replacement or were one-off scripts I couldn't trust with a directory I cared about. Janus does the boring half: it moves files from A to B, deletes the ones that shouldn't be at B, and gets out of the way. If it ever grows into filtering schedules and notifications, fine — but the mirror itself should stay this simple.

# Try it

It's on GitHub: [github.com/blam23/Janus](https://github.com/blam23/Janus) — C#, WPF, Windows, MIT. If you've ever wanted a directory to just *be* somewhere else, this is for you.