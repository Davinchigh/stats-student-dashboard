# Architecture

Class Planner is a small React app that runs entirely in the browser. A student uploads a timetable, then the dashboard shows the next class, today's list, the week grid, and assignments. Nothing is sent to a server. Saved data lives in `localStorage`.

This note describes how the code is organised after the restructure, and why each layer exists.

## How a change flows

1. A page or component asks a hook for data or a clock tick.
2. The hook reads or writes through the API layer (browser storage, file download, spreadsheet reading).
3. Pure library functions turn stored records into "next class", grouped tasks, calendar text, and so on.
4. Presentational components render that result. They do not load files or talk to `localStorage` themselves.

If you are looking for a bug, start at the page, then follow the hook, then the library function that computed the value on screen.

## Layers

### Types and constants (`src/types`)

Owns the shapes of the data: a class session, a task, a programme, and the saved `AppData` object. Also owns the day names and the lists of session types and task kinds, because those lists belong with the types they describe.

Why: every other layer can import one place for "what a class looks like" without pulling in React or storage.

### Sample data (`src/data`)

Owns the example timetable, coursework, and seminar used by "Try a sample timetable".

Why: sample content is data, not UI and not scheduling logic. Keeping it separate makes the dashboard easier to try without mixing demo rows into the import parser.

### Library (`src/lib`)

Owns pure functions:

- `time.ts` parses and formats days, times, durations, and due dates.
- `schedule.ts` finds the next class, groups tasks, lists courses, finds free gaps, and builds the week numbers.
- `importTimetable.ts` turns spreadsheet rows into class sessions and reports skipped rows and clashes.
- `ics.ts` builds a calendar file from the timetable.
- `validate.ts` accepts saved data or a backup only when it has the expected shape.
- `id.ts` makes a new id for a class, task, or programme.

Why: these functions take inputs and return outputs. They can be tested without a browser UI, which is why the Vitest files sit next to them.

### API and data access (`src/api`)

Owns talking to the outside world from the browser:

- `storage.ts` loads and saves planner data in `localStorage`.
- `theme.ts` loads and saves the light, dark, or device theme choice.
- `files.ts` reads an uploaded `.csv` or `.xlsx` timetable into rows.
- `download.ts` starts a file download for a calendar export or a JSON backup.

Why: storage keys, file readers, and download clicks are easy to get wrong if they are copied into components. One module per kind of I/O keeps those details in one place.

### Hooks (`src/hooks`)

Owns React state that more than one screen needs:

- `useAppData` keeps the planner data in memory and writes it back through storage.
- `useNow` ticks once a minute so countdowns and the "now" line stay current.
- `useTheme` holds the theme choice and applies it to the page.
- `useToast` shows a short status message after save, import, or export.

Why: components stay easier to read when they receive values and callbacks instead of setting up effects and timers.

### Presentational components (`src/components`)

Owns the UI pieces. Each file is one widget or a small group that belongs together:

- Layout: header, save-error banner, toast.
- Dialogs: the shared modal shell, plus the import, class, programme, and data dialogs.
- Forms: add or edit a class, a programme, or a piece of work.
- Timetable: next class, week numbers, today, programmes, week grid, phone day list.
- Tasks: the assignment list and one row.
- Import: file drop zone and the preview before a timetable is saved.
- Theme: the theme button.

Why: a reader can open one file and see one job. Larger screens used to mix markup for several jobs, which made it hard to change one part without reading the rest.

### Pages (`src/pages`)

Owns the two screens:

- `WelcomePage` is shown when there is no timetable yet. It offers upload, a sample, or adding a class by hand.
- `DashboardPage` is the week view: numbers, next class, today, assignments, and the timetable grid.

Why: a page decides which widgets appear and in what order. It does not parse spreadsheets or write storage.

### App shell (`src/App.tsx`)

Owns wiring: load data, keep the clock, choose welcome or dashboard, open the right dialog, and pass callbacks down.

Why: there is still one place that knows how the screens and dialogs connect, without that file also drawing every form and list.

### Entry and styles

- `src/main.tsx` mounts the React tree.
- `src/index.css` holds the visual design. Class names in the components match this file, so the look stays the same.
- `index.html` loads the app and applies a saved theme before first paint, so the page does not flash the wrong colours.

## What stays the same

The restructure does not change what the student sees or can do. Storage keys, timetable parsing, scheduling rules, calendar export, and CSS class names stay as they were. Tests still cover time parsing, import, clashes, free gaps, week numbers, and the calendar file.

## Where to look

| If you want to... | Open |
| --- | --- |
| Change a data shape | `src/types/planner.ts` |
| Change how a messy spreadsheet is read | `src/lib/importTimetable.ts` and `src/lib/time.ts` |
| Change next class or due-date grouping | `src/lib/schedule.ts` |
| Change where data is saved | `src/api/storage.ts` |
| Change a screen layout | `src/pages/` |
| Change one widget | `src/components/` |
| Change colours or spacing | `src/index.css` |
