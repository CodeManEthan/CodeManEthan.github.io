---
title: Docist
summary: "A self-hosted document toolkit: build one PDF packet from files of any kind, merge and convert documents and images, edit and split pages, OCR, watermarks and password protection, in browser tools and a REST API."
tech: [Python, Flask, JavaScript, Tesseract OCR]
status: public
repo: https://github.com/CodeManEthan/docist
demo: https://docist-production.up.railway.app
screenshot: /screenshots/docist.png
alt: "The Packet Builder with a generated contents page and four sample files in order (a Word agenda, a spreadsheet, a PDF sign-in sheet and a scanned flyer), and the outline and page-numbering options beside them."
headerImage: "/images/docist-hero.webp"
headerAlt: "The Packet Builder in a browser window beside the packet it builds: a contents page, a spring fair flyer and a community club's meeting agenda, fanned out over a packet.pdf card that reads 6 pages, numbered, bookmarked."
try:
  - "Open the live demo; no account needed. On Packet Builder, add a few files of any kind, press All pages, drag a page from one file into another, and build one PDF."
  - "On Merge, add a mix of PDFs, Word or Markdown files and images, then press Merge Files to get one PDF with page numbers."
  - "Open Page Tools, add a PDF, and click pages in its thumbnail grid to fill the page ranges box, then extract, rotate or split them."
group: selected
order: 5
kind: Open source
year: "2026"
---

## Overview

Docist is a self-hosted document toolkit that grew from one merge page into a set of browser tools and a versioned REST API: Packet Builder, Merge & Convert, Convert Files, Page Tools, Print Prep, Export, and Watermark & Security. Non-PDF inputs — Markdown, Word documents, spreadsheets, HTML, SVG, and common image formats — are converted automatically on the way in. Anyone can use the demo without an account, within a daily limit; an email account raises the limit and adds API keys.

## Highlights

- **Packet Builder** — files of any kind become one PDF: expand them into pages, drag pages from one file into another, and add a cover, section dividers, a linked contents page and bookmarks.
- **Page thumbnails throughout** — the Packet Builder can show every page of every file, every PDF in the merge list shows its first page, and Page Tools renders a clickable grid of the whole document that fills the page-range box for you.
- **Duplex-friendly merging** — automatic page numbering, bookmarks per source file, and blank-page insertion so every document starts on the front of a sheet.
- **OCR** — make scanned PDFs searchable via OCRmyPDF/Tesseract, or extract text straight from images.
- **Hardened for deployment** — CSRF protection, per-IP rate limiting, magic-byte content sniffing on uploads, traversal-proof downloads, and each tool's work in its own capped process.

## How it works

Converters (`anything → PDF`) and transforms (`anything → anything`) are auto-discovered modules — adding a format means dropping in one file, no registry to edit. When no direct transform exists, the registry pivots through PDF automatically, so `DOCX → PNG` works without anyone writing it.
