# Русский A1: flashcards

A small React app for learning A1 Russian vocabulary. 104 words, flashcards, and progress that is saved in your browser (localStorage). No backend, no extra libraries: just React and Vite.

## Run it

You need Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # start the dev server, then open the URL it prints
npm test          # run the unit tests (uses Node's built-in test runner)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## How the code is organised

```
src/
  data/        the word list (plain data, no logic)
  lib/         pure JavaScript: the rules of the app, no React
  hooks/       custom hooks: the glue between React state and the rules
  components/  small display-only pieces (they only receive props)
  views/       the two screens; each one owns its screen's state
  App.jsx      root: picks the screen, holds the shared progress state
  main.jsx     entry point: mounts <App /> into index.html
```

### The idea: keep the rules out of React

Everything that could be wrong (what counts as known, how a deck is built, what a click does to a session) lives in `lib/` as plain functions. Components stay thin, and the rules can be tested without a browser. That is what the `*.test.js` files do.

### Data flow

```
a1Words (data)
    │
  App ── useProgress ── useLocalStorage ── storage.js ── localStorage
    │        │  (progress, stats, markWord, resetProgress)
    │
    ├── Header                         tabs, report clicks upward
    ├── StudyView  (own session state: useReducer + lib/session.js)
    │     ├── Flashcard                shows one word
    │     └── ProgressBar              session position
    └── ProgressView
          ├── ProgressBar              % known
          └── WordList                 every word with a status badge
```

Data flows **down** as props; events flow **up** as callback props (`onAnswer`, `onNavigate`, `onReset`).

### Key decisions

- **Progress lives in `App` (via `useProgress`), session state lives in `StudyView`.** Progress is needed by both screens and must outlive a session. The current card, the flip state and the session score are only relevant while studying, so they stay local.
- **A session is a reducer** (`lib/session.js`). Flip, answer and restart are the only things that can change a session, so they are listed in one place and easy to test. The reducer is pure: shuffling and saving happen in event handlers.
- **The deck is built once per session** and stays fixed. Marking a word "known" never reshuffles the cards you are looking at.
- **Progress is an object keyed by word id**, e.g. `{ 12: { status, timesSeen, lastSeen } }`. Words with no entry are "new". Lookups are direct, and adding words later needs no migration.
- **Word ids are permanent.** Saved progress points at ids, so never renumber or reuse one. Append new words with the next free id.
- **Storage is defensive.** `lib/storage.js` survives missing localStorage (private mode), a full quota and corrupted JSON. `useProgress` also rejects data of the wrong shape.
- **The storage key is versioned** (`russian-a1:progress:v1`) so a future format change can start clean under a new key.
- **Stats are computed from the current word list**, so leftover ids from deleted words can't skew the numbers.
- **The flashcard is a real `<button>`**, so mouse, touch and keyboard all work, and focus returns to the card after each answer.
- **Russian text carries `lang="ru"`** so screen readers use the right voice.
- **Styling is one CSS file** with design tokens (custom properties) at the top, and automatic dark mode.

## Adding words

Append an entry to `src/data/a1Words.js` using the next free id (the field guide is at the top of that file), then run `npm test`. The data test checks for duplicate ids, missing fields, and stress marks that are missing or doubled.

## Known limitations (deliberate for V1)

- Switching to the Progress tab and back starts a new shuffled session. Every answer is already saved, so nothing is lost; only your position in the deck.
- Progress is per browser and per device. Clearing site data erases it.
- Cards are shown in random order, with no scheduling by how well you know a word.
