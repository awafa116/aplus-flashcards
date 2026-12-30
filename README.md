# A+ Core 1 study app

For the CompTIA A+ 220-1201 exam (objectives v4.0): acronym flashcards with practice tests, a checklist of every exam objective with notes, and a review list. Plain HTML, CSS and JavaScript: no build step.

## Host on GitHub Pages

1. Create a public repository on GitHub.
2. Choose **Add file > Upload files** and upload all the files to the top level.
3. Go to **Settings > Pages**, pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or so the app is live at `https://awafa116.github.io/aplus-flashcards/`.

## Sync between devices

Progress is saved in the browser. To share it between devices, open the menu, choose **Sync devices** and paste a GitHub token that has only the **gist** permission. Progress is kept in a secret gist (`aplus-study-progress.json`) on that GitHub account. The token stays in the browser and is never part of this repository.

## Edit the content

All cards and questions are in `cards.js`. `answer` is the correct option and `wrong` holds the other three; the app shuffles them.

The objectives are in `objectives.js`. Keep each `id` unchanged, because saved progress refers to it.

Questions are original exam-style practice, not actual exam questions. Not affiliated with CompTIA.
