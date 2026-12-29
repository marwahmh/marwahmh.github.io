# Project memory

## Product intent & audience

- Static, single-page personal portfolio for Marwah Sulaiman (Data Scientist & Applied AI Engineer), targeting recruiters/collaborators in data science and applied AI.
- 100% client-side; zero backend dependencies; configured for GitHub Pages deployment (works on `/repo-name/` project pages).
- Sections: sticky navbar (About, Projects, Research, Experience, Contact), hero with CTAs ("View Featured Work", "Download CV (PDF)") and portrait spot, 4 flagship project cards linking to dedicated case-study pages, compact archive list (3 smaller projects), experience/education timeline, "Get in Touch" footer.

## Brand personality & voice

- Professional, restrained, credible; concise technical writing rather than flashy marketing; warm, editorial feel.
- Case studies follow a fixed structure: Problem & Approach (2–3 sentences) → Key Result/metrics → tech tags → links.

## Visual design & UX direction

- Single light theme only — user explicitly rejected light/dark toggle; no dark mode anywhere.
- Warm paper/beige background with ink-brown text, muted teal-green accent, subtle terracotta touch; engaging but clear, not cookie-cutter.
- Typography: **Lora** (serif) for headings, **Source Sans 3** for body, JetBrains Mono kept for tags/tech labels.
- Hero includes a framed portrait spot: image goes in `public/images/portrait.jpg`, referenced via `portrait` field in `src/data/profile.ts`; elegant monogram placeholder until provided.
- Project cards navigate to dedicated case-study pages (no modals), each with hero visual, Problem & Approach, Key Result, sidebar with stack tags/links, and a "next project" card.
- Archive as scannable compact grid/list; subtle hover and entrance animations; lucide-react icons (per `.bolt/prompt` conventions).

## Decisions, constraints & rationale

- Vite + React + TypeScript; Tailwind CSS with design-system setup in config; `@/` path alias for project imports.
- Routing via **HashRouter** so deep links (e.g. `/#/projects/kg-llm-extraction`) work smoothly on GitHub Pages; unknown routes fall back to home.
- All content centralized in editable data files:
  - `src/data/projects.ts` — flagship projects (4 seeded: LLM knowledge-graph extraction/ICDE-LISN, neural potential field pathfinding, fine-grained bird classification, Tableau cost-of-living dashboard).
  - `src/data/archive.ts` — 3 archive projects.
  - `src/data/profile.ts` — social links, portrait field (email/LinkedIn placeholders; GitHub is marwahmh).
- `vite.config.js` uses relative base (`'./'`) for GitHub Pages compatibility.
- Project images are styled placeholders; owner drops diagrams into `public/` and sets the `image` field. CV PDF expected at `public/cv.pdf`.
- Production build and typecheck verified passing.

## Open questions & assumptions

- Real portrait photo, email, LinkedIn URL, and CV PDF still pending — placeholders in `src/data/profile.ts` and `public/` need replacement before deploy.
- Exact GitHub Pages repo name may require path adjustments in `vite.config.js` if absolute paths are preferred.
- Research section content beyond the ICDE submission is not yet defined.