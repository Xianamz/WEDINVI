# Our Wedding — Invitation App

A cross-platform (iOS + Android) wedding invitation app built with Expo + React Native.

- **Guests** open the app, enter the invitation, view the countdown/story/venues/dress
  code/entourage/FAQs, RSVP (accept/decline + message), and look up their table.
- **Admin** (the couple) signs in to a hidden dashboard to change the background image,
  background music, photos, the love-story video, and every text detail — plus pick a
  fade/slide/none transition per section — and to view/export RSVP responses and assign
  table numbers.

## 1. Set up Firebase (one-time, manual)

This app stores all content and RSVPs in a Firebase project you own.

1. Go to <https://console.firebase.google.com> and create a new project.
2. In **Build > Authentication**, enable the **Email/Password** sign-in provider, then add
   one user under the **Users** tab — this is the admin account (the couple's email + a
   password). You sign in with it from the app's hidden **Admin** link.
3. In **Build > Firestore Database**, create a database (start in production mode).
4. In **Build > Storage**, create a default storage bucket.
5. In **Project settings > General > Your apps**, add a **Web app** and copy the config
   values it gives you (`apiKey`, `authDomain`, `projectId`, `storageBucket`,
   `messagingSenderId`, `appId`).
6. Copy `.env.example` to `.env` in this project and fill in those values.
7. Deploy the included security rules (or paste them into the Firebase console under
   Firestore **Rules** / Storage **Rules**):
   ```
   firebase/firestore.rules
   firebase/storage.rules
   ```
   With the Firebase CLI installed: `firebase deploy --only firestore:rules,storage`.

Until `.env` is filled in, the app still runs and shows placeholder content, but the
**Admin** area will show a "Firebase not configured" notice instead of the login form.

## 2. Install & run

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app (iOS or Android) to preview it on your phone —
no App Store / Play Store publishing needed for development.

## 3. Using the app

- Guests: open the app → **Enter Invitation** → scroll through the invitation → **RSVP**
  or **Find My Table**.
- Admin: open the app → **Admin** (small link under the entry button) → sign in with the
  Firebase user you created → **Edit Details** / **Edit Media** / **RSVP Responses**.
- The guest list under **RSVP Responses > Guest List** is optional: leave it empty to let
  anyone RSVP, or add names to require an exact match (mirrors a traditional guest list).

## 4. Shipping to guests / app stores (follow-up, not done here)

- For a quick private share, use `eas build --profile preview` (needs a free Expo/EAS
  account) to get an installable build link, or keep sharing the Expo Go QR code.
- Publishing to the Apple App Store requires your own Apple Developer Program membership;
  publishing to Google Play requires your own Google Play Console account. Both are set up
  and run via `eas build` + `eas submit` (see <https://docs.expo.dev/eas/>).

## Project structure

- `src/app/` — Expo Router screens (`index.tsx` entry, `invitation/*` guest flow,
  `admin/*` admin dashboard, auth-gated via `admin/_layout.tsx`).
- `src/components/sections/` — guest-facing invitation sections (gallery, countdown,
  video, RSVP form, table lookup, FAQ, etc.).
- `src/components/admin/` — admin editing widgets (media upload, string-list editor,
  response row).
- `src/lib/` — Firebase setup and Firestore/Storage/Auth helpers.
- `src/context/` — app-wide wedding config + auth state.
- `firebase/` — Firestore and Storage security rules to deploy to your project.
