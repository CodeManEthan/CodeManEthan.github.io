---
title: Moxi
summary: "A harness for working with AI coding agents: the tooling that sits around Claude Code and Codex. Named agents message each other between turns, every past session is searchable, and a connector brings the agents and their notes into the Claude apps on web and phone."
tech: [Python, Linux, SQLite, MCP]
status: public
repo: https://github.com/CodeManEthan/moxi
screenshot: /screenshots/moxi.png
alt: "Moxi's card: the wordmark and its one-line description, the two commands that clone and set it up, and a grid of modules (comms, memory, launcher, rounds, connector, cache, usage, machines, secrets), each with a line on what it does."
group: selected
order: 1
kind: Open source · in development
year: "2026"
role: Creator · open source
---

## Overview

Moxi is a harness for running many AI coding-agent sessions as one system. Agent command-line tools such as Claude Code and Codex add little structure around a session, and Moxi adds some: agents have names, sessions message each other between turns, and a clock tracks when a session's prompt cache goes cold.

## Modules that plug together

Moxi is a set of modules. Each one is its own Python package with its own dependencies, and installing one brings only the modules it needs. One repository holds all of them. A few of them:

- `comms` delivers messages between agent sessions into their turns.
- `memory` keeps a keyword index of every harness's transcripts, so you can search any past session.
- `launcher` starts Claude Code and Codex sessions from presets, in the current terminal, headless or in a tmux slot.
- `connector` is an MCP server that brings the agents, and the tools other modules provide, into the Claude apps.
- `rounds` tracks a piece of work from design to landing, with the design, the verdicts on it, the rulings and the builds.
- `usage` shows how much of each plan window is used, how full a session's context is, and what the tokens cost.
- `publishing` keeps private text out of a public git repository and releases its packages.

## Working on it

To work on Moxi you need Linux, Python 3.12 or later and [uv](https://docs.astral.sh/uv/):

```sh
gh repo clone CodeManEthan/moxi
cd moxi
uv sync
uv run moxi-dev check
```

`uv sync` sets up one environment with every package installed from its directory, plus the contributor tools. `moxi-dev check` runs the checks a change must pass on the packages it touches. Module web pages are TypeScript, committed as built files, so installing or testing Moxi never needs Node.

Moxi is MIT licensed.
