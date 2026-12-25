# NaijaNest

A lead-capture and follow-up workspace for Nigerian real estate agents and
developers. Firebase Authentication creates agent accounts, and Cloud Firestore
stores each agent's workspace profile.

## Development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Firebase setup

1. Create a Firebase project and register a web app.
2. In Firebase Authentication, enable the Email/Password sign-in provider and
   add the deployed Vercel domain under Authorized domains.
3. Create a Cloud Firestore database in Native mode.
4. Copy `.env.example` to `.env.local` and fill in the web app's API key, auth
   domain, project ID, and app ID. Add the same `VITE_FIREBASE_*` values to the
   Vercel project's environment variables.
5. Publish the included Firestore rules with the Firebase CLI:

   ```sh
   npx firebase-tools deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
   ```

The sign-up form creates an Email/Password account and stores the profile at
`users/{uid}`. Firestore rules limit profile reads and writes to that
authenticated user. Passwords are handled by Firebase Authentication and are
never written to Firestore. Firebase web configuration is public client
configuration; access control is enforced by Authentication and Firestore
rules.

The current site creates accounts and profiles; it does not yet include a
separate sign-in screen or authenticated workspace dashboard.
