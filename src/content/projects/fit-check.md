---
title: Fit-Check
summary: "Tells a donor whether surplus medical equipment will work at a specific clinic: a model reads the device, and fifteen checks written in code judge it against the clinic's power, climate, supplies and import rules. Built at HackTN 2026, where it placed 6th of 37."
tech: [Python, FastAPI, SQLAlchemy, MySQL, OCI Generative AI]
status: public
repo: https://github.com/CodeManEthan/hacktn-fit-check
featured: true
order: 1
---

## Overview

Fit-Check is a two-sided platform for medical equipment donations. Clinics state their real conditions once: mains voltage and frequency, heat and humidity, outages a week, oxygen and water, whether anyone on site can repair equipment. Donors post what they hold. Every offer is screened against the receiving clinic before anyone books a container, and only what can actually work is ranked by distance.

Fit-Check was my idea. We were a team of four at HackTN 2026, and two of us built the app: Sakxam Shrestha built the first prototype, and I built the final version, the one that runs today.

## Highlights

- **The model researches, code judges** — a model names the device from a nameplate photo or pasted text and copies facts out of what the donor supplied. No model is called in the checks, so the same facts give the same verdict every time.
- **Code gates on every AI output** — extraction keeps a value only if it is printed in the source text, the handover card drops any line whose numbers aren't on the manual page it cites, and a translation that changes a number falls back to English.
- **A source on every fact** — nameplate, spec sheet, the IEC 60601-1 default, an FDA GUDID lookup, or unknown. A missing fact becomes a question, never a guess.
- **No blended score** — a "won't work" offer is set aside before distance counts. The rest rank by known verdicts, then the fewest add-ons that must ship alongside, then offers with a location, then distance.
- **Tested** — 994 tests (pytest), with fake model clients in place of the cloud models.

## How it works

The fifteen checks follow the WHO's checklist for medical device donations, IEC 60601-1 and Uganda's donated-equipment guidelines: supply frequency and voltage, operating temperature, humidity, grid reliability, medical oxygen, distilled water, compressed air, consumables, spare parts, age and manufacturer support, manual language, training and repair, import and registration, and shelf life on arrival. Each one returns pass, mitigable, needs info or fail. Any fail makes the verdict "won't work"; otherwise any needs info makes it "needs info"; otherwise any mitigable makes it "works if you also send" the add-ons; otherwise it works.

## Status

A hackathon prototype with demo data, deployed on an Oracle Cloud VM with MySQL HeatWave. The source is on GitHub.
