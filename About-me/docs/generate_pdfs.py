from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, Frame, PageTemplate, Paragraph, PageBreak, Spacer, Table,
    TableStyle, KeepTogether,
)

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "pdf"
OUT.mkdir(parents=True, exist_ok=True)
FONT_DIR = ROOT / "public" / "fonts" / "static"
pdfmetrics.registerFont(TTFont("Rubik", str(FONT_DIR / "Rubik-Regular.ttf")))
pdfmetrics.registerFont(TTFont("RubikBold", str(FONT_DIR / "Rubik-Bold.ttf")))

INK = colors.HexColor("#203840")
TEAL = colors.HexColor("#1e7b82")
PALE = colors.HexColor("#eaf5f4")
MUTED = colors.HexColor("#587078")
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="CoverTitle", fontName="RubikBold", fontSize=24, leading=30, textColor=INK, alignment=TA_CENTER, spaceAfter=8))
styles.add(ParagraphStyle(name="CoverSub", fontName="Rubik", fontSize=12, leading=18, textColor=MUTED, alignment=TA_CENTER, spaceAfter=8))
styles.add(ParagraphStyle(name="H1x", fontName="RubikBold", fontSize=17, leading=22, textColor=TEAL, spaceBefore=10, spaceAfter=7, keepWithNext=True))
styles.add(ParagraphStyle(name="H2x", fontName="RubikBold", fontSize=11, leading=15, textColor=INK, spaceBefore=7, spaceAfter=4, keepWithNext=True))
styles.add(ParagraphStyle(name="Bodyx", fontName="Rubik", fontSize=8.7, leading=12, textColor=INK, spaceAfter=5))
styles.add(ParagraphStyle(name="Smallx", fontName="Rubik", fontSize=7.4, leading=9.6, textColor=INK, spaceAfter=2))
styles.add(ParagraphStyle(name="Tinyx", fontName="Rubik", fontSize=6.8, leading=8.3, textColor=INK))
styles.add(ParagraphStyle(name="Callout", fontName="RubikBold", fontSize=9, leading=13, textColor=INK, backColor=PALE, borderColor=TEAL, borderWidth=.5, borderPadding=8, spaceBefore=5, spaceAfter=9))
styles.add(ParagraphStyle(name="Mono", fontName="Courier", fontSize=7.3, leading=9, textColor=INK, leftIndent=8, spaceAfter=2))

def P(text, style="Bodyx"):
    text = str(text).replace("—", "-").replace("–", "-")
    return Paragraph(text, styles[style])

def bullets(lines):
    return [P("• &nbsp;" + line) for line in lines]

def grid(rows, widths, font="Smallx"):
    data = [[P(str(v), "Tinyx") for v in row] for row in rows]
    tbl = Table(data, colWidths=widths, repeatRows=1, hAlign="LEFT")
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PALE),
        ("TEXTCOLOR", (0, 0), (-1, 0), INK),
        ("FONTNAME", (0, 0), (-1, 0), "RubikBold"),
        ("GRID", (0, 0), (-1, -1), .35, colors.HexColor("#c3d7d8")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    return tbl

class Doc(BaseDocTemplate):
    def __init__(self, filename, title):
        super().__init__(str(filename), pagesize=A4, rightMargin=17*mm, leftMargin=17*mm, topMargin=18*mm, bottomMargin=17*mm, title=title, author="Ravil Kabirov")
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="main")
        self.addPageTemplates([PageTemplate(id="pages", frames=[frame], onPage=self.decorate)])

    def decorate(self, canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor("#c6dddd"))
        canvas.line(17*mm, 13*mm, A4[0]-17*mm, 13*mm)
        canvas.setFont("Rubik", 7)
        canvas.setFillColor(MUTED)
        canvas.drawString(17*mm, 8.5*mm, "Software Engineering — TSIS #01 · Portfolio preparation")
        canvas.drawRightString(A4[0]-17*mm, 8.5*mm, f"{doc.page}")
        canvas.restoreState()

def cover(title, sub):
    return [Spacer(1, 30*mm), P(title, "CoverTitle"), P(sub, "CoverSub"), Spacer(1, 8*mm)]

