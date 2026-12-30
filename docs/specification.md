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

Halves round up: Pothos, July, medium: 6 x 0.75 x 1.0 = 4.5, so 5 days.

Season boundary (Monstera, medium): watered 2027-02-28 gives 11 days, watered 2027-03-01 gives 7 days.

The interval is recalculated from the last watering date when species or light is edited.

### 2. Plant status
due date = last watered + interval.
- happy: today is before the due date
- thirsty: today is 0 to 2 days after the due date (slightly drooping)
- wilting: today is 3 or more days after the due date (fully drooping)

Example: Monstera, medium, watered 2026-12-01, due 2026-12-12.
12-11 happy, 12-12 thirsty, 12-14 thirsty, 12-15 wilting.

A plant watered today is always happy. "Today" is passed to the rules as a value, so tests do not depend on the real date.

### 3. Windowsill limit
The windowsill holds at most 8 plants. Adding a ninth shows a message. Editing still works when it is full. After deleting a plant, a new one can be added.

## Edge cases
- Name empty or only spaces: rejected
- Name longer than 30 characters: rejected (30 is allowed)
- Last watered date empty, not a real date or in the future: rejected (today and any past date are allowed)
- Unknown species or light value: rejected
- Nothing saved yet (first visit): show the example plants
- Broken data in localStorage, including one invalid plant: the app does not crash and shows the example plants
- A user deletes all plants: the saved empty list stays empty after reload
- Spaces at the start and end of a name are removed before checking and saving
- The example plants show one happy, one thirsty and one wilting plant
- If the browser cannot save, the app shows a message and keeps working
- A saved list with more than 8 plants counts as broken data
- Dates are calendar days, so daylight saving time and leap years do not shift them
  - Daylight saving: Monstera, medium, watered 2027-03-25, due 2027-04-01
  - Leap year: Monstera, medium, watered 2028-02-25, due 2028-03-07