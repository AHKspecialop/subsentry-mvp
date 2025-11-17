# SubSentry MVP (Dark Bold UI)

This is a minimal React + Vite MVP for SubSentry with Firebase Authentication (Email+Password + Google) and Firestore to store subscriptions.

## What's included
- React + Vite frontend
- Firebase auth integration (email/password & Google)
- Firestore for subscriptions
- Basic dark UI aligned with Bold · Fast · Efficient vibe

## Quick Setup (non-technical step-by-step)

1. Install Node.js (v18+ recommended) and npm.
2. Unzip the project and open a terminal in the project folder.
3. Run `npm install` to install dependencies.
4. Create a Firebase project at https://console.firebase.google.com/
   - In Project Settings -> General -> Add app -> Web app -> register app.
   - Copy the config object and paste into `src/firebase.js` replacing placeholders.
   - Enable Authentication -> Sign-in method -> Email/Password and Google.
   - Create Firestore database in production/test mode.
5. In the terminal run `npm run dev` to start locally.
6. To deploy: push to GitHub and connect the repo to Vercel (1-click deploy). Add env vars on Vercel if required.

## Notes for the assignment
- You will receive a live link after deploying to Vercel.
- This is an MVP; security hardening, validation, and email reminders are out-of-scope for the initial submission but described in the PRD.
