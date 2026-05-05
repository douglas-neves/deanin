# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
pnpm dev          # Start local dev server (http://localhost:3000)
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

No test suite is configured.

## Architecture

Next.js 16 App Router + React 19 + Tailwind CSS 4 + TypeScript. Single-page landing site for **Deanin** (salon/clinic).

**Key split:** the landing page is split into two files by rendering boundary:
- `src/app/page.tsx` — Server Component, renders the full page markup
- `src/app/landing-interactions.tsx` — Client Component (`"use client"`), handles nav scroll state, scroll-reveal animations, and parallax

`src/app/layout.tsx` loads fonts (Cormorant Garamond + DM Sans) via `next/font` and wraps the app.  
`src/app/globals.css` holds design tokens and global styles for the landing.  
`public/assets/` contains SVG logos.

## CI/CD

Two GitHub Actions workflows deploy to Vercel:

| Trigger | Workflow | Environment |
|---|---|---|
| PR opened/updated → `main` | `preview-beta.yml` | **beta** (preview) — posts URL as PR comment |
| Push to `main` (merge) | `production.yml` | **prd** (production) |

Required GitHub secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (from `.vercel/project.json` after `vercel link`).
