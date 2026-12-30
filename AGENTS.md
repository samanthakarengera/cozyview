# AGENTS.md

## Project
Cozy View: a virtual windowsill to manage houseplants and watering. Runs fully in the browser.
Read docs/specification.md before changing anything.

## Stack
HTML, CSS and JavaScript (ES modules). No framework, no back end. Data in localStorage.

## Planned structure
- index.html: page markup
- css/style.css: styling and animations
- js/rules.js: business logic (no DOM, no storage)
- js/storage.js: localStorage and example data
- js/plantArt.js: SVG drawings of the plants
- js/ui.js: rendering and form messages
- js/main.js: connects events to the other modules
- tests/rules.test.js: tests for js/rules.js


## Not allowed / Conventions
- API keys, personal data, or libraries without asking first.
- Write one signature per function. No aliases, extra argument orders or unused exports.