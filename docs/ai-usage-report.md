# Assignment 3 — AI Usage Report

- Student: Abdulrahman Khatib
- Student ID: 202460820
- Draft prepared: 2026-11-21

**Review status:** This report was prepared with AI assistance. The existing declaration name/date fields were preserved during evidence packaging; the assistant did not fill or sign those fields on the student's behalf. Personal reflection, student verification, and a final evidence refresh are still required. Packaging does not certify the student's understanding.

## Tools used and use cases

OpenAI GPT-6.1 Sol (`openai/gpt-6.1-sol`), accessed through OpenCode, assisted with:

- Reviewing Assignment 2 and planning small additions without a framework or redesign.
- Writing the GitHub API integration, project sorting, and stronger form validation.
- Explaining asynchronous requests, DOM operations, validation, state, and performance choices.
- Resizing and converting existing screenshots using Python/Pillow; no new artwork was generated.
- Creating and running external verification scripts and drafting documentation.

Firefox/WebDriver, Python/Pillow, Node.js, and the GitHub REST API were development/testing tools, not additional AI models. No subagents or other AI models were used in this Assignment 3 conversation.

### Inherited work

Assignment 3 started as a copy of the student's Assignment 2 portfolio. Its existing search, layout, theme, and form included earlier AI assistance. The Assignment 2 report identified ChatGPT/Codex and model identifiers `gpt-6.1-sol` and `gpt-6-luna`; that earlier report and evidence should be checked when documenting the reused baseline. This report does not independently certify the completeness of earlier conversations.

## Usage log

`C00` identifies the earlier Assignment 2 conversation retained as background for reused work; `C01` identifies this continuing Assignment 3 conversation. `A00`–`A06` identify inherited or generated artifacts, not additional conversations. Assignment 3 work below is dated 2026-11-21; C00 retains its earlier reported dates.

