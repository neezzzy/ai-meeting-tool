# AI Meeting Intelligence Tool

<p align="left">
  <img src="docs/screenshots/hero.png" alt="App screenshot" width="900" />
</p>

## Overview

The **AI Meeting Intelligence Tool** is a portfolio-ready MVP that transforms raw meeting transcripts into structured, actionable insights — executive summaries, action items, decisions, risks, and follow-up questions — all within a single, clean React interface.

Built as a **frontend-only** application, it demonstrates rule-based text parsing for AI-assisted workflow tools without requiring any backend, API keys, or cloud services. This positions the developer as someone who builds **practical AI-assisted operations tools** rather than generic web apps.

## Problem Solved

After meetings, teams often leave without clear, captured follow-through. Transcripts pile up in Slack threads, Google Docs, and idle recordings. Keeping track of action items, decisions, and risks requires tedious manual review — time most teams don't have.

This tool gives a second life to meeting transcripts by instantly extracting structured insights from plain text. It is built to demonstrate how lightweight, deterministic parsing can deliver meaningful workflow value — a building block for future AI integrations.

## Features

- **Large transcript input** — paste any plain-text meeting transcript
- **"Load Sample" button** — instantly fill the textarea with a demo transcript to showcase parsing without typing
- **"Analyze Meeting" button** — trigger keyword-based rule extraction
- **Structured output sections:**
  - Executive Summary
  - Action Items
  - Decisions Made
  - Risks & Issues
  - Follow-Up Questions
- **Markdown export** — download results as a timestamped `.md` file
- **Responsive layout** — works on desktop and mobile
- **Accessible controls** — `aria-label`, `aria-busy`, `aria-live`, focus rings, skip link
- **Skeleton / loading state** — feedback during analysis
- **Deterministic fallback messages** — graceful handling when no items are detected

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Icons | lucide-react |
| Runtime | Browser only — no backend, no API calls |

## How to Run

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Typecheck (compiler only, no emit)
npm run typecheck

# Build for production
npm run build
```

After `npm run dev`, open the URL printed in the terminal (typically `http://localhost:5173`).

## Screenshots

> Place screenshots in `docs/screenshots/` and update the links below.

| Screen | Description |
|---|---|
| `docs/screenshots/hero.png` | Loading state with sample transcript |
| `docs/screenshots/analysis.png` | Full analysis output with all five sections |
| `docs/screenshots/mobile.png` | Responsive layout on a narrow viewport |

## How Parsing Works

The current MVP uses **keyword-matching only** (not LLM):

| Category | Keywords matched |
|---|---|
| Action items | `need to`, `will`, `follow up`, `assign`, `complete`, `should`, `must`, `todo`, `take care of` |
| Decisions | `decided`, `approved`, `agreed`, `confirmed`, `resolved`, `settled` |
| Risks / Issues | `problem`, `concern`, `delay`, `blocked`, `unclear`, `risk`, `issue`, `challenge`, `obstacle`, `missing`, `overdue` |
| Follow-up questions | Lines ending in `?` |

The **executive summary** is generated from the first ~20 % of sentences in the transcript. The markdown export includes a timestamped filename for easy file management.

## Project Structure

```
ai-meeting-tool/
├── src/
│   ├── components/
│   │   ├── TranscriptInput.tsx
│   │   ├── AnalysisResults.tsx
│   │   ├── SampleTranscriptButton.tsx
│   │   └── MarkdownExportButton.tsx
│   ├── utils/
│   │   ├── parseMeetingTranscript.ts
│   │   └── markdownExport.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── package.json
└── README.md
```

## Future Improvements

- [ ] **Replace keyword matching with an AI backend** (e.g., OpenAI / Claude API) once backend infrastructure is in place
- [ ] **Authentication** — save transcript history per user
- [ ] **Drag-and-drop transcript upload** — support `.txt`, `.srt`, `.vtt`, `.pdf`
- [ ] **Confidence scores** per extracted item
- [ ] **Multi-language transcript support**
- [ ] **Mock annual recurring revenue (ARR) calculator UI** — pair with this tool for sales meet pre-reads
- [ ] **Share link** — generate a public URL for a given analysis
- [ ] **Dark mode toggle**
- [ ] **E2E tests** with Playwright

## License

ISC

---

*Built to demonstrate practical frontend architecture for AI-assisted workflow products. No LLM calls. No backend. 100 % deterministic, browser-only parsing.*
