---
title: Fit-Check
summary: "Tells a donor whether surplus medical equipment will work at a specific clinic. A model reads the device, and checks written in code judge it against the clinic's power, climate, supplies and import rules."
tech: [Python, FastAPI, OCI Generative AI, MySQL]
status: public
repo: https://github.com/CodeManEthan/hacktn-fit-check
demo: https://fitcheck.care
screenshot: /screenshots/fit-check.png
alt: "Fit-Check's worked example: a DeVilbiss 525KS that can ship to the Ugandan clinic if a voltage stabilizer goes with it, and a 525DS marked Do not ship because it is rated for 60 Hz and the clinic's grid is 50 Hz."
try:
  - "Open the live demo and press See a worked example. A district hospital in Uganda needs an oxygen concentrator, and the page screens every donated one against its power, climate and supplies."
  - "Compare the verdicts: one can ship if a voltage stabilizer goes with it, one is built for the wrong grid frequency, and one needs answers first. Open the DeVilbiss 525KS to see each check's finding, the fix and where the fact came from."
  - "On that page, press Generate handover packet. The packet has a quick start and care schedule from the maker's manual, each line citing its page, and the paperwork Uganda asks for."
group: selected
order: 3
kind: Hackathon
year: "2026"
role: "My idea · built the final version"
note: "Placed in the top six at HackTN 2026"
---

## Overview

Fit-Check is a two-sided platform for medical equipment donations. Clinics state their real conditions once: mains voltage and frequency, heat and humidity, outages a week, oxygen and water, whether anyone on site can repair equipment. Donors post what they hold. Every offer is screened against the receiving clinic before anyone books a container, and only what can actually work is ranked by distance.

Fit-Check was my idea. We were a team of four at HackTN 2026, and two of us built the app: Sakxam Shrestha built the first prototype, and I built the final version, the one that runs today.

## Highlights

- **The model researches, code judges** — a model names the device from a nameplate photo or pasted text and copies facts out of what the donor supplied. No model is called in the checks, so the same facts give the same verdict every time.
- **Code gates on every AI output** — extraction keeps a value only if it is printed in the source text, the handover card drops any line whose numbers aren't on the manual page it cites, and a translation that changes a number falls back to English.
- **A source on every fact** — nameplate, spec sheet, the IEC 60601-1 default, an FDA GUDID lookup, or unknown. A missing fact becomes a question, never a guess.
- **No blended score** — a "won't work" offer is set aside before distance counts. The rest rank by known verdicts, then the fewest add-ons that must ship alongside, then offers with a location, then distance.
- **Tested** — a pytest suite, with fake model clients in place of the cloud models.

## How it works

The checks follow the WHO's checklist for medical device donations, IEC 60601-1 and Uganda's donated-equipment guidelines: supply frequency and voltage, operating temperature, humidity, grid reliability, medical oxygen, distilled water, compressed air, consumables, spare parts, age and manufacturer support, manual language, training and repair, import and registration, and shelf life on arrival. Each one returns pass, mitigable, needs info or fail. Any fail makes the verdict "won't work"; otherwise any needs info makes it "needs info"; otherwise any mitigable makes it "works if you also send" the add-ons; otherwise it works.

## Status

A hackathon prototype with demo data, deployed on an Oracle Cloud VM with MySQL HeatWave. The source is on GitHub.
