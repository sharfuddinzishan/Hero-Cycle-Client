# Hero Cycle

Bicycle selling website. User can see cycles, order a cycle, give review and pay by card.
Admin can add/update/delete cycle, see all orders and make admin.

## Live Link

- Website: https://hero-cycle.netlify.app
- Server API: https://hero-cycle-server.netlify.app/api/cycles

## Server Repo

Backend code is in this repo: https://github.com/sharfuddinzishan/Hero-Cycle-Server

## Features

### User

- See all cycles with model, price, frame size, weight and category
- See single cycle details
- Login / Register with Email and Google (Firebase Authentication)
- Order a cycle (login needed)
- See own orders, cancel order
- Pay by card (Stripe)
- Give review, see all reviews

### Admin

- Add new cycle
- Update and delete cycle
- See all orders, update order status, delete order
- Make another user admin

## Technology

- React 19
- React Router 7
- Vite
- Bootstrap 5
- Firebase Authentication
- Axios
- Stripe

## Run in Local

```
npm install
npm run dev
```

Before run, copy `.env.example` to `.env` and put your own values.
Server also need to run, otherwise cycle/review will not load.
Server repo: https://github.com/sharfuddinzishan/Hero-Cycle-Server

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
4. Add the live site domain in Firebase Authentication authorized domains,
   otherwise Google login will not work.
