# AGENTS.md — Repository Guidelines for `edopriyatna.my.id`

## Overview & Stack
- Personal portfolio & profile site for Edo Priyatna (`https://edopriyatna.my.id`).
- **Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Framer Motion, Lucide React.
- **No unnecessary complexity:** Keep this repository static/data-driven without re-introducing an LLM chat widget unless explicitly requested.

## Project Structure & Single Source of Truth
- `app/data/` — **Single Source of Truth** for all portfolio content:
  - `dictionaries.ts` (`en` & `id` UI strings)
  - `projects-data.ts`, `experience-data.ts`, `skill-data.ts`, `soft-skill-data.ts`, `achievement-data.ts`, `certification-data.ts`
- `components/` — Modular UI sections (`hero.tsx`, `about.tsx`, `skill.tsx`, `project.tsx`, `contact.tsx`, `footer.tsx`, etc.).
- `app/api/github-contributions/route.ts` — Cached server proxy fetching public GitHub contributions for `"Douzxy"`.
- `app/vis/page.tsx` — Static class material download page reading `public/files/vis` at build time.

## Mandatory Guardrails
1. **Bilingual Consistency:** Whenever editing text in `app/data/dictionaries.ts` or any bilingual data file, always keep both `en` and `id` entries synchronized and type-safe.
2. **Skill Integrity:** Keep the exported flat `skills` array in `app/data/skill-data.ts` backward-compatible because project cards look up icons from it. Only list skills in `skillCategories` that are production-verified and interview-defensible.
3. **API Security:** Never accept arbitrary external `username` or URL parameters in `app/api/github-contributions/route.ts`; keep `GITHUB_USERNAME` hardcoded to `"Douzxy"`.
4. **Private `/vis` & `/files/` Routes:** Preserve `noindex, nofollow` metadata on `app/vis/page.tsx` and the `X-Robots-Tag` / `Content-Disposition` headers in `next.config.ts`. Never store sensitive or confidential files under `public/files/`.
5. **Semantic HTML:** Keep `<h1>` unique per page — never place `<h1>` inside shared chrome like `Navbar` or `Footer` (use `<h2>`/`<h3>`).

## Workflow & Verification Rules
- **AI vs User Division of Labor:** AI edits/creates/deletes code files; **the user runs all CLI commands** (`npm install`, `npm run typecheck`, `npm run lint`, `npm run build`, `git`) themselves unless explicitly instructed otherwise.
- **Required Check Before Merge/Deploy:**
  ```bash
  npm run typecheck && npm run lint && npm run build
  ```
