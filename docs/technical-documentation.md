# Assignment 4 — Technical Documentation

## Architecture

The portfolio is a static, single-page application built with semantic HTML,
CSS, and plain JavaScript. The browser handles layout and interactions. It
requests public repository details directly from GitHub. The portfolio needs
no application server, build pipeline, database, or API key.

| File                                  | Responsibility                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [`index.html`](../index.html)         | About, four curated project cards, explorer controls, live repository area, and contact demo.                       |
| [`css/styles.css`](../css/styles.css) | Responsive layout, theme colours, control and card styles, focus indicators, and reduced-motion support.            |
| [`js/script.js`](../js/script.js)     | Search, technology filter, sort, GitHub requests, theme persistence, contact validation, greeting, and footer year. |
| `assets/images/`                      | Two optimized WebP screenshots for Bookly and Note API.                                                             |

## Project explorer

The four curated project cards are defined in HTML so their technical
highlights and source links remain available without JavaScript or live
GitHub data. Each card contains a title and a list of technology tags.
JavaScript reads those tags, removes duplicates with a `Set`, and generates
the technology options. Updating a card's tags also updates the filter
choices on the next page load.

`filterProjects()` trims the text query and compares it with each title
without regard to case. A card is visible only if its title matches and it
has the selected technology (unless **All technologies** is selected).
Technology matching is exact. The function changes each card's `hidden`
property and updates a status region with the result count or an empty-state
message.

`sortProjects()` uses `localeCompare()` and moves the existing cards into
title order without changing their visibility. **Clear filters** resets the
search and technology fields, keeps the selected sort order, and moves focus
back to the search field. The controls are hidden until JavaScript is ready.

## Live GitHub repositories

`loadRepositories()` requests the four selected public repositories using
`GET https://api.github.com/repos/abood-hk/{name}`. The requests run in parallel
with `Promise.all()`. The section displays a loading message and uses one
10-second timeout with an `AbortController` per attempt.

The code checks `response.ok` before reading the JSON. When all requests
succeed, it renders their names, descriptions and main languages. API text
is inserted with `textContent` and missing descriptions or languages receive
fallback text. If any request fails, the section clears the live cards and
shows a message with **Try again**. The static project cards and GitHub
profile link remain available. Unauthenticated GitHub requests can be
rate-limited.

## Theme and state

The theme button toggles a class on `body`; CSS variables set the active
colours. Its `light` or `dark` value is saved under the `theme` key in
`localStorage`. If storage is unavailable, the visitor can still switch
themes for the current visit. Search, sort and form inputs are not
persisted by the application. The greeting and footer year use the
visitor's local date and time.

## Contact validation

The form fields are hidden and disabled in the initial HTML. JavaScript
registers the no-send submit handler before enabling the controls. If
JavaScript is unavailable, the site explains why the demo cannot be used
and the disabled controls are excluded from browser form submission.

The browser checks required fields and email format. JavaScript uses
`trim()` to catch whitespace-only names and messages, focuses the invalid
field, and keeps the entered data available for correction. A valid attempt
clears the fields and confirms that nothing was sent. The demo has no
message-delivery service and stores no contact data.

## Responsive design and performance

- The explorer controls and project grids stack at widths of 700px and
  below. Interactive controls have visible labels and focus styles, and the
  site respects the browser's reduced-motion preference.
- Filled buttons keep their blue backgrounds and white text across both
  themes. Firefox measurements for the primary button were **5.17:1** at
  rest and **6.70:1** on hover.
- Bookly's WebP screenshot is 70,134 bytes and Note API's is 15,652 bytes,
  or **85,786 bytes combined**. Both declare their dimensions, use lazy
  loading, and request asynchronous decoding. These optimized assets were
  carried forward from Assignment 3.
- The site loads no third-party fonts or JavaScript libraries. The image
  sizes are measured asset sizes; there is no Lighthouse score recorded yet.

## Verification

Assistant-run checks on **2026-11-28** used Firefox 158.0. They included:

| Area                         | Observed result                                                                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project explorer             | Four source links, matching tags, combined title and technology filters, empty results, sorting, and reset behaved as expected.                                                                             |
| GitHub                       | The live API returned four repositories. A simulated failure left the static projects visible, and Retry restored four live cards.                                                                          |
| Contact                      | Required and malformed inputs were rejected; whitespace checks kept the input and focused the relevant field. A valid attempt reset the form. With JavaScript disabled, the form had no submittable fields. |
| Theme and layout             | Dark mode survived reload. The page used the expected layouts at 320px, 390px, 768px, and 1440px with no horizontal overflow.                                                                               |
| Static assets and references | Both screenshots decoded at their declared sizes. JavaScript syntax, local paths, labels, and ARIA references were checked.                                                                                 |

For the final review, test the same flows personally in Firefox and Chrome
or Edge, including keyboard navigation in both themes. Recheck the deployed
site on a narrow and wide viewport and run a mobile Lighthouse audit. Record
the browser, viewport or device, date, and actual results. The Firefox
checks above do not establish support for other browsers or devices.

## Deployment

The target is the public
[Assignment 4 repository](https://github.com/abood-hk/202460820-AbdulrahmanKhatib-assignment4).
GitHub Pages has not been enabled at the time of this update.

1. Push the committed site to the repository's `main` branch. Keep
   `index.html` in the root and asset paths relative to it.
2. On GitHub, go to **Settings → Pages**. Choose **Deploy from a branch**,
   then select `main` and `/ (root)` and save.
3. Open the published URL shown in **Pages** in a private browser window.
   Verify that the assets load, project controls work, and the GitHub
   section and contact demo respond correctly. Add the verified URL to the
   README.
