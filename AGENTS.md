# AGENTS.md

## Project
Cozy View: a virtual windowsill to manage houseplants and watering. Runs fully in the browser.
Read docs/specification.md before changing anything.

## Stack
HTML, CSS and JavaScript (ES modules). No framework, no back end. Data in localStorage.
Node.js's built-in test runner executes the tests; npm exposes it as `npm test`.

## Structure
- index.html: page markup and module entry point
- css/style.css: responsive styling, states and animations
- js/rules.js: watering intervals, due dates, status and eight-plant limit
- js/storage.js: saved-plant reads/writes, validation and example plants
- js/storageAdapter.js: browser localStorage access and unavailable-storage tracking
- js/plantArt.js: inline SVG drawings for species and statuses
- js/ui.js: DOM rendering and form/status messages
- js/validation.js: plant field validation
- js/main.js: application state and event coordination
- tests/rules.test.js: rules and calendar behavior
- tests/storage.test.js: persistence and broken/blocking storage
- tests/validation.test.js: validation boundaries
- tests/plantArt.test.js: SVG output and posture behavior
- docs/specification.md: authoritative requirements
- docs/decisions/: architecture decision records

## Not allowed / Conventions
- API keys, personal data, or libraries without asking first.
- Write one signature per function. No aliases, extra argument orders or unused exports.
- Keep rule calculations separate from DOM and storage code.
- Preserve browser-only behavior and localStorage best-effort persistence.
- Use UTC calendar arithmetic for watering dates to avoid DST and leap-year shifts.
- Keep `npm test` passing after code changes.
- Do not change product code for documentation-only work.