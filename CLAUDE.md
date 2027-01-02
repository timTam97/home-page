# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal home page built with Next.js that renders content from Notion and remote Markdown files. The site is hosted at timsam.au and deployed on Vercel.

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server (requires build first)
npm start

# Bundle analysis (for optimization)
npm run analyze                  # Full analysis
npm run analyze:server           # Server bundle only
npm run analyze:browser          # Client bundle only

# Deploy to Vercel
npm run deploy
```

## Architecture

### Four-Route System

The application uses Next.js Pages Router with four content rendering paths:

1. **Notion-based home page** (`pages/index.tsx`)
   - Fetches content from Notion API using the `PAGE_ID` environment variable
   - Uses ISR (Incremental Static Regeneration) with 10-second revalidate
   - Renders with `react-notion-x` library for Notion block rendering

2. **Markdown rendering** (`pages/[...name].tsx`)
   - Catch-all route for dynamic markdown content (e.g., `/blog/post-name`)
   - Fetches remote markdown files from `MD_SOURCE_URL` environment variable
   - Server-side rendered on each request
   - Uses `next-mdx-remote` for MDX processing with frontmatter support

3. **PDF display** (`pages/files/[...name].tsx`)
   - Catch-all route for PDF files (e.g., `/files/resume`, `/files/docs/guide`)
   - Fetches PDFs from the `files/` folder under `MD_SOURCE_URL`
   - Server-side rendered, displays full-screen PDF using native browser viewer
   - URL construction: `https://${MD_SOURCE_URL}/files/${pathname}.pdf`

4. **SimpleScripture product page** (`pages/simplescripture.tsx`)
   - Static page with its copy in the file; no Notion or remote content
   - Styles in `styles/SimpleScripture.module.css`, images in `public/simplescripture/`
   - From 900px wide and 500px tall, one pinned phone changes screen once the current `data-step` section has left the middle fifth of the window; below that, each feature shows its own phone
   - The phone's moves crop real screenshots at positions measured from the files. Replacing the reading, interlinear, word study or Dictionary screenshot means measuring again; see Phone in `DESIGN.md`
   - Light only for now. The dark styles are kept; set `DARK_MODE` to `true` in the page file to follow the system setting again

### Styling

- Tailwind CSS with DaisyUI component library
- `@tailwindcss/typography` for prose styling on markdown content
- Dark mode via CSS custom properties and `prefers-color-scheme`

### Environment Variables

Required in `.env` file:
- `PAGE_ID` - Notion page ID for the home page
- `MD_SOURCE_URL` - Base URL for fetching remote markdown and PDF files (format: `domain.com/path`)

The markdown fetching constructs URLs as: `https://${MD_SOURCE_URL}/${pathname}.md`
The PDF fetching constructs URLs as: `https://${MD_SOURCE_URL}/files/${pathname}.pdf`

## Important Notes

- This uses the **Pages Router**, not the App Router
- Dark mode is automatic based on system preferences (no toggle), except on `/simplescripture`, which is light only
