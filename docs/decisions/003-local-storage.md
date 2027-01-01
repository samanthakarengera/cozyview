# 003: Store plants in browser localStorage

## Context

Cozy View needs data to survive page reloads and it does not have a back end.
The two practical browser storage options considered here are localStorage and
a JSON file stored locally or supplied by the user.

## Options

| Criterion | localStorage | JSON file |
|---|---|---|
| Reload persistence | Automatic and per browser profile | Only as long as the file is kept and loaded again |
| Setup | No prompt or file access required | Requires file creation, download or file-picker integration |
| Automatic saving | Supported by the browser API | Usually requires a save, download or explicit file update |
| Portability | No: data follows this browser and device | High: the same file can be moved or copied |
| Sharing | Not built in | A user can share the file manually |
| Backup and restore | Limited; browser data can be cleared | Straightforward through file copies |
| Data inspection | Users can inspect it in browser developer tools | Readable in a normal text editor |
| Data changes | Users can edit or delete individual keys | Users can edit any JSON value |
| Error handling | Quota and blocked-storage failures need handling | Invalid, missing or permission-denied files need handling |
| Browser support | Widely supported, but private modes may restrict it | Support varies for direct filesystem APIs; downloads work broadly |
| Security | Protected only by browser origin and profile boundaries | Protected by the user's device and file permissions |
| Implementation effort | Low; the app uses getItem and setItem | Medium or high if it needs reliable automatic open/save behavior |

## Decision

Use localStorage for the current application. Store the complete plant list as
JSON under a single Cozy View key. Read it on startup, validate it and restore
example plants when the saved value is missing or broken. Save the full list after
add, edit, water and delete actions.

The app will treat localStorage as best-effort persistence. If reading or writing
fails, the app will keep the in-memory list working and show the user a status
message.

## Consequences

- Plant data survives normal page reloads without setup or prompts.
- The app remains simple and fully browser-based.
- Data is not synchronized or backed up across devices.
- Users can clear or corrupt browser storage, so startup validation remains
  necessary.
- Moving to a JSON file remains possible as an import/export or backup format,
  but it would add file handling and would not by itself provide account or
  cross-device synchronization.
