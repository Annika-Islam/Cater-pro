# CaterPro — Keyless Demo Mode Deployment

CaterPro is configured to run in **Demo Mode by default**. The demo website uses a browser-local sample database stored in localStorage. It does not connect to MongoDB, Better Auth, Stripe, Gemini, Google OAuth or SMTP. No API keys, payment credentials or database setup are required.

## Demo accounts

All demo accounts use the password `Password@123`.

| Role | Email |
| --- | --- |
| Admin | admin@caterpro.com |
| Catering Manager 1 | manager1@caterpro.com |
| Catering Manager 2 | manager2@caterpro.com |
| Customer | customer@caterpro.com |
| Customer 2 | customer2@caterpro.com |

You can also create a new local Customer account from the Register page.

## Run locally

### Frontend
```bash
cd caterpro-client
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The sample users, catalogue, bookings and demo transactions are created automatically in this browser on first visit.

### Optional API health service
```bash
cd caterpro-server
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5000/api/health. The server reports `mode: demo` and does not attempt a MongoDB connection. Website actions are simulated by the frontend demo store, not by this health-only API endpoint.

## Deploy to Vercel

This GitHub repository contains two applications in one repository:

1. Frontend project
   - Framework: Next.js
   - Root Directory: `caterpro-client`
   - Environment Variable: `NEXT_PUBLIC_DEMO_MODE=true`
   - Environment Variable: `NEXT_PUBLIC_API_URL=https://<your-backend-domain>` (not used while demo mode is on; kept for optional real mode)

2. Backend health project
   - Framework: Express
   - Root Directory: `caterpro-server`
   - Environment Variable: `DEMO_MODE=true`

The frontend is the actual demo application. Demo sign-in, package browsing, booking requests, manager approvals, event status updates, admin moderation, wishlists, reviews and simulated payment verification are stored locally in the visitor's browser. Payment never charges a card or transfers real money.

## Demo data reset

Demo changes are saved in the current browser. To restore the original sample users, packages and bookings, clear this site's local storage and reload the website. This resets only that browser.

## Important

Demo Mode is for presentation, coursework and UI/workflow testing. Browser-local data is not shared between visitors and is not a production database. To switch to real service mode later, set `NEXT_PUBLIC_DEMO_MODE=false` and `DEMO_MODE=false`, then configure the commented credentials in `.env.example`.
