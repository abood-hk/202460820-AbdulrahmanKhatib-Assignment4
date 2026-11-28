# Abdulrahman Khatib — Portfolio

SWE363 · Assignment 4: Personal Web Application · Student ID: 202460820

A responsive portfolio for sharing my work in web development and systems
programming. It showcases Book Library (Bookly), Contact Book, HTTP Server in C,
and Note API.

**[Open the live portfolio](https://abood-hk.github.io/202460820-AbdulrahmanKhatib-Assignment4/)**
· [GitHub repository](https://github.com/abood-hk/202460820-AbdulrahmanKhatib-Assignment4)
· [Deployment instructions](docs/technical-documentation.md#deployment)

## What's new in Assignment 4

- **Project explorer:** Four project cards show a technical highlight and a
  direct source link. Title search, technology filtering, and alphabetical
  sorting work together.
- **Readable dark-mode buttons:** Filled buttons use the same high-contrast
  colours in either theme, including when switching themes.
- **Safer contact demo:** The form starts disabled and only becomes available
  once JavaScript can intercept submission. It validates input without sending
  or storing messages.

The site also includes live repository details from GitHub, a light/dark theme
that remembers the visitor's choice, and a greeting based on local time.

## Run locally

You need a modern browser and Python 3 (or another local HTTP server). There is
no dependency installation, build step, API key, or backend.

1. Clone or download the repository, or use your existing local copy.
2. In a terminal, open the folder containing `index.html` and run:

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

3. Open <http://127.0.0.1:8000/>. Stop the server with `Ctrl+C` when finished.

If port 8000 is in use, change it to 8001 in both the command and the URL.
VS Code Live Server is another option. JavaScript is needed for the interactive
controls, and an internet connection is needed for the live GitHub section.

## How to use the site

| What you want to do | How to do it |
| --- | --- |
| Browse by technology | In **Projects**, select **C** to see only the HTTP Server. |
| Combine filters | Search for `Book` and select **TypeScript** to see Bookly and Contact Book. The count updates as you change either filter. |
| Change the order | Choose **Title: A–Z** or **Title: Z–A**. **Clear filters** resets the search and technology selection while keeping the sort order. |
| Read live repository details | Scroll to **Selected repositories**. If GitHub is unavailable, use **Try again** or follow a source link from a project card. |
| Change the theme | Use the theme button in the header. The selection is remembered on the same site if browser storage is available. |
| Try the contact demo | Enter sample details and select **Validate message**. Invalid details stay available for correction; valid details clear the form. No message is sent. |

## Project structure

```text
.
├── index.html
├── css/styles.css
├── js/script.js
├── assets/images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── VideoDemo.webm
├── README.md
└── .gitignore
```

## Presentation

- [Presentation slides (PDF)](presentation/slides.pdf)
- [Recorded demo (WebM, 6:09)](presentation/VideoDemo.webm)

The slides cover the project explorer, the site's architecture, the contrast
fix, and the limitations of the contact form.

## Verification and AI assistance

The Assignment 4 changes were checked in Firefox 158.0 at phone, tablet,
and desktop widths. Checks covered the live GitHub API, simulated failure
and retry, filter combinations, and the form with JavaScript disabled.
The student also reported completing final testing. See the
[technical documentation](docs/technical-documentation.md#verification)
for the recorded results.

OpenAI GPT-6.2 Sol via OpenCode assisted with planning, coding, verification,
documentation, and the presentation slides. The site reuses AI-assisted work
from earlier assignments. The [AI usage report](docs/ai-usage-report.md)
records this assistance and the required declaration.

## Submission

Submit the public repository link and
`202460820-AbdulrahmanKhatib-assignment4-ai-evidence.zip` on Blackboard.
Submit the recording through the course's presentation instructions. The
evidence ZIP is kept outside Git.
