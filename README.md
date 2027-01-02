# Cozy View

## Goal

Cozy View is a browser-based virtual windowsill that helps people remember to
water their houseplants. Users can add, view, edit, delete and water up to eight
plants. The app calculates watering intervals from species, light level and the
last watered date, then displays each plant as happy, thirsty or wilting.

## Strong point

The strong visual feature is that thirsty plants visibly droop, wilt and change
colour. Watering a plant restores the drawing to its happy state. Plant information
and status are also available in text, and the interface adapts from phones to
larger screens.

## Live link

<https://samanthakarengera.github.io/cozyview/>

## Start locally with Live Server

1. Open the `cozyview` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.html`.
4. Right-click inside the editor and choose **Open with Live Server**, or use the
   Live Server button shown by the extension.
5. Open the local address Live Server provides. The app is static and does not
   require a build step or a back end.

Cozy View uses JavaScript modules, so opening `index.html` through a local server
is preferable to opening it through a `file://` URL.

## Test

Node.js and npm are required.

```sh
npm test
```

The test command uses `node --test` and discovers the test files in `tests/`.

## Project files

| File | Task | Uses |
|---|---|---|
| `index.html` | Provides the page structure, plant grid, form, labels and module entry point. | `css/style.css`, `js/main.js` |
| `css/style.css` | Styles the responsive desktop/mobile layout, plant cards, form, buttons, status colours and reduced-motion behavior. | `index.html`, CSS custom properties and animation |
| `js/main.js` | Coordinates startup, form submissions, editing, watering, deletion, storage updates and in-memory state. | `rules.js`, `storage.js`, `storageAdapter.js`, `validation.js`, `ui.js`, browser DOM |
| `js/rules.js` | Implements watering intervals, calendar due dates, plant status and the eight-plant limit. | JavaScript `Date`, UTC calendar calculations |
| `js/storage.js` | Loads and validates saved plants, creates first-visit examples and saves JSON through a storage adapter. | `rules.js`, `validation.js`, `js/storageAdapter.js` |
| `js/storageAdapter.js` | Safely accesses browser localStorage and marks storage as unavailable when reads or writes fail. | Browser `localStorage`, browser storage errors |
| `js/validation.js` | Checks names, species, light levels and last watered dates and returns field messages. | `rules.js` |
| `js/plantArt.js` | Creates inline SVG drawings for all five species and their happy, thirsty and wilting postures. | `rules.js`, browser DOM/SVG APIs |
| `js/ui.js` | Renders plant cards and actions, updates counts and form/status messages. | `rules.js`, `plantArt.js`, browser DOM |
| `tests/rules.test.js` | Tests intervals, season and light factors, due dates, statuses and the plant limit. | Node.js `node:test`, `js/rules.js` |
| `tests/storage.test.js` | Tests example data, loading, saving, trimming, broken data and blocked storage. | Node.js `node:test`, `js/storage.js`, `js/rules.js` |
| `tests/storageAdapter.test.js` | Tests browser localStorage access and unavailable-storage tracking. | Node.js `node:test`, `js/storageAdapter.js` |
| `tests/validation.test.js` | Tests names, species, light levels and real, past or future dates. | Node.js `node:test`, `js/validation.js` |
| `tests/plantArt.test.js` | Tests distinct SVG species and happy, thirsty and wilting postures. | Node.js `node:test`, `js/plantArt.js`, a fake SVG DOM |
| `package.json` | Defines the ES-module package and the `npm test` command. | npm scripts, Node.js test runner |
| `.gitignore` | Keeps local dependencies and personal/environment files out of Git. | Git ignore rules |
| `LICENCE` | Provides the project licence and copyright notice. | MIT License |
| `docs/specification.md` | Defines the required behavior, rules, edge cases and deliberate exclusions. | Project requirements |
| `docs/decisions/001-svg-plants.md` | Records why plant drawings use inline SVG rather than CSS, image files or libraries. | `js/plantArt.js`, SVG |
| `docs/decisions/002-browser-only.md` | Records the browser-only architecture and the consequences of not having a back end. | Browser APIs and localStorage |
| `docs/decisions/003-local-storage.md` | Records the choice of localStorage and its persistence and failure behavior. | Browser `localStorage`, `js/storage.js` |
| `.github/skills/pre-commit-check/SKILL.md` | Describes the repository pre-commit check: tests, diff review and sensitive-data checks. | npm, Git, GitHub Copilot |
| `README.md` | Explains the project, setup, testing, file responsibilities, sources and AI use. | Markdown |
| `AGENTS.md` | Gives maintainers and coding agents project conventions and the actual structure. | Project specification and source files |

There are no runtime libraries or external assets. The interface uses system fonts
(Georgia, Times New Roman, Trebuchet MS and Arial), browser DOM APIs, inline SVG
and browser localStorage.

## Sources

- The behavior and business rules come from
  [`docs/specification.md`](docs/specification.md).
- The browser-only and storage decisions come from the records in
  [`docs/decisions/`](docs/decisions/).
- Plant drawings are original SVG drawings created for this project.
- Browser platform behavior uses standard Web APIs:
  [DOM](https://developer.mozilla.org/docs/Web/API/Document_Object_Model),
  [SVG](https://developer.mozilla.org/docs/Web/SVG),
  [JavaScript modules](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Modules),
  and [`localStorage`](https://developer.mozilla.org/docs/Web/API/Window/localStorage).

## Licence

The project is licensed under the MIT License. The full terms are in
[`LICENCE`](LICENCE). Copyright belongs to Samantha Karengera.

The original SVG plant drawings and application source are covered by this
project licence unless a future file explicitly says otherwise. No third-party
runtime library or downloaded artwork is included. System fonts remain subject
to their own operating-system licences.

## AI use

The plant drawings (SVG code in `js/plantArt.js`) were generated with GitHub
Copilot. GitHub Copilot in Visual Studio Code was also used as a coding and
documentation assistant, including while preparing this documentation. Copilot
SDK in VS Code and GitHub Copilot were the AI tools used. Other project tools
were VS Code Live Server for local preview and Node.js/npm with `node --test`
for automated tests. The project was not generated wholesale by AI; source code
and documentation were reviewed and tested by the maintainer. AI tools do not
replace the project's MIT licence or ownership of the original work.