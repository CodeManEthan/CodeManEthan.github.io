---
title: Finance Tracker
summary: "A personal finance app: budgets with keyword auto-categorization, a scheduler for recurring transactions, analysis charts that drill down to the transactions behind them, and PDF and Excel reports. Flask API, React and TypeScript, PostgreSQL."
tech: [Python, Flask, SQLAlchemy, React, TypeScript, PostgreSQL, Docker]
status: private
demo: https://finance-tracker-production-a51c.up.railway.app
screenshot: /screenshots/finance-tracker.png
alt: "The demo account's dashboard for July 2026: income, expenses, savings and balance totals, a budget table by category, and donut charts of where the money came from and went."
try:
  - "Open the live demo. The login page shows the shared demo credentials (username demo): press Fill demo credentials, then sign in. The demo data resets nightly, so change anything you like."
  - "Open Analysis, go to the Where It Goes tab, and click a slice of the pie or a row of the table to see the transactions behind it."
  - "In Settings, open the Reports tab and download a month's summary as a PDF, or its transactions as an Excel file."
featured: true
order: 3
---

## Overview

A full-stack personal finance application for tracking accounts, transactions, and spending over time. The backend is a Flask API built on SQLAlchemy Core; the frontend is React with TypeScript. The whole stack runs locally with Docker Compose or deploys as separate services.

## Highlights

- **Clean API boundary** — the Flask backend exposes a JSON API consumed by the React app, so either side can evolve independently.
- **Environment-driven config** — development, testing, and production configs selected by environment variables, with SQLite for local development and a production database in deployment.
- **Tested** — 2,041 backend tests (pytest) and 1,139 frontend tests (Vitest), plus 186 end-to-end tests that drive the app in a browser (Playwright).
- **Containerized** — one `docker compose up` brings up the full stack.

## Status

The source is private since it evolved alongside my real financial data, but the live demo above runs the full stack — Flask API, React frontend, and Postgres — and I'm happy to walk through the code on request.
