# 001: Draw the plants with SVG

## Context
The strong point of Cozy View is visual: you see at a glance whether a plant needs water.
There are five species and three states (happy, thirsty, wilting). The drawings must stay
sharp on phones and laptops.

## Options

| Criterion | CSS shapes | SVG built in JavaScript | Image files |
|---|---|---|---|
| Recognisable species | hard, only simple shapes | good, free paths | good |
| Three states | extra CSS per part | change classes, colours and transforms | 15 separate images |
| Sharpness | sharp | sharp | depends on resolution |
| Animation | per element | per leaf or group | mostly the whole image |
| Licences | none needed | none needed for own drawings | check every image |
| Effort to explain | low | medium: path data is hard to read | low |

## Decision
SVG elements created in js/plantArt.js with document.createElementNS.
It gives recognisable species and lets CSS animate parts of a plant, without libraries
or external files.

## Consequences
- js/plantArt.js is long, and the path coordinates are hard to edit by hand.
- A new species needs a new drawing function and a new entry in js/rules.js.
- The drawings were generated with AI (GitHub Copilot). This is mentioned in README.md.