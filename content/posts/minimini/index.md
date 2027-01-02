+++
title = 'minimini: shrinking agent context without calling a model'
date = 2026-12-19T13:00:00Z
short = 'minimini'
description = 'minimini is a fast, LLM-free compactor for agent conversation histories: deterministic rules shrink long sessions to a token target in milliseconds, keeping your local GPU for the model itself.'
tags = ['ai', 'rust', 'llm']
+++

![minimini](cover.png)

> Fast, LLM-free compaction of agent conversation histories. Give it a message list and a token target and it returns the same format, shrunk to fit in milliseconds, leaving your GPU free for the main model.

## Background

Long agent sessions eat context fast. Tool calls and terminal dumps keep piling onto the message list until you hit the context ceiling, and the useful decisions from an hour ago end up fighting thousands of tokens of `ls` output and old file reads.

When you're running a local model, the usual ways of dealing with this both have downsides:

- **LLM summarisation** means another GPU-heavy call every time you compact, and you're stuck with whatever the summarising model decides to drop. Usually the first things to disappear are exact error strings and file paths, along with which command already failed.
- **Naive truncation** (just dropping the oldest half) cuts off tool calls whose results the model still needs. It also keeps rewriting the start of the prompt, which ruins the llama.cpp prefix cache so every request has to re-process everything.

I wrote minimini to do compaction with deterministic rules instead of calling another model.

## How it works

minimini is a CLI backed by two Rust crates. It takes an OpenAI-compatible chat message list (or a Pi `AgentMessage[]`) plus a token target, and outputs the same format made smaller. Messages it doesn't touch are copied byte-for-byte. It runs offline with no model calls or telemetry, and a typical session compacts in a few milliseconds.

It applies stages in order from least lossy to most lossy, oldest-first, stopping once it hits the target:

| Stage | What it does |
|---|---|
| `normalize` | strip ANSI, resolve progress bars, collapse repeated lines (lossless) |
| `dedup` | stub results superseded by an identical later call |
| `thinking` | drop old reasoning blocks |
| `mask` | old tool results become stubs: size, first error, paths, exit codes |
| `truncate` | huge results become head + tail + error lines |
| `drop_oldest` | remove whole old steps |

The stages are based on ideas from existing research where there is any, such as observation masking (The Complexity Trap, SWE-agent), trajectory reduction (AgentDiet, TraceLite), and amortized forgetting (OpenHands). Doing it with plain rules keeps compaction deterministic and fast enough to run on every request.

A few invariants ended up being more important than the raw compression ratio:

- User and system messages are never edited, and a tool call never loses its result.
- The most recent read of each file being worked on stays verbatim. Edit tools need exact text, and masking the current file read caused real edits to fail.
- Stubs point at the saved copy when the tool kept one ("read it with offset/limit or grep it, do not re-run the command"). Without that, a stub saying "re-read the file" can send a local model into a loop re-reading the same huge file. I watched Gemma 4 do exactly that.
- A deterministic note lists which files were read or modified, which commands ran, and how many shortened outputs had errors, since artifact tracking is usually what LLM summaries lose first.

## Keeping the prompt cache happy

For local inference, the part I care about most is the default `stable` mode, which keeps the compacted prefix **byte-identical between calls**. Compaction boundaries (a cutoff and a drop step) are returned on every call and passed back in on the next. They get reused while they still fit, and when they have to move they jump to a low-water mark so they stay put for a while. `--hold N` adds hysteresis so the boundaries aren't shifting every single request once you're near the target.

That helps a lot with hybrid and recurrent models (like Qwen3-Next/Qwen4-style Mamba hybrids), which can only resume from context checkpoints. Any edit earlier in the history forces nearly the whole prompt to be recomputed, so it's much better to compact rarely and deeply. Token estimates are calibrated against the server's own `usage.prompt_tokens` (1.9% median per-request error on a real Qwen session, at roughly 50× the speed of exact tokenization).

I also ended up writing two small scripts to verify this:

- `tools/tune.mjs` measures a model against any OpenAI-compatible endpoint (calibrating tokens, checking how much of the prompt gets recomputed after an edit, and checking the model can name its own tools' arguments) and writes out a tuned TOML profile.
- `tools/replay.mjs` replays recorded Pi sessions through the real extension with different settings and reports what the prompt cache would have cost. On two real Gemma 4 sessions (96 turns), the initial settings re-processed 410k tokens. Trigger/target hysteresis brought that down to 348k, and a 64k window with trigger 0.85 / target 0.40 cut it to 99k.

## Integrations

The main integration is a [Pi](https://pi.dev) extension that hooks the per-request `context` event, so your saved session stays untouched and only what gets sent to the model changes. There's also an experimental Bionic/LM Studio plugin, and the CLI works with anything that can shell out: `minimini compact --target 24000 < request.json`.

Throughput sits around 100–200 MB/s single-threaded, with peak memory around 3× the input size.

## Source & docs

It's open source under MIT at [github.com/blam23/minimini](https://github.com/blam23/minimini), with docs at [blam23.github.io/minimini](https://blam23.github.io/minimini/). It's still early (tested on synthetic sessions and real Pi sessions with a local Qwen model), so expect some rough edges. PRs are welcome, especially profiles for other models.

If you run coding agents locally and keep bumping into the context limit, this is a simple way to keep a session going without burning GPU time on a summarising model.