# Repository instructions

## Scope

Maintain Ravil Kabirov's trilingual, static personal portfolio. Do not publish private identifiers, precise home address, personal phone, grades, documents, or claims that the owner has not confirmed. Keep English, Russian and Kazakh content aligned.

## Structure and conventions

- Use the existing standalone Angular component. Keep site copy in `SITE_COPY` in `src/app/app.ts` and provide all three locale values for new visible text.
- Use semantic HTML in `src/app/app.html`, responsive styles in `src/styles.css`, and static media under `public/`.
- Preserve accessible names, meaningful image alt text, correct document language and keyboard-operable controls.
- Do not add dependencies for functionality already available in Angular or browser APIs.
- Do not include secrets, credentials, private contact details, fabricated achievements, or placeholder text in public output.
- Keep diagrams editable in Mermaid source in `docs/design.md`.

## Commands

- `npm ci` — install locked dependencies.
- `npm start` — local development server at `http://localhost:4200/`.
- `npm run build` — production build to `dist/About-me/browser`.
- `npm test -- --watch=false` — run unit tests non-interactively.

## Acceptance checks

1. Production build succeeds.
2. Visible content and essential controls are available in EN/RU/KK; choosing a language updates `document.documentElement.lang` and persists only that preference locally.
3. Sidebar section controls, music player controls, contact/reference links and project media remain usable with keyboard and mobile-width viewport.
4. No private data, credentials or unsupported biographical claims are added.
5. Before launch, execute the traceability tests in `docs/traceability-tests.md`, independently review the site, check the hosted HTTPS version, and update the report/evidence with actual observations.
