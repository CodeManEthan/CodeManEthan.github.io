---
title: Check-in kiosk
summary: "Tablet sign-in for a volunteer-run Nashville food bank, built to replace paper sheets, with hours by month and year for grant reports. I led the team that built it and I maintain it."
tech: [React, TypeScript, Google Apps Script, Google Sheets]
status: private
screenshot: /screenshots/check-in-kiosk.png
alt: "The kiosk's sign-in screen: a name search box over the greeting Hey there, neighbor!, a Checked in panel with one volunteer's name, and an illustrated Nashville skyline along the bottom."
group: selected
order: 2
kind: Hack for the Community 2026
year: "2026"
role: Team lead · maintainer
---

## Overview

The food bank's volunteers signed paper sheets that someone typed up later, so it could not credit hours to each volunteer or report them to grantmakers. A team at Hack for the Community 2026 built the kiosk to replace the sheets. It runs on a tablet in the volunteer break room and writes to a Google Sheet the food bank owns.

## What a volunteer does

A volunteer types their name into one search box, taps it, and signs in or out. The search ignores accents, apostrophes, periods, hyphens and capitals, so `jose` finds José and `obrien` finds O'Brien. Two volunteers who share a name confirm the last four digits of their phone.

## Where the hours go

A Google Apps Script web app writes each shift as one row in that sheet. Names come from the volunteer list the food bank already keeps, and the kiosk never writes to that list. An Hours tab and a report break the time down by month and year for grant reports.

## Saves that survive a sleeping tablet

A tap shows its result at once and the save runs behind it. Unsent saves wait in the tablet's own storage, so they survive a reload or the tablet going to sleep, and a save sent twice still writes one row. A nightly job closes any shift nobody checked out of and flags it for staff.

## Source

The repository belongs to the food bank's GitHub organisation, so the source is private.
