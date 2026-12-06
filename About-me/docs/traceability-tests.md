# Traceability and test record

## Requirement-to-test matrix

| Requirement(s) | Verification | Current result |
|---|---|---|
| FR-01, FR-04 | Open the home view and activate every sidebar section | Owner reports pre-deployment manual checklist passed; independent evidence not recorded. |
| FR-02, FR-03, NFR-03 | Switch EN/RU/KK; inspect labels and `document.documentElement.lang`; reload | Owner reports pre-deployment manual checklist passed; tester/device details were not recorded. |
| FR-05 | Open Skills and Courses in each language and compare lists to owner text | Owner reports the pre-deployment manual checklist passed; detailed tester/device evidence was not recorded. |
| FR-06 | Scroll timeline and verify four photos in sequence | Owner reports pre-deployment manual checklist passed; deployed media check remains. |
| FR-07 | Open project/interests sections and check YouTube embed | Owner reports pre-deployment manual checklist passed; hosted third-party video availability remains to be checked. |
| FR-08, NFR-07 | Test start/pause/previous/next/end-of-playlist and autoplay failure | Owner reports pre-deployment manual checklist passed; browser autoplay policy can still vary. |
| FR-09 | Activate contact/reference links; confirm new-tab behavior | Owner reports pre-deployment manual checks passed; deployed link checks remain pending. |
| FR-10 | Change locale, reload, inspect localStorage | Owner reports pre-deployment manual checklist passed. |
| NFR-01 | Inspect at 1440px, 768px, 390px; confirm no horizontal scroll | Owner reports manual checks passed; exact viewport/browser and screenshots were not supplied. |
| NFR-02 | Keyboard-only navigation, screen-reader names, alt text, contrast | Owner reports manual checks passed; assistive-tech/browser details and evidence were not supplied. |
| NFR-04 | Search built output and repository for secrets/private data | Not yet executed. |
| NFR-05 | Open public hosted URL and confirm HTTPS | Not deployed; pending owner deployment. |

## Executed checks

The production build succeeded after the latest update (`npm run build`, 2026-12-06). The original generated Angular title assertion was stale; the suite now contains 26 portfolio-specific checks. The previous run passed 25/25, and the current run passed 26/26 after adding the school Quick Fact (`npm test -- --watch=false`, 2026-12-06). Tests cover app creation/title, language choices and persistence, section state, course/skill lists, school fact across all locales, playlist order/wrapping/looping/pause, accessible names, image alt attributes, iframe title/privacy host and absence of submission forms. The owner reports that pre-deployment manual checks passed. Tester identity, browser/device, run date and screenshots were not supplied. Local preview was unavailable from this workspace; post-deployment HTTPS checks remain pending.

## Manual test checklist (owner / independent tester)

1. Open the site at desktop width and verify header, sidebar and content.
2. Select each of EN, RU, KK; verify all labels, course groups, nav and page language.
3. Reload after changing language; verify it persists on that browser.
4. Navigate all sidebar controls with keyboard only.
5. Open Skills and compare each item with the submitted list.
6. Open Courses and compare every item and category with the submitted list.
7. Scroll Journey; check the four photos and alt text.
8. Check Projects and Interests media; verify YouTube loads and has controls.
9. Test music play, pause, previous, next, playlist order and wrap-around.
10. Block audio autoplay and confirm a visible/reachable play control remains.
11. Resize to 768px and 390px; check horizontal overflow and readable controls.
12. Activate contact/reference links; verify destination and safe new-tab behavior.
13. Inspect contrast, screen-reader labels and all three language variants.
14. After deployment, repeat key tests against HTTPS public URL and capture screenshots.

Owner reports the pre-deployment manual checklist passed. Before submission, record tester name/role, date, browser/device, test IDs, pass/fail, defects and retest evidence; after deployment, repeat relevant checks on HTTPS and capture screenshots.
