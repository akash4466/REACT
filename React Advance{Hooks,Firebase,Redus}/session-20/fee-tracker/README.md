# BrightPath Tuition — Fee Tracker

A React + Firebase + Redux fee management application for a tuition class. Authenticated users can sign up, log in, and manage student fee records isolated per account (`ownerId`) in Cloud Firestore.

## Live URL

- Deployment target: _Add your deployed Firebase Hosting or Netlify URL here after deploying._

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Firebase Web App credentials (never commit `.env.local` or secrets):

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example` and paste your Firebase Web App values.
3. Enable **Email/Password** authentication and create a **Firestore** database in the Firebase Console.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Deployment Notes

- **Netlify**: Add the six `VITE_FIREBASE_*` environment variables in Site Settings, publish `dist/`, and keep `public/_redirects` (`/* /index.html 200`) for client-side routes.
- **Firebase Hosting**: Add your live domain under **Authentication -> Settings -> Authorized domains** in the Firebase Console if sign-in fails.

## Folder Structure

```text
fee-tracker/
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