| ID  | Tool (model)                                                                            | Date                                             | Purpose                                                                                                                             | Files affected                                                                                                                        | What you changed and how you verified it                                                                                                                                                                                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C00 | Prior ChatGPT/Codex assistance (model identifiers in the inherited Assignment 2 report) | 2026-10-22–2026-10-24 (reported in Assignment 2) | Document earlier AI assistance in the reused baseline.                                                                              | Inherited portfolio code and documentation.                                                                                           | The existing Assignment 2 evidence ZIP and its transcript were copied unchanged into the new package. This is inherited evidence, not a new Assignment 3 conversation; its original completeness has not been independently certified.                                                                                                                                                  |
| C01 | OpenCode / OpenAI GPT-6.1 Sol (`openai/gpt-6.1-sol`)                                    | 2026-11-21                                       | Review the brief and baseline, agree on simple features, implement approved steps, explain the code, test, and draft documentation. | `index.html`, `js/script.js`, `css/styles.css`, `assets/images/`, `README.md`, and both documentation files.                          | The student approved the plan, requested specific repositories and the C server, and requested an implementation walkthrough. AI applied the code changes. Final application verification passed 50 Firefox checks; student code edits and personal testing have not yet been recorded.                                                                                                 |
| A00 | Prior ChatGPT/Codex assistance, as disclosed in Assignment 2                            | 2026-11-21 (baseline reviewed)                   | Reuse the existing portfolio rather than start over.                                                                                | Initial HTML, CSS, JavaScript, images, README, and technical documentation.                                                           | AI compared the Assignment 3 files with Assignment 2 and found them identical at the initial inspection. Baseline text files were copied outside the repository before edits. Refer to the earlier report/evidence for original assistance.                                                                                                                                             |
| A01 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Generate the initial live GitHub section with loading, timeout, error, retry, and safe card rendering.                              | `index.html`, `js/script.js`, `css/styles.css`.                                                                                       | The first version loaded four recent repositories. AI ran syntax and Firefox checks. The student then requested named portfolio projects instead of assignments; the original AI version was retained externally before that revision.                                                                                                                                                  |
| A02 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Select portfolio repositories and add combined search/sorting.                                                                      | `index.html`, `js/script.js`, `css/styles.css`.                                                                                       | At the student's direction, AI selected `notesAPI`, `Book-Library`, and `Contact-Book`, and added A–Z / Z–A sorting beside the inherited search. Tests covered filtering while sorting, clearing, empty results, API failures, and exact narrow viewports.                                                                                                                              |
| A03 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Add the C server and improve contact validation.                                                                                    | `index.html`, `js/script.js`.                                                                                                         | At the student's direction, AI added `HTTP-Server`. AI added whitespace-only checks, error focus, preserved invalid input, and cleared stale feedback. Firefox tests covered native validation, both whitespace rules, Arabic input, reset, and all four live repositories.                                                                                                             |
| A04 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Optimize existing screenshots without redesigning the page.                                                                         | `assets/images/Bookly.webp`, `assets/images/NotesAPI.webp`, `index.html`, `README.md`; replaced PNGs removed from application assets. | AI compared PNG/WebP candidates and selected 1440px-wide WebP at quality 90. Combined size fell from 633,040 to 85,786 bytes (86.45%). Originals, candidates, and optimized outputs were retained externally. Firefox verified decoding and unchanged image display height.                                                                                                             |
| A05 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Draft Assignment 3 documentation.                                                                                                   | `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md`.                                                            | AI replaced outdated Assignment 2 descriptions with the actual features, setup, limitations, tests, and usage log. A separate 33-check static/documentation run passed. The original AI draft left the declaration unconfirmed; existing name/date fields were preserved unchanged during packaging. Personal reflection and factual review remain student responsibilities.            |
| A06 | OpenCode / GPT-6.1 Sol                                                                  | 2026-11-21                                       | Generate verification scripts, retain artifacts, and prepare a refreshable evidence ZIP.                                            | External `verification/`, `artifacts/`, `conversations/`, exporter, manifest, and ZIP; this report's evidence status.                 | AI ran verification and preserved intermediate outputs. The exporter reads the full recorded session, preserves visible text verbatim, includes tool activity, and excludes private reasoning/system instructions. ZIP CRCs, file hashes, and text preservation were checked. The unchanged earlier evidence ZIP is included. Refresh after the final relevant reply before submission. |

## Benefits and challenges

### Benefits

- Reusing the existing HTML/CSS kept the additions small and consistent with Assignment 2.
- The discussion let the student choose meaningful repositories rather than accept the first API output.
- The code walkthrough connected JavaScript concepts to specific working features.
- Automated tests covered network failure, retry, filtering/sorting interactions, and whitespace validation, not only the happy path.
- Comparing actual image candidates produced a measurable payload reduction without changing the layout.

### Challenges and limitations

- The first API approach displayed recent assignments rather than the intended projects; it was revised after student feedback.
- GitHub can fail or rate-limit requests. The implementation handles this but cannot guarantee availability.
- Automated tests cover Firefox here, not every browser, device, or assistive technology. No Lighthouse/PageSpeed score has been obtained.
- AI can draft code and explanations but cannot certify the student's understanding, personal testing, or completeness of evidence. Those require student confirmation.

## Learning outcomes — student reflection required

The walkthrough explained these concepts in the context of the implementation:

- `async`/`await`, `fetch()`, JSON parsing, `map()`, and `Promise.all()` for concurrent API requests.
- Explicit HTTP error checks, `try...catch...finally`, timeouts, and retry feedback.
- `Array.from()`, `localeCompare()`, `reverse()`, and moving existing DOM cards without losing their filtered state.
- Native form checks plus `trim()`, early returns, and focus for whitespace-only errors.
- Persistent theme state versus temporary search, sort, and feedback state.
- Safe API text rendering and development-time image compression.

learnt how to compress images and how link my github and git images from it and learnt how to sort ascsendingly and descendingly

## Responsible use and modifications

