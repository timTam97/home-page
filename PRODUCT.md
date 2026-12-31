# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who want to know who Tim is and look them up at timsam.au. The home page serves them as an unofficial resume; the blog serves people reading the articles.

Open decision: which visitor comes first (recruiters, peers, or work contacts) has not been set.

## Product Purpose

timsam.au is Tim's personal site. A visit succeeds when the visitor leaves knowing who Tim is: their background, what they do, and what they have made.

- **Home page:** an unofficial resume with links, side projects, work experience, skills, hackathons and education.
- **Blog:** mainly text articles, loaded dynamically.
- **SimpleScripture page** (`/simplescripture`): a product page for Tim's iOS app. It is for people who read the Bible, its main point is that the app is simple and works offline, and it succeeds when they go to the App Store. It describes version 1.2.0. It is light only for now, by Tim's choice; its dark version is kept in the code, turned off.

## Operating Context

- The home page is written and updated in Notion. The site fetches it and refreshes it automatically, with no code change.
- Articles are remote Markdown files, fetched and rendered on each request, with optional title, author, date and description at the top of each file.
- PDFs, such as a resume, are shown full screen under `/files/`.
- The site is hosted on Vercel.

## Capabilities and Constraints

- Must stay: the home page is edited in Notion. Its content and block order come from Notion, so design work styles what Notion provides rather than hard-coding the copy.
- Must stay: light and dark follow the visitor's system setting automatically, with no switch. The SimpleScripture page is the exception.
- Not declared fixed: articles as remote Markdown files, and existing web addresses. Check with Tim before changing either.
- Existing codebase: Next.js (Pages Router), React, `react-notion-x`, `next-mdx-remote`, Tailwind CSS and daisyUI.

## Evidence on Hand

- Work history, skills, certifications, hackathon results and education: on the live home page, from Notion.
- Side projects with public links: SimpleScripture (GitHub and App Store), compcontrol-api and compcontrol-client (GitHub).
- SimpleScripture 1.2.0 screenshots, app icon and App Store artwork: in the app's own repository under `misc/app-store/`, with the ones in use copied to `public/simplescripture/`. Five there were taken for the page from the same version: reading, reading with no signal, word study, Dictionary and Library. Each file records its own origin. App facts come from that repository's `README.md` and `docs/user-guide.md`.
- Not on hand, do not invent: testimonials, user numbers, app ratings or press.

## Product Principles

1. A visitor should know who Tim is before anything else.
2. Notion is the source of truth for the home page; the design adapts to the content, not the reverse.
3. Articles are mostly text, so reading comes first.
4. Both light and dark are full versions of the site, not one with the other as an afterthought.