def make_report():
    story = cover("Personal Portfolio Website", "Software Engineering — TSIS #01 · Ravil Kabirov · 06 December 2026")
    story += [P("Prepared submission report", "H1x"), P("This package documents the current Angular portfolio and separates verified implementation from items that still need owner action. It is not represented as a deployed release: a public URL, final commit and several required evidence items are outstanding.", "Callout")]
    story += [P("1. Project overview", "H1x"), P("The site is a responsive personal portfolio in English, Russian and Kazakh. It presents a home profile, About, Skills, Courses, Contacts and References sidebar sections, a four-photo journey, projects, interests, a three-track music player and a YouTube embed. Quick Facts now includes Almaty, KBTU / Information Systems and the owner-supplied school name КГУОШ №50. Programming/web/data skills, submitted courses, projects and interests are presented. Achievements are intentionally omitted at the owner's request.")]
    story += [P("2. Requirements and Agile plan", "H1x"), P("The complete stable-ID baseline and Given/When/Then stories are in docs/requirements-backlog.md. The core acceptance criteria are three-language content and navigation; working section controls; supplied skills/courses and journey media; responsive layout; accessible labels; privacy-safe public information; working player controls; and HTTPS deployment.")]
    story += [grid([
        ["Iteration", "Planned priority", "Current evidence/status"],
        ["1 — portfolio baseline", "Profile, translations, navigation, responsive shell, content/privacy inventory", "Site source is present; past sprint checkpoint logs were not supplied. Plan is reconstructed."],
        ["2 — details and release", "Skills/courses, timeline, projects/interests, media, quality review, deployment", "Skills/Courses and school fact are included; automated checks pass. Owner reports pre-deployment manual checks passed. Deployment remains open."],
    ], [34*mm, 68*mm, 74*mm])]
    story += [P("3. Content, privacy and ethics", "H1x"), P("The owner supplied the personal copy, school name, skills, courses, photos, audio, YouTube URL and public social links. Detailed sources and owner rights confirmation are recorded in docs/content-inventory.md. The site omits personal phone, home address, grades, documents and credentials. It stores only the selected locale (`site-locale`) in localStorage; there is no login, form, database or visitor analytics. YouTube and external destinations remain third-party services. The owner confirms publication rights for submitted media; the original creator or formal license is not documented for every item, so retain known credits in References.")]
    story += [P("4. Design and architecture", "H1x"), P("The sitemap, desktop/mobile wireframes, editable Mermaid sequence/use-case/component diagrams, architecture and design trade-offs are in docs/design.md. The application is a standalone Angular component with locale dictionaries in app.ts, semantic template markup in app.html, styles in styles.css and static media in public/. Browser localStorage remembers language. A native audio element avoids another dependency; browser autoplay rules may require a visitor gesture. Static hosting avoids account/data-collection risks but does not support server-managed content or messages.")]
    story += [P("5. Implementation and repository", "H1x"), P("Source code, package lock, README.md, AGENTS.md, test suite and documentation are included in the project directory. The README lists install, development, production build and test commands. The production build succeeded after the latest site navigation changes. The generated Angular placeholder title assertion was stale; it was replaced by portfolio-specific component checks. No extra runtime dependency was introduced for the new tests.")]
    story += [P("6. Verification and traceability", "H1x"), P("Automated verification: `npm test -- --watch=false` - PASS, 1 test file, 26/26 tests after adding the Quick Facts school assertion. The previous run passed 25/25 tests on 06 Dec 2026. Checks cover app creation/title, language choices and persistence, section state and content lists, school fact in each locale, playlist order, track wrapping, looping, pause state, accessible names, image alt attributes, the titled privacy-enhanced iframe and no submission form. The owner reports that pre-deployment manual checks passed; tester/device/date/screenshots were not supplied. Repeat the relevant checks after deployment. The traceability matrix is in docs/traceability-tests.md.")]
    story += [P("7. AI workflow and review", "H1x"), P("The current AI Evidence PDF contains prompt excerpts and implementation summaries, not the complete required transcripts. The owner plans to attach authentic AI dialogues. Append at least six full prompt/response exchanges, the original first-build prompt/output and any real review evidence before submission. Tool/model metadata should be included only when visible. A review log must record the required accepted, corrected and rejected suggestions; those findings are not fabricated here.")]
    story += [P("8. Deployment and launch", "H1x"), P("The assignment calls for InfinityFree free hosting/subdomain and HTTPS. This project has not yet been deployed; the owner plans to deploy after updating/compressing the source. `demo.txt` leaves the public HTTPS URL and final commit ID for that release. After deployment, test the hosted site, capture desktop/mobile screenshots, record the actual final commit and launch date, and state hosting limitations. Do not submit a fictitious URL or commit.")]
    story += [P("9. Reflection draft (owner must personalize)", "H1x"), P("This portfolio changed through several rounds of feedback. It began as a personal website and gradually gained a clearer structure: the home area, a personal journey, project and interest sections, and three-language navigation. Later, the skills and completed-courses sections made the site more useful as a study portfolio. That progression helped me see that a website is not only a collection of visual elements. It also needs a clear information structure, accurate content and a reliable way for visitors to find what matters to them.")]
    story += [P("Working with existing code was a useful lesson in software engineering. A generated starter project can contain placeholder tests that no longer describe the product. The first test run exposed that mismatch. I replaced the generic title expectation with checks for the actual portfolio behavior and then verified the updated suite. The process also showed why test results must be reported honestly: component tests can confirm state and playlist logic, but they cannot prove that a mobile layout looks right or that a remote video loads on a public host.")]
    story += [P("The multilingual requirement required more than translating headings. Navigation labels, skills, course categories, feedback, accessibility names and document language all need to follow the selected locale. Keeping the current site copy together makes it easy to compare languages, although the approach may need to be split into separate translation files if the site grows. I also had to treat privacy as a design decision. The site stores a language preference locally, but does not ask visitors for contact details. Public social links and third-party embeds still need an owner review because they lead outside the site.")]
    story += [P("The main unresolved work is now mostly release evidence. I have provided the school name for the home-page facts and decided to leave achievements out. I have also confirmed the publication rights for the submitted media. I should still preserve the source credits already known and check that the content shown publicly is the content I intend to share. The site has not been deployed yet, so its final public behavior and HTTPS address remain to be confirmed after the updated source is uploaded.")]
    story += [P("One visual issue stood out during the site's revisions: the background video seemed to appear briefly and then disappear under another layer. That made me think about stacking order and the difference between a decorative background and a content image. The lesson is to check the full page after changing a layer, because a small CSS adjustment can affect a large area. The site now keeps the requested frame around media, but I still need to verify the final appearance in a real browser at several widths rather than assuming a successful build proves the visual behavior.")]
    story += [P("Overall, the project taught me to make a small product more complete by turning requests into traceable requirements, preserving a multilingual content model, testing behavior and being clear about what remains unverified. I have completed the local implementation and manual checks; my next step is to attach the original AI evidence, update the source archive, deploy the site and test the hosted release. Those steps will make the final portfolio easier to assess and more dependable for visitors.")]
    story += [P("Reflection draft note: review this first-person text and change it to match your own experience before submission. It is within the required 400-600 word range.", "Callout")]
    story += [P("Appendix A: requirements baseline", "H1x"), grid([
        ["ID", "Acceptance requirement"],
        ["FR-01", "Home intro and profile identity."], ["FR-02", "EN/RU/KK language selector on main page."],
        ["FR-03", "Essential navigation and content translated in all supported locales."],
        ["FR-04", "Sidebar navigation for Home, About, Skills, Courses, Contacts, References."],
        ["FR-05", "Show owner-provided skills and completed courses."],
        ["FR-06", "Show four supplied timeline photographs with captions."],
        ["FR-07", "Show projects/interests, including YouTube music embed."],
        ["FR-08", "Three-track ordered loop with play, pause, previous and next."],
        ["FR-09", "Public contact and reference links."], ["FR-10", "Persist selected language locally."],
        ["NFR-01", "Responsive desktop/tablet/mobile; no horizontal page overflow."],
        ["NFR-02", "Semantic markup, keyboard controls, accessible names and meaningful alt text."],
        ["NFR-03", "UTF-8 and document lang follows active locale."],
        ["NFR-04", "No sensitive personal details, credentials or unsupported claims."],
        ["NFR-05", "HTTPS on final public deployment."],
        ["NFR-06", "Maintainable source and no unnecessary dependencies."],
        ["NFR-07", "Graceful behavior when autoplay or third-party media is blocked."],
    ], [20*mm, 158*mm]), P("The full eight Given/When/Then user stories, ranked iteration backlog and status notes are in docs/requirements-backlog.md. Design diagrams remain editable Mermaid source in docs/design.md.")]
    story += [P("Appendix B: files included", "H1x")] + bullets(["README.md and AGENTS.md — setup, architecture, commands and contributor acceptance checks.", "docs/requirements-backlog.md, design.md, content-inventory.md, privacy-ethics.md.", "docs/traceability-tests.md, ai-workflow.md and editable Mermaid diagram source.", "output/pdf/01_Report.pdf and output/pdf/03_AI_Evidence.pdf; demo.txt.", "Angular source, public assets and test file in this repository."])
    Doc(OUT / "01_Report.pdf", "Software Engineering TSIS #01 Report").build(story)

