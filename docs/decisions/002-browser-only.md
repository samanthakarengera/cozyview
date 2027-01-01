# 002: Run the application in the browser

## Context

Cozy View is a small, visual tool for managing houseplants. The specification does
not require accounts, notifications, remote sharing or real botanical advice.
The app only needs to calculate watering dates, validate plant information and
render a windowsill.

## Decision

The application will run entirely in the user's browser. HTML, CSS and JavaScript
provide the interface and all application behavior. Plant data is stored in
browser localStorage rather than on a server.

## What this means

- The browser's JavaScript is the authority for validation, watering intervals,
  plant status and the windowsill limit.
- Users can inspect or change the JavaScript in their browser. They can therefore
  change the rules or bypass validation; browser-only rules are not security
  boundaries.
- Users can inspect, edit or delete the values saved in localStorage. Saved data
  is not protected by server-side authorization or auditing.
- Data belongs to the browser profile and device where it was saved. It is not
  automatically available on another phone or laptop, and it is not shared
  between different browsers or browser profiles.
- Clearing browser data or moving to a browser that has no copy removes or hides
  the local plants. Private browsing and storage restrictions may prevent the
  app from saving them.
- The app can work immediately as a static site. It has no deployment-time
  account or database configuration.

## Files for a real back end

A real account-based or shared application would need server-side equivalents
of the current browser modules:

| Browser file or responsibility | Back-end move |
|---|---|
| js/rules.js | Move the watering interval, due-date and status calculations into server-side rule code and optionally use the same rules as a read-only API response or shared package. |
| js/validation.js | Repeat validation on server endpoints; browser validation remains for a fast user experience. |
| js/storage.js | Replace localStorage access with database repositories or API calls that read and save one user's plants. |
| localStorage plant records | Move to an authenticated database, with server-side ownership and access checks. |
| js/main.js event and form coordination | Replace direct state and localStorage commits with API calls and server response handling. |
| Example-plant and constant data | Move sensitive or consistently enforced configuration to the server, while keeping static public data in the app if useful. |

The HTML, CSS and plant drawing code can remain in the browser. Even in a real
app, user-facing SVG should still be rendered by js/plantArt.js or a
back-end-compatible equivalent. Authentication and browser-only data never remove
the need for a server-side copy of every rule that must be trusted.

## Consequences

- Development and hosting are simpler because no server process or database is
  required.
- Users get a responsive app with no account setup.
- Data and rules cannot be treated as authoritative across devices or users.
- Adding accounts, synchronization or secure rules would require a deliberate
  back-end migration rather than an extra localStorage key.
