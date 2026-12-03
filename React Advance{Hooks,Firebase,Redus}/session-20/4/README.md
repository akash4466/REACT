# BrightPath Tuition — Fee Tracker

A React + Firebase + Redux fee management application for a tuition class with per-user Firestore isolation (`ownerId`).

## Live URL

- Add your deployed Firebase Hosting or Netlify URL here after deploying.

## Environment Variables

Copy `.env.example` to `.env.local` and provide your Firebase Web App values (never commit `.env.local`):

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Setup Steps

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in Firebase credentials.
3. Enable Email/Password Auth and Cloud Firestore in the Firebase Console.
4. Run locally: `npm run dev`
5. Build for production: `npm run build`

## Folder Structure

```text
4/
├── .env.example
├── .env.local
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   └── _redirects
└── src/
    ├── App.js
    ├── firebase.js
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── FeeForm.js
    │   ├── FeeRow.js
    │   ├── FeeTable.js
    │   ├── Login.js
    │   ├── Navbar.js
    │   └── SignUp.js
    ├── context/
    │   └── AuthContext.js
    └── store/
        ├── feeActions.js
        ├── feesReducer.js
        └── store.js
```
