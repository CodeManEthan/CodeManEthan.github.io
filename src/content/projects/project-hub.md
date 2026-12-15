---
title: Project Hub
summary: "A Flutter app that keeps work in a tree of projects, features and steps in a local SQLite database, with a schemaless metadata system scoped to each level."
tech: [Flutter, Dart, SQLite]
status: public
repo: https://github.com/CodeManEthan/project-hub
demo: https://codemanethan.github.io/project-hub/
screenshot: /screenshots/project-hub.png
alt: "The project list with three sample projects, each card showing its description, progress bar, status and priority."
try:
  - "The demo opens empty. There's no account: whatever you add stays in your browser."
  - "Press + at the bottom right to create a first project, then use the + on its card to add a SubProject under it."
  - "Open Hierarchy to see the tree, and edit an item to try its fields: Add More Fields opens the rest of the catalog."
group: more
order: 9
kind: Open source
year: "2025 to 2026"
---

## Overview

Project Hub organizes work as a four-level tree — Projects contain SubProjects, which contain Features, which contain Steps — and describes each item with exactly the fields it needs. Everything lives in a local SQLite database: no backend, no account, no network dependency. It runs as a desktop app and in the browser (sqlite compiled to wasm, persisted in IndexedDB).

## How it works

The heart of the app: each item carries a free-form metadata map serialized to a single JSON column, so adding a new kind of field never changes the database schema.

- **A curated field catalog** — typed, validated fields ship out of the box (deadline, priority, difficulty, progress, dependencies, and more).
- **Scope-based organization** — a field can be global or scoped to specific hierarchy levels: deadlines surface at the planning levels, hour estimates at the execution levels.
- **Three-tier field UI** — every field is Default (always visible), Starred (one tap away), or Available (collapsed until requested), so forms stay short without hiding anything.
- **Context-aware validation** — type checks plus cross-field warnings like "progress is 100% but status isn't Completed".

Strict adjacent-only hierarchy nesting enforced everywhere, comprehensive undo/redo with recovery, a test suite, and an atomic-phase development process: every phase does exactly one thing and leaves the app working.
