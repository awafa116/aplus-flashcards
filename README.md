# A+ Core 1 study app

For the CompTIA A+ 220-1201 exam (objectives v4.0): acronym flashcards with practice tests, a checklist of every exam objective with notes, and a review list. Plain HTML, CSS and JavaScript: no build step.

## Host on GitHub Pages

1. Create a public repository on GitHub.
2. Choose **Add file > Upload files** and upload all the files to the top level.
3. Go to **Settings > Pages**, pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or so the app is live at `https://awafa116.github.io/aplus-flashcards/`.

## Saved progress

Progress, notes and flags are saved in the browser on each device. Clearing the browser's site data removes them.

## Edit the content

All cards and questions are in `cards.js`. `answer` is the correct option and `wrong` holds the other three; the app shuffles them.

The objectives are in `objectives.js`. Keep each `id` unchanged, because saved progress refers to it.

Questions are original exam-style practice, not actual exam questions. Not affiliated with CompTIA.
