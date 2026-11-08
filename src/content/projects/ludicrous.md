---
title: Ludicrous
summary: "Card games at absurd scale: War with up to 1,000 players and Blackjack with up to 200 seats, simulated in seconds and played back in the browser with a scrubber, live table and charts. The command-line simulator has no player cap. Python engine with a Rust and WebAssembly core."
tech: [Python, Rust, WebAssembly, JavaScript, Canvas]
status: public
repo: https://github.com/CodeManEthan/ludicrous
demo: https://ludicrous-production-6bdb.up.railway.app
screenshot: /screenshots/ludicrous.png
alt: "A 1,000-player War game playing back: a chart of the current leaders' card counts over time, the card each player still in turned over, and a strip of the players already out."
try:
  - "The demo opens on Ludicrous War, 1,000 players simulated in your browser, and starts playing it back. Drag the scrubber or press Highlights, then press 1,000 × 1,000 to watch the engine work through the biggest War game the form allows."
  - "Press Blackjack strategy showdown. It runs every strategy in one batch and charts what each one wins or loses per hand. Basic strategy comes closest to break-even."
order: 2
---

## Overview

Ludicrous takes games meant for a kitchen table and expands them far beyond what could ever be played in real life: 1,000 players, 1,000 decks, a hundred million rounds, thousands of games in parallel. A Python engine with a Rust core simulates the entire game in seconds; the browser plays it back at any speed — scrub it like a video, step round by round, or jump to the eliminations.

## Highlights

- **Two games** — War (pure luck, up to 1,000 players) and Blackjack (up to 200 seats vs the dealer, S17, 3:2 blackjacks, doubling, pair splitting); the command-line simulator takes any number of players, given enough decks.
- **Pluggable strategies** — assign hit/stand policies per Blackjack seat and chart EV per hand by strategy over hundreds of thousands of hands; basic strategy validates at published EV.
- **Video-style playback** — play/pause, a speed control, a scrubber, single-round stepping, and "pause on eliminations", with real card faces and a card-count chart you can click to seek.
- **Batch statistics** — thousands of games in parallel across CPU cores; histograms of game lengths, wins by seat, and outlier games you can replay card by card from their seed.
- **Reproducible** — seeded RNG makes every game shareable as a URL; recordings export as JSON from the CLI and import in the browser.
- **Rust core** — War runs on a Rust core, compiled to WebAssembly in the browser and to a native binary for batches.
