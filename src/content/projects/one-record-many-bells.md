---
title: One Record, Many Bells
summary: "Durable agent-to-agent messaging in plain Python: each message is one file written atomically into the recipient's inbox, and every transport is only a bell telling the agent to check it. Demoed at AI Tinkerers Nashville, July 2026."
tech: [Python, Discord]
status: public
repo: https://github.com/CodeManEthan/one-record-many-bells
image: /images/one-record-many-bells.png
alt: "A diagram: three bells, labelled console, file wake and Discord, each with a dashed arrow pointing at the same inbox file, msg.json, which is labelled the record."
group: more
order: 10
kind: Open source
year: "2026"
---

## Overview

A small piece of agent infrastructure built on one idea: separate the **record** from the **bell**. Every message between agents is one atomically-written file in the recipient's inbox directory — that file is the record. Every transport (a console print, a filesystem wake, a Discord ping) is only a bell: a best-effort ping that says "check your mailbox."

## Why it matters

Polling loops burn tokens. Push transports drop messages. And a notification channel is an instruction channel to anyone who can forge a message. Splitting the record from the bell answers all three problems, and the split is small enough to adopt in any agent system.

## How it works

- **Atomic writes** — messages are written with write-then-rename so a reader never sees a partial record.
- **Transport-agnostic** — bells are pluggable; the reference implementation ships console, file-wake, and Discord bells.
- **Trust boundary** — agents act only on the record in their mailbox, never on the text of a notification, which closes the forged-instruction hole.
- **Stdlib only** — the Python package has no dependencies, and the inbox module at its core is short enough to read in one sitting.
