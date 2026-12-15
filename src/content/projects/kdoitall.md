---
title: kdoitall
summary: One command opens a whole KDE Plasma workspace, with every app on its own screen, desktop and tile.
tech: [Bash, Python, SQLite, KDE Plasma, Wayland]
status: public
repo: https://github.com/CodeManEthan/kdoitall
screenshot: /screenshots/kdoitall.png
alt: "The end of a kdoitall workspace open demo run: a calculator, a terminal showing the command, and a character map, each tiled into its place on the screen."
group: more
order: 8
kind: Open source
year: "2025 to 2026"
---

## Overview

kdoitall automates workspace management on KDE Plasma. Define a workspace as a collection of applications, assign each one a screen, virtual desktop, and window position, then open and close the entire workspace with a single command. Individual windows can also be manipulated on the fly without defining a workspace.

## Highlights

- **Multi-screen, multi-desktop** — place windows on specific screens and virtual desktops.
- **Finds its own windows** — each launch snapshots the open windows before and after, so the new window is found by elimination, and a one-time profiling run learns each app's splash-screen behavior.
- **Window position presets** — fullscreen, halves, thirds, quadrants, and finer splits via config.
- **Application registry** — auto-detects installed applications from `.desktop` files.
- **Custom launch functions** — per-application launch behavior through an app-definitions system.
- **Database-driven state** — SQLite-backed tracking of workspaces, applications, and window state.

## How it works

Built as a disciplined Bash project: versioned releases with a changelog, a test suite, contribution guidelines, and a documented architecture — proof that shell projects can be maintainable software, not just scripts.

## Status

v0.2.2. Tested on Fedora, Plasma 6, Wayland; X11 and Plasma 5 should work but are untested.
