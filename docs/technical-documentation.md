# Technical Documentation

## Overview

This Assignment 3 portfolio uses semantic HTML, CSS, and browser JavaScript. It connects directly to the public GitHub REST API. There is no framework, build process, database, or message-delivery backend.

The page layout, time-based greeting, footer year, theme persistence, basic form, and title search were inherited from Assignments 1 and 2. Assignment 3 adds selected GitHub repositories, alphabetical sorting, whitespace validation, and image optimization while retaining the existing design.

## Files

| File | Responsibility |
| --- | --- |
| `index.html` | Page sections, two featured project cards, labeled controls, GitHub container, and feedback messages. |
| `css/styles.css` | Shared card styles, theme variables, responsive grids, focus indicators, and transitions. |
| `js/script.js` | API requests, search, sorting, validation, theme persistence, greeting, and footer year. |
| `assets/images/` | Two optimized WebP screenshots; no original PNGs are shipped. |
| `docs/ai-usage-report.md` | AI usage log, evidence details, and student declaration. |

## GitHub API integration

Endpoint: `GET https://api.github.com/repos/abood-hk/{name}`.

The `repositoryNames` array selects `notesAPI`, `Book-Library`, `Contact-Book`, and `HTTP-Server`. Selection is fixed, but each repository's name, description, and main language are fetched live. No API key is embedded or needed for these public repositories.

`loadRepositories()` runs once when the script loads and again when Try again is clicked:

1. Display loading feedback, hide Retry, clear earlier cards, and set `aria-busy="true"`.
2. Create an `AbortController` and a ten-second timeout for the whole batch.
3. Use `map()` to start four requests and `Promise.all()` to await them together, preserving selection order.
4. Check `response.ok`; HTTP errors such as 403 and 404 do not automatically reject `fetch()`.
5. Parse JSON, create the cards, and display the number loaded.
6. On any failure, cancel the remaining requests, clear the list, display a friendly message, and reveal Retry.
7. In `finally`, clear the timeout and mark the list as no longer busy.

API strings are inserted using `textContent`, not `innerHTML`. Missing descriptions and languages receive fallback text. Repository links use a fixed HTTPS GitHub base and URL-encoded names.

The section is all-or-nothing: if one repository fails, no partial list is shown. Each load attempt makes four requests; there is no custom cache. GitHub may rate-limit unauthenticated requests. The profile link remains available if the API fails, and a `noscript` message explains the JavaScript requirement.

