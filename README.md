# A+ Core 1 study app

For the CompTIA A+ 220-1201 exam (objectives v4.0): acronym flashcards with practice tests, a checklist of every exam objective with notes, a review list, and optional accounts. Plain HTML, CSS and JavaScript: no build step.

## Host on GitHub Pages

1. Create a public repository on GitHub.
2. Choose **Add file > Upload files** and upload all the files to the top level.
3. Go to **Settings > Pages**, pick **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or so the app is live at `https://awafa116.github.io/aplus-flashcards/`.

## Saved progress

Progress, notes and flags are saved in the browser, so the app works offline and without an account. Signing in also saves them to the account and combines them with other devices; the newest change to each item wins. Signing out removes them from the device, not from the account.

Without an account, clearing the browser's site data removes them.

## Accounts (Firebase)

Accounts use Firebase Authentication (email and password) and Cloud Firestore. The settings are at the top of `account.js`. They are public identifiers, not secrets: the rules below are what protect the data. To use your own Firebase project, replace them, add your site under **Authentication > Settings > Authorized domains**, and publish these Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

`firebase.js` is the parts of the official `firebase` npm package (13.5.1) the app uses, bundled with esbuild.

## Publish a change

When a CSS or JavaScript file changes, raise the `?v=` number in `index.html` and `V` in `sw.js` to the same new number.

## Edit the content

All cards and questions are in `cards.js`. `answer` is the correct option and `wrong` holds the other three; the app shuffles them.

The objectives are in `objectives.js`. Keep each `id` unchanged, because saved progress refers to it.

Questions are original exam-style practice, not actual exam questions. Not affiliated with CompTIA.
