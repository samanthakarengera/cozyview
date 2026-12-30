# Cozy View: specification

## Purpose
Help people who forget to water their houseplants. The strong point is visual: thirsty plants droop.

## Must have
- Add, view, edit and delete plants (name, species, light, last watered date)
- "Water" button that sets last watered to today
- Data survives a page reload; example plants on first visit
- Input validation with clear messages
- Works on phone and laptop, in at least two browsers

## Maybe
- Day and night view outside the window
- Falling water drops when watering

## Not included
Accounts, back end, notifications, real botanical advice.

## Rules

### 1. Watering interval
interval = round(base days x season factor x light factor), at least 1 day.

| Species | Base days |
|---|---|
| Cactus | 14 |
| Snake plant | 12 |
| Monstera | 7 |
| Pothos | 6 |
| Fern | 4 |

Season (month of the last watering): Mar-May 1.0, Jun-Aug 0.75, Sep-Nov 1.25, Dec-Feb 1.5.
Light: bright 0.8, medium 1.0, low 1.25.

Examples:
- Monstera, December, medium: 7 x 1.5 x 1.0 = 10.5, so 11 days
- Fern, July, bright: 4 x 0.75 x 0.8 = 2.4, so 2 days
- Cactus, January, low: 14 x 1.5 x 1.25 = 26.25, so 26 days

### 2. Plant status
due date = last watered + interval.
- happy: today is before the due date
- thirsty: today is 0 to 2 days after the due date (slightly drooping)
- wilting: today is 3 or more days after the due date (fully drooping)

Example: Monstera, medium, watered 2026-12-01, due 2026-12-12.
12-11 happy, 12-12 thirsty, 12-14 thirsty, 12-15 wilting.

### 3. Windowsill limit
The windowsill holds at most 8 plants. Adding a ninth shows a message. Editing still works when it is full.

## Edge cases
- Name empty or only spaces: rejected
- Name longer than 30 characters: rejected (30 is allowed)
- Last watered date empty or in the future: rejected (today is allowed)
- Unknown species or light value: rejected
- Broken data in localStorage: the app does not crash and shows the example plants
- A user deletes all plants: the list stays empty after reload
- Dates are calendar days, so daylight saving time and leap years do not shift them