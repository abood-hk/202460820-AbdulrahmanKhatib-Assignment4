# Abdulrahman Khatib — Portfolio

Assignment 3: Advanced Functionality · SWE363 · Student ID: 202460820

## Project description

A responsive personal portfolio built with HTML, CSS, and plain JavaScript. It builds on Assignment 2 by adding live GitHub repository information, alphabetical project sorting, stronger contact-form validation, and smaller project screenshots. No framework or backend is required.

## Features

- Live GitHub details for `notesAPI`, `Book-Library` (Bookly), `Contact-Book`, and `HTTP-Server` (C).
- Loading feedback, a ten-second request timeout, friendly API errors, and a retry button.
- Project-title search and A–Z / Z–A sorting that work together, with a no-results message.
- Light and dark themes remembered in `localStorage`, with feedback if storage is unavailable.
- A demonstration contact form that checks required fields, email format, and whitespace-only names/messages.
- Optimized WebP screenshots with lazy loading and asynchronous decoding; combined image size reduced by 86.45%.
- A greeting based on the visitor's local time and an automatically updated footer year.
- Responsive layouts, visible labels and keyboard focus, and reduced motion support.

**The contact form is a validation demo, not an email service.** With JavaScript enabled, it prevents submission, displays feedback, and stores no contact details. Search and sorting apply to the two screenshot cards in Projects, not to the separate GitHub cards. Search checks titles only.

## Run locally

You need a modern browser with JavaScript enabled. No npm packages, build step, API keys, or backend are required. An internet connection is needed only for the GitHub section.

1. Download this repository as a ZIP and extract it, or clone it from GitHub.
2. Open a terminal in the project folder.
3. If Python 3 is installed, start a local server:

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

4. Open <http://127.0.0.1:8000> in your browser.
5. Stop the server with `Ctrl+C` when finished.

VS Code Live Server is another option. Use a local HTTP server rather than opening `index.html` directly, so browser storage and network behavior are more consistent.

## Usage

- Type `Book` or `Note` in Search projects to filter the cards.
- Choose Title: A–Z or Title: Z–A. Sorting keeps the active search intact; clearing search restores both cards in the selected order.
- Enter an unmatched title to see the no-results message.
- Open the GitHub section to view live repository descriptions and languages. If loading fails, use Try again or the GitHub profile link. GitHub can temporarily rate-limit public requests.
- Switch themes and reload to check that your preference is remembered when storage is available.
- Try the contact form with empty fields, an invalid email, or spaces-only text. Valid input displays a demo confirmation and resets the fields; rejected input is kept for correction.
- Use Tab to move between interactive controls.

## Project structure

```text
.
├── index.html
├── README.md
├── .gitignore
├── assets/
│   └── images/
│       ├── Bookly.webp
│       └── NotesAPI.webp
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── docs/
    ├── ai-usage-report.md
    └── technical-documentation.md
```

## AI assistance

OpenAI GPT-6.1 Sol, used through OpenCode, assisted with planning, implementation, explanations, image optimization, testing, and documentation. The student approved the feature plan, selected the repositories, requested a C server project, and asked for a code walkthrough. Assignment 2's AI-assisted baseline was reused.

See the [AI usage report](docs/ai-usage-report.md) for the detailed usage log, review status, and required declaration. The student must review and adapt the work, confirm the declaration, and submit the complete AI evidence ZIP separately on Blackboard. Conversation logs, intermediate artifacts, and the ZIP must not be committed.

## Testing and technical details

The final application check passed 50 automated checks in Firefox 158.0, including the live API, simulated API failures, combined search/sorting, form validation, image decoding, and exact 320px, 390px, 768px, and 1440px viewports. These are assistant-run checks, not a claim of student testing or full cross-browser compatibility.

See [technical documentation](docs/technical-documentation.md) for implementation details, image-size measurements, verification coverage, and a manual testing checklist.

Before submission, complete the student review, refresh and verify the separate AI evidence ZIP after the final relevant reply, run a Lighthouse or PageSpeed audit, and check another major browser. No Lighthouse/PageSpeed score or live deployment is claimed.
