# Ravil Kabirov — personal portfolio

A responsive, trilingual personal portfolio built with Angular 21. It presents the author's profile, skills, courses, personal timeline, projects, interests, music player and contact/reference links.

## Requirements

- Node.js 20.19+ or 22.12+ and npm 11.
- Install dependencies with `npm ci`.
- Start local development with `npm start` and open `http://localhost:4200/`.
- Create a production build with `npm run build` (output: `dist/About-me/browser`).
- Run unit tests with `npm test -- --watch=false`.

## Architecture

- `src/app/app.ts`: standalone Angular component, three locale dictionaries, section state, audio playlist and local language preference.
- `src/app/app.html`: semantic page markup and section rendering.
- `src/styles.css`: global and component styling, responsive layouts and Windows XP-inspired frame.
- `src/index.html`: document metadata and decorative background video.
- `public/`: static images, fonts, audio tracks and background videos.
- `docs/`: assignment planning, requirements, design source, privacy/content inventory, traceability, test record and AI evidence notes.

The application has no server-side database, login, submission form or visitor analytics. It saves only the selected locale (`site-locale`) in browser localStorage. The YouTube embed is served from the privacy-enhanced `youtube-nocookie.com` domain; third-party providers may still process visitor data.

## Accessibility and language

The interface supports English, Russian and Kazakh. The language menu updates the visible copy and document language. Navigation and player controls are buttons with accessible names. Images have descriptive alternatives where meaningful; decorative images are hidden from assistive technology. Verify keyboard, screen-reader, contrast and mobile behavior manually before release.

## Deployment

The assignment specifies InfinityFree and a free subdomain. No public deployment URL or final release commit has been recorded yet. Build the app, upload the contents of `dist/About-me/browser` using the hosting File Manager/FTP, configure the provided free subdomain and HTTPS, then test the public URL. See `demo.txt` for the release fields that still need owner action.

## Owner-confirmed content and release status

- Quick Facts includes the owner-supplied school name `КГУОШ №50`; achievements are intentionally omitted.
- The owner confirms publication rights for submitted site media.
- The owner reports that pre-deployment manual checks passed. Repeat relevant checks after HTTPS deployment and record evidence.
- The owner will attach authentic AI conversation records before submission.
- Recreate the source archive from the current project after this update; an older archive may not include the school fact.


## Project instructions

See [`AGENTS.md`](AGENTS.md) for repository scope, conventions, commands and acceptance checks.
