# Design and architecture

## Sitemap

```text
Home / landing
└── Desktop-style main area
    ├── Home
    ├── About (timeline / journey)
    ├── Skills
    ├── Courses
    ├── Contacts
    └── References
└── Long-form portfolio below
    ├── Journey
    ├── Projects
    └── Interests (Music includes YouTube embed)
```

## Low-fidelity wireframes

Desktop:

```text
+-----------------------------------------------+
| Header / language selector                    |
+-----------------------------------------------+
| Welcome hero / profile card                   |
+-------------------+---------------------------+
| Sidebar           | Active section            |
| Home              | Facts / content / player  |
| About             |                           |
| Skills            |                           |
| Courses           |                           |
| Contacts          |                           |
| References        |                           |
+-------------------+---------------------------+
| Journey -> Projects -> Interests               |
+-----------------------------------------------+
```

Mobile:

```text
+--------------------------+
| Header + language        |
| Welcome hero             |
| Player                   |
| Sidebar / section list   |
| Active content           |
| Journey                  |
| Projects                 |
| Interests                |
+--------------------------+
```

## Interaction model: language selection

```mermaid
sequenceDiagram
  actor Visitor
  participant View as Angular view
  participant App as App component
  participant Storage as localStorage
  Visitor->>View: Choose EN / RU / KK
  View->>App: setLocale(code)
  App->>Storage: Save site-locale
  App->>View: Update translated copy and document lang
```

## Use cases

```mermaid
flowchart LR
  visitor((Visitor)) --> language[Switch language]
  visitor --> browse[Browse profile sections]
  visitor --> media[Play or pause music]
  visitor --> explore[Open projects and interests]
  visitor --> links[Follow contact and reference links]
```

## Component diagram

```mermaid
flowchart TB
  Browser[Browser]
  Root[Angular App component]
  Copy[Locale dictionaries EN/RU/KK]
  Local[Browser localStorage]
  Static[Static media: images, audio, video, fonts]
  External[YouTube privacy-enhanced embed / public links]
  Browser --> Root
  Root --> Copy
  Root <--> Local
  Root --> Static
  Root --> External
```

## Architecture and decisions

The app is an Angular standalone component with inline locale dictionaries, one template and CSS. Media is served as static files from `public/`; there is no database, backend, login or form.

1. **Static portfolio rather than account system.** It avoids handling credentials and personal submissions; tradeoff: no server-managed content or visitor messages.
2. **Locale dictionary in one component.** The small site has a single source for translated labels and persistence; tradeoff: a larger product should split translation resources/components and add automated missing-key validation.
3. **Native audio element and browser localStorage.** Keeps implementation dependency-free; autoplay with sound is restricted by browsers and may require a user gesture.
4. **Responsive frame assets and CSS layout.** Retains the requested retro visual style; tradeoff: heavy images and videos need optimization and rights review before public release.

## Third-party and licensing notes

The YouTube video is embedded via `youtube-nocookie.com`. The background-video credit points to MoeWalls; other referenced images are credited in the site, but some original creators/licenses remain unknown. The font folder includes OFL material for Rubik and Tiny5. Confirm the exact font files and redistribute licenses before deployment. See `docs/content-inventory.md`.