API reference: [GitHub REST API — Get a repository](https://docs.github.com/en/rest/repos/repos#get-a-repository).

## Combined project search and sorting

These controls apply only to the two screenshot cards inside `#project-list`, not to the GitHub cards. Search checks titles, not descriptions or technologies.

- An `input` listener normalizes the search using `trim().toLowerCase()`.
- Each heading is matched using `includes()`. Its nearest `.project-card` is shown or hidden.
- A hidden-card counter controls the no-results message. Clearing the query matches every title.
- `sortProjects()` converts the heading NodeList into an array using `Array.from()`.
- `sort()` and `localeCompare()` arrange titles A–Z; `reverse()` produces Z–A.
- `append()` moves each existing card into order. It does not clone cards or change their `hidden` values, so the current search remains active.

Sorting runs on dropdown changes and once at startup so the initial cards match the default A–Z option. New featured cards should follow the existing HTML structure with one `h3` title per card. The headings are selected once at startup; adding cards dynamically would require refreshing that selection.

## Application state

| State | Representation | Persists after reload? |
| --- | --- | --- |
| Theme | `.dark` on `body`, button text, `aria-pressed`, and localStorage key `theme`. | Yes, if storage is available. |
| Search and sort | Input/dropdown values, card visibility, and DOM order. | No; initial search is empty and sort is A–Z on a fresh load. |
| API loading | Status text, Retry visibility, and `aria-busy`. | No; repositories are fetched again on load. |
| Form feedback | Field values and the status paragraph. | No; the application does not save contact details. |

The saved theme value is `dark` or `light`. CSS variables provide the colors for both existing and new controls. Storage access uses `try...catch`; if it fails, theme switching remains available for the current visit and a visible message explains that the preference could not be loaded or saved. Storage is specific to the site's origin, including hostname and port.

## Demonstration form

1. Native HTML validation checks `required` fields and `type="email"` before the submit handler runs.
2. `preventDefault()` stops normal submission and navigation.
3. JavaScript checks `nameInput.value.trim()` and `messageInput.value.trim()` for whitespace-only text.
4. A failed check displays a specific message, focuses the field, and returns before success or reset. Entered values remain available for correction.
5. Valid input displays an explicit demo confirmation and resets the form.

`clearFormStatus()` removes outdated feedback on input and native validation failures. The `invalid` listener uses capture because invalid events from the fields do not bubble. Feedback uses an `aria-live="polite"` region.

With JavaScript enabled, no contact data is sent or saved by the application. This is not an email service. Native email validation checks basic format, not whether an address exists. A future real service would also require server-side validation. Do not use the demo form with JavaScript disabled: its submit-prevention handler would not run.

## Performance and image optimization

Both screenshots were proportionally resized with Pillow's LANCZOS filter and converted to WebP at quality 90. This was a development-time conversion; the website does not require Python or Pillow to display the images.

| Image | Original PNG | Optimized WebP | Final dimensions |
| --- | ---: | ---: | --- |
| Bookly | 546,842 bytes | 70,134 bytes | 1440 × 713 |
| NotesAPI | 86,198 bytes | 15,652 bytes | 1440 × 715 |
| **Total** | **633,040 bytes** | **85,786 bytes** | **86.45% smaller** |

- Original PNGs were backed up outside the repository, then removed from application assets.
- Correct `width` and `height` attributes describe the optimized files; the existing CSS keeps the image area at 220px high.
- `loading="lazy"` lets the browser defer offscreen images; `decoding="async"` requests asynchronous decoding.
- Existing card styles are reused, and no third-party JavaScript libraries or fonts are loaded.
- Sorting moves existing DOM elements instead of recreating them, and API requests run concurrently.

This measures reduced image payload, not a measured page-speed improvement. No Lighthouse or PageSpeed audit has been run, and no score is claimed.

## Layout, accessibility, and motion

- Shared CSS Grid styles give cards two columns on wider screens and one at 700px and below.
- Search and sorting sit side by side on wide screens and stack on narrow screens.
- Controls have visible labels and focus indicators. The decorative search icon is hidden from assistive technology.
- Search/sort use `aria-controls`; API and no-results feedback use status regions.
- API names can wrap to avoid horizontal overflow.
- The existing reduced-motion media query disables smooth scrolling and specified transitions.
- Section scroll margins account for the sticky header; screenshots have alternative text.

## Other dynamic content

The greeting uses the visitor's local hour: morning before 12, afternoon before 18, and evening afterward. The footer year uses the current date. Neither feature requires a network request.

## Verification

Verification date: 2026-11-21.

The assistant ran 50 automated checks on the final application in headless Firefox 158.0. These results replace the inherited Assignment 2 test claims; they are not student-run checks. The verification scripts, results, image-size measurements, and screenshots are retained outside the repository for the evidence package.

| Area | Checks completed | Result |
| --- | --- | --- |
| GitHub success | All four selected cards, valid links, fallback text, C language, safe text rendering, and a real API request. | Passed. |
| API errors | Simulated HTTP failure, offline request, invalid JSON, timeout, one-repository failure, and retry without duplicates. | Passed. |
| Search/sort | Initial A–Z, Z–A, search while sorted, sort while filtered, clearing search, no matches, case/space normalization, and no duplicated cards. | Passed. |
| Form | Required fields, malformed email, whitespace-only text, error focus, preserved values, valid padded text, reset, stale feedback, and Arabic input. | Passed. |
| State | Theme restoration after reload; form details not written to localStorage. | Passed. |
| Images | Both WebP files decode, dimension attributes match, 220px display height remains unchanged, and loading/decoding attributes are set. | Passed. |
| Responsive layout | Exact 320px, 390px, 768px, and 1440px viewports, no horizontal overflow, and correct search/sort column count. | Passed. |

The exact narrow viewports were set through WebDriver BiDi because desktop Firefox window resizing has a minimum width. Desktop and mobile screenshots were also inspected.

A separate run passed 33 static/documentation checks, including JavaScript syntax, unique IDs, labels, ARIA targets, local assets and links, image measurements, the exact declaration wording, evidence ignore rules, and confirmation that this documentation step did not change the approved application. These are separate from the 50 browser assertions.

Chrome, Edge, Safari, physical devices, screen-reader announcements, a full keyboard audit, and Lighthouse/PageSpeed have not been verified. Storage-denied and reduced-motion behavior were inherited but were not rerun in this Assignment 3 browser suite.

## Manual checks before submission

1. Follow the README setup instructions and personally check search, sorting, API feedback, theme reload, and the form.
2. Check another major browser, Tab navigation, and both themes at mobile/desktop widths.
3. In Chrome or Edge DevTools, open Lighthouse, run a mobile navigation audit, and record the browser, date, URL, and actual scores. Save the report outside the repository. PageSpeed Insights is an alternative after deployment.
4. Review any findings rather than treating a score as proof that every feature works.
5. Complete the AI report's student review, verify the declaration, and refresh the separate evidence ZIP after the final relevant reply. The helper and ZIP are outside the repository; see the AI report for the command.

## Known limitations

- JavaScript is required for the interactive controls, GitHub cards, and safe demo-form handling. Static featured content and the GitHub profile link remain available without it.
- API availability, network access, public visibility of the selected repositories, and GitHub rate limits affect the live section.
- Theme persistence depends on browser storage permissions; search/sort choices are not saved by the application.
- The contact form has no delivery backend.
- No live deployment or full cross-browser compatibility is claimed.
