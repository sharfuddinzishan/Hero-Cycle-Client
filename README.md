# Hero Cycle

Bicycle selling site. User can see cycles, order a cycle, give review and pay by card.
Admin can add/update cycle, see all orders and make admin.

Client side made with React, React Router, Firebase Authentication and Stripe.
Server side is in the Hero-Cycle-Server repo.

## Run in local

```
npm install
npm run dev
```

Before run, copy `.env.example` to `.env` and put your own values.
Server also need to run, otherwise cycle/review will not load.

## Env

- `VITE_API_URL` - server link + `/api`. Local: `http://localhost:4000/api`
- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
  `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`,
  `VITE_FIREBASE_APP_ID` - from Firebase project settings
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe test publishable key

## Deploy in Netlify

1. Add this repo in Netlify. Build command and publish folder are in `netlify.toml`.
2. Add the env variables above in Netlify site settings.
   `VITE_API_URL` will be the server Netlify site link + `/api`.
3. Deploy.
