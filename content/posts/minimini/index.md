+++
title = 'minimini: shrinking agent context without calling a model'
date = 2026-12-19T13:00:00Z
short = 'minimini'
description = 'minimini is a fast, LLM-free compactor for agent conversation histories: deterministic rules shrink long sessions to a token target in milliseconds, keeping your local GPU for the model itself.'
tags = ['ai', 'rust', 'llm']
+++

![minimini](cover.png)

> Fast, LLM-free compaction of agent conversation histories. Give it a message list and a token target; it returns the same format, shrunk to fit, in milliseconds — and your GPU stays with the model.

# The problem

Long agent sessions eat context. Every tool call, every file read, every terminal dump piles onto the message list until you're back against the context ceiling, and the interesting decisions from an hour ago are competing with thousands of tokens of `ls` output.

The usual answers all have problems when you're running a local model:

- **LLM summarisation** spends a second GPU-heavy call on every compaction, and the summary is exactly as lossy as the model writing it. Details you needed later — exact error strings, file paths, what command already failed — are the first things a summary drops.
- **Naive truncation** (drop the oldest half) throws away tool calls whose results the model still needs, and it rewrites the front of the prompt constantly, so the llama.cpp prefix cache is worthless: every request re-processes everything.

So I wrote minimini: compaction as a deterministic program, not a model call.

# What it does

minimini is a CLI (with two Rust crates behind it) that takes an OpenAI-compatible chat message list — or a Pi `AgentMessage[]` — and a token target, and returns the same format, smaller. Unedited messages are copied byte-for-byte. No model calls, no telemetry, no network: it runs in single-digit milliseconds on a typical session.

The reduction is a ladder of stages, least lossy first, oldest-first, stopping as soon as the target is met:

| Stage | What it does |
|---|---|
| `normalize` | strip ANSI, resolve progress bars, collapse repeated lines (lossless) |
| `dedup` | stub results superseded by an identical later call |
| `thinking` | drop old reasoning blocks |
| `mask` | old tool results become stubs: size, first error, paths, exit codes |
| `truncate` | huge results become head + tail + error lines |
| `drop_oldest` | remove whole old steps |

The stages are grounded in the literature where it exists — observation masking (The Complexity Trap, SWE-agent), trajectory reduction (AgentDiet, TraceLite), amortized forgetting (OpenHands) — but the point of doing it with rules is that it's instant, reproducible, and cheap enough to run on every request.

A few invariants matter more than the compression ratio:

- User and system messages are never edited, and a tool call never loses its result.
- The most recent read of each file being worked on stays verbatim. Edit tools need exact text; masking the current file read made real edits fail.
- Stubs point at the saved copy when the tool kept one ("read it with offset/limit or grep it, do not re-run the command"). Without this, a stub that just says "re-read the file" can send a local model into a loop re-reading the same giant file — I watched Gemma 4 do exactly that.
- A deterministic note lists files read and modified, commands run, and how many shortened outputs had errors. Artifact tracking is what LLM summaries lose most often.

# Staying cache-friendly

The part I care about most for local inference is the default `stable` mode: the compacted prefix is **byte-identical between calls**. Compaction boundaries (a cutoff and a drop step) are reported on every call and passed back in on the next; they're reused while they fit, and when they must move, they jump to a low-water mark so they hold for a while. `--hold N` adds hysteresis so the boundaries don't shuffle on every request above the target.

This matters because hybrid and recurrent models (Qwen3-Next/Qwen4-style Mamba hybrids, for instance) can only resume from context checkpoints: any change to earlier history recomputes nearly the whole prompt, wherever the change is. With minimini you compact rarely and deeply instead. Token estimates are calibrated against the server's own `usage.prompt_tokens` (median per-request error 1.9% on a real Qwen session, at about 50× the speed of exact tokenization).

Two small tools came out of needing to verify this:

- `tools/tune.mjs` measures a model against any OpenAI-compatible endpoint — calibrating tokens, probing how much of the prompt a cache actually recomputes after an edit, and checking the model can name its own tools' arguments — and writes a tuned TOML profile.
- `tools/replay.mjs` replays recorded Pi sessions through the real extension under different settings and reports what the prompt cache would have paid. On two real Gemma 4 sessions (96 turns), the first settings re-processed 410k tokens; trigger/target hysteresis cut that to 348k, and a 64k window with trigger 0.85 / target 0.40 cut it to 99k.

# Integrations

The main one is a [Pi](https://pi.dev) extension that hooks the per-request `context` event — your saved session is never changed, only what gets sent to the model. There's also an experimental Bionic/LM Studio plugin, and the CLI works with anything that can shell out: `minimini compact --target 24000 < request.json`.

Throughput is roughly 100–200 MB/s single-threaded, peak memory about 3× the input.

# Try it

It's open source under MIT: [github.com/blam23/minimini](https://github.com/blam23/minimini), with docs at [blam23.github.io/minimini](https://blam23.github.io/minimini/). It's early — tested on synthetic sessions and real Pi sessions with a local Qwen model, and rough edges are expected. PRs welcome, especially profiles for other models.

If you run coding agents against a local model and watch the context counter climb, it's a cheap way to keep the session going without giving a single token of your history to a summarising model.