The student directed the scope, required approval before major steps, chose the displayed projects, requested the C server addition, and asked for explanations before documentation. These are genuine student decisions; the implementation changes in this session were applied by AI.

The AI changes reused the student's existing structure, avoided new runtime dependencies, used safe text insertion for API data, and kept the contact form's demonstration limits explicit. AI-generated versions were preserved outside the repository so they can be distinguished from later student edits.

Existing changes to the declaration name/date fields were preserved, and the earlier AI-prepared version remains in the artifacts. No independent student application-code modifications or personal browser-test results have been confirmed in this conversation. Record actual adaptations and verification here after review; do not claim changes or understanding that have not occurred. Review and adapt the generated work rather than submit unreviewed output as solely your own work.

## Evidence package — snapshot prepared; final refresh required

Required submission filename: `202460820-AbdulrahmanKhatib-assignment3-ai-evidence.zip`.

The evidence folder and generated ZIP are next to the repository, outside Git:

- Folder: `../202460820-AbdulrahmanKhatib-assignment3-ai-evidence/`
- ZIP: `../202460820-AbdulrahmanKhatib-assignment3-ai-evidence.zip`

The prepared ZIP includes:

- `conversations/`: C01's full recorded user text and visible assistant text, copied without rewriting or shortening, plus ordered tool inputs/results in companion JSON. C00 preserves the earlier Assignment 2 transcript unchanged.
- `artifacts/`: the original AI-produced code/document versions before student edits, intermediate revisions, and image outputs. The working snapshots include the initial GitHub section, selection/sorting revision, four-repository/form revision, image optimization, and documentation draft.
- `verification/`: scripts, results, size measurements, and screenshots supporting the reported checks.
- `inherited/`: the unchanged earlier Assignment 2 evidence ZIP and its AI report.
- `submission-snapshot/`: the current repository files, separate from original AI artifacts.
- A manifest with export time, scope, model identifiers, message counts, and SHA-256 checksums; a refresh helper and instructions.

The exporter checks public text against OpenCode's complete session export and verifies archive CRCs and file hashes. It excludes internal system instructions, private model reasoning, and provider-native payloads; it does not summarize visible conversation text. The previous ZIP's original completeness has not been independently certified.

Every ZIP is an as-of-export snapshot and cannot contain future messages. After the final relevant reply, run this command from the repository folder:

```sh
python3 ../202460820-AbdulrahmanKhatib-assignment3-ai-evidence/refresh-evidence.py
```

This updates the conversation, submission snapshot, manifest, and sibling ZIP without changing application files or running Git commands. Refresh again after student file changes. Add any further AI conversations separately; the helper exports only C01. Verify the final ZIP before submission rather than assume an earlier snapshot includes later replies.

Do not commit conversation logs, intermediate artifacts, or the ZIP. Existing `.gitignore` rules exclude the suggested evidence directories and `*-ai-evidence.zip` filenames.

## Commit attribution

No repository creation, staging, commits, or pushes were performed by the assistant. When the student makes commits containing AI-assisted work, include an attribution trailer such as:

```text
Assisted-by: OpenAI GPT-6.1 Sol via OpenCode
```

## Student review checklist

- [ ] Review the submitted code and add your own learning reflection and actual adaptations.
- [ ] Personally run the app and record the checks you performed.
- [ ] Check the usage log for any additional AI tools or conversations.
- [ ] Refresh after the final relevant reply and verify complete conversations and intermediate artifacts in the final ZIP.
- [ ] Confirm the ZIP filename and submit it with the repository link on Blackboard.
- [ ] Verify the declaration below against the final evidence and confirm its statements are true.

## Declaration

The required text and existing name/date fields are preserved below. The assistant did not sign on the student's behalf. The student must ensure the final evidence is complete and that all statements are true before submission.

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

- Name: Abdulrahman Khatib
- Student ID: 202460820
- Draft date: 2026-11-21
- Date confirmed: 2026-11-21
- Student signature/confirmation: Abdulrahman Khatib
