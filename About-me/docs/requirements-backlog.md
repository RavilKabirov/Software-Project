# Requirements baseline and iteration plan

## Project objective

Deliver an original, public personal portfolio that introduces the author and can be navigated in English, Russian and Kazakh on desktop and mobile. The assignment permits a static frontend; authentication and data submission are out of scope.

## Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Show a home introduction and profile identity. | Must |
| FR-02 | Provide a language selector for EN/RU/KK on the main page. | Must |
| FR-03 | Keep visible content and navigation translated in all three languages. | Must |
| FR-04 | Provide sidebar sections for Home, About, Skills, Courses, Contacts and References. | Must |
| FR-05 | Present skills and completed-course lists supplied by the owner. | Must |
| FR-06 | Present a personal timeline with four owner-supplied photographs and captions. | Must |
| FR-07 | Present projects and interests, including a YouTube music video embed. | Must |
| FR-08 | Provide a three-track music player in the supplied order, with play/pause and previous/next, looping after the last track. | Should |
| FR-09 | Provide professional/public contact and reference links. | Must |
| FR-10 | Remember the selected language on the same browser. | Should |

## Non-functional requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | Layout adapts to desktop, tablet and mobile widths without horizontal page overflow. | Must |
| NFR-02 | Use semantic HTML, keyboard-operable controls, accessible names and meaningful image alternatives. | Must |
| NFR-03 | Set UTF-8 and update the document `lang` attribute for the active locale. | Must |
| NFR-04 | Do not expose sensitive personal information, credentials or private documents. | Must |
| NFR-05 | Use HTTPS for the final public deployment. | Must |
| NFR-06 | Keep the client implementation maintainable and avoid unnecessary dependencies. | Should |
| NFR-07 | Fail gracefully when autoplay or third-party media is blocked/unavailable. | Should |

## User stories (Given / When / Then)

- US-01: Given I open the site, when the home view loads, then I can identify the owner and navigate to profile sections.
- US-02: Given the site is open, when I choose Russian or Kazakh, then essential labels and content change and the document language is updated.
- US-03: Given I am interested in the owner's background, when I open About, then I can read the timeline and supplied photos.
- US-04: Given I want to understand the owner's preparation, when I open Skills or Courses, then categorized lists are shown.
- US-05: Given I want to explore the portfolio, when I scroll to Projects or Interests, then I can read descriptions and view the associated media.
- US-06: Given I want to contact the owner, when I open Contacts, then I can follow public profile links without exposing private contact details.
- US-07: Given I want to hear the playlist, when I use its controls, then tracks play in order, can be paused/skipped, and wrap to the first track.
- US-08: Given I open the site on a narrow screen, when I navigate and scroll, then content remains readable without horizontal overflow.

## Prioritized backlog and iterations

| Iteration | Priority order | Scope/status evidence |
|---|---|---|
| 1 — Portfolio baseline | 1) profile/home; 2) language selector and translations; 3) navigation; 4) responsive structure; 5) content/privacy inventory | Current repository contains the site and EN/RU/KK copy. No historical sprint notes or dated checkpoint records were supplied; this is a reconstructed plan, not a contemporaneous sprint log. |
| 2 — Portfolio detail and release | 1) skills/courses; 2) timeline/projects/interests; 3) media/player; 4) accessibility/security checks; 5) InfinityFree deployment and hosted validation | Skills/Courses tabs have been added. Local production build was successful after that change. Deployment, independent user testing and release metadata remain outstanding. |

## Change note

The current sidebar includes Skills and Courses as requested by the owner. The assignment's history does not contain reliable dated iteration checkpoints, so the table is explicitly a reconstructed plan rather than claimed historical tracking.
