# AI workflow and evidence log

## Evidence boundary

The current repository and conversation history available during this preparation do not contain a reliable archive of the original build prompt, the first usable generated output, six complete verbatim AI exchanges, tool/model identifiers for past sessions, or an independent agent review transcript. Those items are not recreated or presented as verbatim evidence. The owner plans to attach authentic AI conversations; append them to the evidence PDF/source package before submission. The accompanying `output/pdf/03_AI_Evidence.pdf` records the current evidence boundary and should be refreshed after the conversations are appended.

## Available task-level interaction records

This preparation conversation contains exact user instructions for recent changes. Resulting implementation can be checked in source files. These are not a substitute for six complete historical prompt/response transcripts:

| User prompt (verbatim excerpt) | Resulting repository evidence |
|---|---|
| “Добавь вкладку сбоку на главном секторе: мои навыки … И еще одну вкладку „Пройденные курсы“” | `src/app/app.ts`, `src/app/app.html`, `src/styles.css`: localized Skills and Courses sections. |
| “Убери ползунок по горизонтали, почему я могу вправо чуть чуть покрутить и там будет видно видео фоновое.” | Horizontal overflow clipping in `src/styles.css`; verify behavior in viewport testing. |
| “Добавь в самом конце страницу ссылку якорь с надписью ‘Остались вопросы?’ …” followed by “Нет, поставь кнопку Остались вопросы в блок где мои увлечения…” and “Вообще убери эту кнопку” | Current template has no extra questions button; changes reflect final instruction. |
| “В разделе Что мне нравится преврати блоки в простой маркированный список. 3 пункта слева, 2 справа” | Current site copy contains the five-item list; verify layout in `src/app/app.html` and CSS. |
| “Можешь удалить тогда вот этот фон который перекрывает видео?” / “Видео все равно появляется на секунду и исчезает” | Background behavior has been adjusted across conversation; current page has a background video in `src/index.html`. It still requires browser verification. |
| “верни рамку то хотя бы” | XP-style frame assets and media frame styles are in the current template/CSS. |

## Required evidence to add before submission

1. Export at least six exact prompt + complete assistant response pairs across planning, implementation, testing, debugging, refactoring and review; include tool/model only where visible in the original record.
2. Preserve the exact first build prompt and first usable response if the original history is available.
3. Obtain an agent/code review, verify each finding against source, and record at least three accepted, one corrected and one rejected suggestion with rationale and file/test evidence. No such review is claimed here.
4. Keep personal names, private content and credentials out of the evidence package unless the assignment explicitly requires them.
