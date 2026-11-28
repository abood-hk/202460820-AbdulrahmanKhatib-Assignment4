# Assignment 4 — AI Usage Report

- Student: Abdulrahman Khatib
- Student ID: 202460820
- Draft prepared: 2026-11-28

## Tools used and use cases

OpenAI GPT-6.2 Sol (`openai/gpt-6.2-sol`), used through OpenCode, compared
the Assignment 3 and 4 folders, helped plan the final portfolio, implemented
the project explorer and accessibility fixes, ran checks, prepared the
evidence exporter, and drafted the Assignment 4 documentation. There is
no AI service in the application itself. Firefox, WebDriver, and the
GitHub REST API were used for development and testing.

The portfolio also reuses the Assignment 3 code, including earlier work
from Assignment 2. OpenAI GPT-6.1 Sol via OpenCode assisted with Assignment 3
work such as the GitHub integration, sorting, and input validation. Earlier
ChatGPT/Codex use is recorded in the
[Assignment 3 AI usage report](https://github.com/abood-hk/202460820-AbdulrahmanKhatib-Assignment3/blob/277715722f130a21938bbaa5f81ebb9ec9e98875/docs/ai-usage-report.md).
The earlier evidence was retained separately.

AI suggested a timed presentation outline in C01 and generated the five-slide
deck. The student recorded the demo in
[`presentation/VideoDemo.webm`](../presentation/VideoDemo.webm).
No AI narration, full script, or video edits were generated in C01.

## Usage log

| ID  | Tool (model)                  | Date       | Purpose                                                                                                                    | Files affected                                                                                                             | What you changed and how you verified it                                                                                                                                                                  |
| --- | ----------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C01 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Review Assignment 3, plan Assignment 4, implement and verify changes, update the docs, prepare the slides, and package the AI evidence. | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/`, and `presentation/slides.pdf`. | The student directed the scope, completed the deployment and recording, reported completing final testing, and provided the published URL. AI implemented and checked the application changes and generated the slides. |
| A01 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Generate a script to refresh the C01 transcript.                                                                           | External `artifacts/A01-refresh-c01.py`.                                                                                   | AI checked that the first saved transcript matched the recorded dialogue verbatim. The transcript needs a final refresh after the last relevant reply.                                                    |
| A02 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Create the initial four-card explorer and form and theme updates.                                                          | `index.html`, `css/styles.css`, `js/script.js`; external `artifacts/A02-project-explorer.patch`.                           | AI checked the project descriptions against the public repository READMEs and exercised the filter and form in Firefox. A contrast check revealed a brief low-contrast state during the theme transition. |
| A03 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Refine button contrast and align the explorer controls.                                                                    | Application source in external `artifacts/A03-project-explorer-refined.patch`.                                             | AI used the same filled-button colours in both themes and verified 5.17:1 at rest and 6.70:1 on hover. Layout checks found no horizontal overflow.                                                        |
| A04 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Verify the responsive layout and JavaScript-disabled fallback.                                                             | External `artifacts/A04-check-layout.py`.                                                                                  | AI ran Firefox checks at 320px, 390px, 768px, and 1440px, and verified that the disabled form had no submittable fields.                                                                                  |
| A05 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Draft the Assignment 4 README, technical documentation, and AI usage report.                                               | `README.md` and `docs/`; external `artifacts/A05-assignment4-documentation.patch`.                                         | AI compared the draft with the app and recorded checks. The student later added their reflection and declaration date. |
| A06 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Create five presentation slides with a 6:30 demo outline, a project explorer screenshot, and an architecture overview. | `presentation/slides.pdf`; external `artifacts/A06-slides.pdf`. | AI rendered and reviewed all five slides and checked the times and repository link. The original deck is retained in the evidence ZIP. |
| A07 | OpenCode / OpenAI GPT-6.2 Sol | 2026-11-28 | Document the published site and presentation, and refresh the submission evidence. | `README.md` and `docs/`; external `artifacts/A07-submission-documentation.patch`. | The student supplied the live URL and reported completing final testing. AI checked the documentation links and archive contents and recorded the measured 6:09 video duration. |

## Benefits and challenges

Reusing the portfolio kept the project small. AI helped connect the existing
search and sort controls to a technology filter, and testing caught a
contrast problem that was easy to miss by looking only at the final colours.
The first attempted fix changed the text and background colours at different
times. The revised version keeps filled-button colours stable when the
theme changes. AI-run Firefox checks do not replace personal review or
testing in another browser.

## Learning outcomes

The work demonstrates how to derive filter options from the page's existing
tags, combine two filters without changing the sort order, and use a disabled
fieldset as a safe fallback until a submit handler is ready.

Student reflection: I learned how to filter by category Like you can put all the categories in a list, then using JavaScript you can read all the categories from every project, then use it to just filter them.

## Responsible use and modifications

The student directed the scope. AI suggestions were checked against the
existing HTML, CSS, and JavaScript, the public project READMEs, and observed
browser behaviour. The initial and revised AI patches are retained separately
so they can be compared with later student changes. Before confirming the
declaration, review the code, describe any changes you made, and record the
checks you performed. Credit the appropriate AI model with an `Assisted-by:`
trailer in commits containing AI-assisted code.

## Evidence ZIP

The evidence folder is kept next to the repository:
`../202460820-AbdulrahmanKhatib-assignment4-ai-evidence/`. It contains
`conversations/` for complete, unedited user and assistant conversations
and `artifacts/` for original AI outputs.

After the last assignment-related reply, run this from the project folder
to refresh C01:

```sh
python3 ../202460820-AbdulrahmanKhatib-assignment4-ai-evidence/artifacts/A01-refresh-c01.py
```

Export any other assignment conversations separately and include their
artifacts. Verify that the log agrees with the evidence and follow the
course's instructions for reused work. Zip `conversations/` and `artifacts/`
as **`202460820-AbdulrahmanKhatib-assignment4-ai-evidence.zip`**. Submit it
with the repository link on Blackboard. Keep the conversation logs,
artifacts, and ZIP out of Git.

## Declaration

Confirm this declaration personally after reviewing the code and the final
evidence.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

- Name: Abdulrahman Khatib
- Student ID: 202460820
- Date confirmed by student: 2026/11/28
