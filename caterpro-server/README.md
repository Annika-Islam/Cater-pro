# CaterPro — Server Application

Express backend source for the CaterPro Catering Service Management Platform.

## Live Links

- **Server root:** https://caterpro-server-lilac.vercel.app
- **Health endpoint:** https://caterpro-server-lilac.vercel.app/api/health
- **Server source folder:** https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-server
- **Client website:** https://caterpro-as.vercel.app

## Current Deployment Mode

The deployed Express service runs with `DEMO_MODE=true`.

- `GET /` reports server status and the active mode.
- `GET /api/health` reports health and mode.
- Other API requests return HTTP 501 while Demo Mode is enabled.
- The public website uses its own browser-local demo adapter for account, package, booking, dashboard and simulated payment workflows. Those workflows are not persisted through this Express deployment.

This behavior is intentional for the requested keyless demo. It means the live server is currently a health/status service, not an active database-backed REST API.

## Optional Real-Service Source

The repository also contains Express route modules for the optional real-service configuration, including:

- Better Auth with MongoDB adapter and JWT plugin.
- JWT verification and role middleware using `jose`.
- MongoDB package search, filtering, sorting and pagination.
- Customer, manager and admin route modules.
- Stripe checkout and server-side payment verification.
- MongoDB aggregation analytics.
- Gemini-assisted package recommendations with a deterministic fallback.
- Wishlist and notification modules.

These routes are mounted only when `DEMO_MODE=false`. They require correctly configured provider credentials and a connected MongoDB database. This real-service configuration is not active or verified in the current public deployment.

## NPM Packages

- `express`
- `mongodb@7.9.1` — MongoDB Node.js driver
- `better-auth`
- `jose`
- `stripe`
- `@google/generative-ai`
- `cors`
- `dotenv`
- `nodemailer@11.1.0`

## Run the Demo Health Service Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5000/api/health. The default `DEMO_MODE=true` does not connect to MongoDB.

## Optional Real-Service Environment

Only when switching intentionally to the optional real API, set `DEMO_MODE=false` and configure the required environment variables in the deployment environment. Do not commit secrets to GitHub.

See `.env.example` for the variable names. MongoDB, Better Auth, Google OAuth, Stripe, Gemini and SMTP credentials are not required for the current Demo Mode.

## Vercel Configuration

- Framework/runtime: Express / Node.js
- Root Directory: `caterpro-server`
- `DEMO_MODE=true`

## Security

Dependencies have been updated to patched versions and the server dependency audit was clean at the time of the latest local check. Run `npm audit` after future dependency updates.