def make_ai_evidence():
    story = cover("AI Evidence", "Software Engineering — TSIS #01 · Evidence status and available records")
    story += [P("Evidence status: awaiting owner transcripts", "H1x"), P("This draft records available user prompt excerpts and resulting source evidence; the response column is an implementation summary, not a verbatim assistant transcript. The owner plans to attach authentic AI dialogues. Add the complete prompt/response records and any real agent review before submission; this draft alone does not meet the AI transcript requirement.", "Callout")]
    interactions = [
        ["#", "Exact user prompt excerpt", "Resulting artifact (summary, not transcript)"],
        ["1", "“Добавь вкладку сбоку на главном секторе: мои навыки … И еще одну вкладку „Пройденные курсы“”", "Added three-language Skills/Courses sections and sidebar state in app.ts/app.html; styles in styles.css."],
        ["2", "“Убери ползунок по горизонтали, почему я могу вправо чуть чуть покрутить и там будет видно видео фоновое.”", "Horizontal overflow handling is present in styles.css. Actual viewport behavior still requires manual verification."],
        ["3", "“Добавь в самом конце страницу ссылку якорь с надписью ‘Остались вопросы?’ …”; follow-up: “Вообще убери эту кнопку”", "Applied the final direction by removing the extra question button. Current template provides no such control."],
        ["4", "“В разделе Что мне нравится преврати блоки в простой маркированный список. 3 пункта слева, 2 справа”", "The home content has a five-item Things I Like list; see localized copy and template."],
        ["5", "“добавь работающий плеер где написано NOW PLAYING … автоматически включает по порядку песни …”", "The current app defines three tracks, audio controls, autoplay attempt and end-of-list wrapping; browser policy can block autoplay."],
        ["6", "“Добавь эти фотографии в раздел Мой путь по порядку как я тебе их отправил”; follow-up: “Замени второе на 52.jpg”", "Four journey images are referenced in order; second image file is journey-02.jpg as the owner requested."],
    ]
    story += [grid(interactions, [10*mm, 73*mm, 93*mm]), Spacer(1, 5*mm)]
    story += [P("What is not evidenced", "H1x")] + bullets([
        "The original exact AI build prompt and the first usable assistant output are not in the current record; the owner plans to attach authentic AI dialogues.",
        "Complete verbatim prompts and assistant responses are still not part of this draft; do not treat the summaries above as the required transcripts.",
        "No reliable model/tool names from the earlier sessions were available in the repository evidence.",
        "No separate agent-review conversation or verified suggestions log exists. The required 3 accepted / 1 corrected / 1 rejected findings must come from a real review, not be invented.",
    ])
    story += [P("Owner action to complete this evidence", "H1x")] + bullets([
        "Export the original AI conversation history and include at least six complete exchanges across planning, implementation, testing, debugging, refactoring and review.",
        "Preserve the first exact prompt and first usable output. Add tool/model names only when visible in that source.",
        "Request and verify a code review; record each finding, decision, source/test evidence and rationale.",
        "Remove private data and secrets from the transcript before submission.",
    ])
    Doc(OUT / "03_AI_Evidence.pdf", "AI Evidence").build(story)

if __name__ == "__main__":
    make_report()
    make_ai_evidence()
    print(f"Created {OUT / '01_Report.pdf'}")
    print(f"Created {OUT / '03_AI_Evidence.pdf'}")
