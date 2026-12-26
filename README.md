# NaijaNest

A property-sales workspace for Nigerian real estate agents and developers.
The free demo includes inquiry tracking, pipeline stages, follow-up dates,
message drafts, and CSV export. Demo data is saved in the current browser and
does not require an API key or account.

## Development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Free workspace demo

Open `/workspace` to try the local demo. Add and search inquiries, change deal
stages, schedule follow-ups, prepare messages to copy into WhatsApp or email,
and export the inquiry list as CSV. Messages are never sent automatically.
Workspace data stays in that browser's local storage; it is not synced between
devices or shared with a team.

## Optional Firebase account

Creating an account from the landing page requires a Firebase project with
Authentication and Firestore configured. The workspace demo itself works
without Firebase configuration.

## Firebase setup

1. Create a Firebase project and register a web app.
2. In Firebase Authentication, enable the Email/Password sign-in provider and
   add the deployed Vercel domain under Authorized domains.
3. Create a Cloud Firestore database in Native mode.
4. The app includes the Firebase web app's public configuration as defaults.
   To override it locally, copy `.env.example` to `.env.local`; you can also set
   `VITE_FIREBASE_*` variables in Vercel for a different Firebase project.
   Firebase Analytics initializes when the browser supports Analytics.
5. Publish the included Firestore rules with the Firebase CLI:

   ```sh
   npx firebase-tools deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
   ```

The sign-up form creates an Email/Password account and stores the profile at
`users/{uid}`. Firestore rules limit profile reads and writes to that
authenticated user. Passwords are handled by Firebase Authentication and are
never written to Firestore. Firebase web configuration is public client
configuration; access control is enforced by Authentication and Firestore
rules. Account profiles are separate from the browser-local demo workspace.
