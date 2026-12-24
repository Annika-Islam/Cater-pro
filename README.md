# CaterPro — Catering Service Management Platform

CaterPro is a catering service management platform demo. Customers can explore catering packages, review menu items, request bookings, and follow event progress. Catering managers and administrators have separate role-based demo dashboards.

## Live Demo

- **Frontend:** https://caterpro-as.vercel.app
- **Backend health:** https://caterpro-server-lilac.vercel.app/api/health
- **GitHub monorepo:** https://github.com/Annika-Islam/Cater-pro

## Project Structure

This GitHub repository currently contains both applications in one monorepo:

- **Client source:** [caterpro-client](https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-client)
- **Server source:** [caterpro-server](https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-server)

The Client and Server links above are folders in the same repository, not two separate GitHub repositories.

## Main Features

- Responsive landing page, catering package catalogue, package details, About Us and Contact pages.
- Package search, category and price filtering, price sorting, and pagination in the demo catalogue.
- Customer, Catering Manager and Admin dashboards with role-specific navigation.
- Customer booking requests, booking details, cancellation of pending requests, and event progress tracking.
- Manager package/menu management, booking approvals, and event lifecycle: Confirmed → Preparation → In Progress → Completed.
- Payment becomes available after event completion in the demo workflow.
- Admin views for users, managers, packages, categories, bookings and transactions.
- Dashboard analytics, local AI-style catering recommendations, wishlist, toast notifications, and quotation PDF support.
- Loading, error, empty and not-found UI states.

## Demo Mode — Important

The live deployment intentionally runs in **keyless Demo Mode**.

- Demo accounts, catalogue data, bookings, reviews and transactions are stored in the current browser's localStorage.
- Data is not shared between visitors, browsers or devices.
- Payment is simulated. No card is charged and no real money is moved.
- The CaterPro Assistant uses local demo recommendations; it does not call Gemini in the live demo.
- Notifications are demo log entries; no email is sent.
- Google sign-in is not enabled in Demo Mode.
- The Express deployment serves its root and health endpoints plus public catalogue reads (`/api/categories`, `/api/packages`, `/api/packages/featured`, `/api/packages/:id`, and `/api/reviews/public`). Package search, category/price filtering, sorting and pagination run through Express using a fixed sample catalogue in Demo Mode. Account-specific writes, authentication, manager/admin APIs and payment endpoints still require the optional MongoDB-backed real-service configuration; the website handles its account-specific demo workflows in the browser.

The source includes optional real-service code, but the deployed application has not been configured or verified for MongoDB-backed authentication, persistent multi-user writes, Stripe payments, Gemini AI, Google OAuth or SMTP email. Do not present the current demo as a production payment/database integration.

## Demo Accounts

All accounts use the password **`Password@123`**.

| Role | Email |
|---|---|
| Admin | `admin@caterpro.com` |
| Catering Manager 1 | `manager1@caterpro.com` |
| Catering Manager 2 | `manager2@caterpro.com` |
| Customer 1 | `customer@caterpro.com` |
| Customer 2 | `customer2@caterpro.com` |

You can also register a new local Customer account.

## Tech Stack and NPM Packages

**Client:** Next.js 15.5.31, React 18, Tailwind CSS, Framer Motion, Recharts, Lucide React, Sonner and jsPDF 4.2.1. PostCSS is pinned to 8.5.35. Better Auth client dependencies are present for the optional real-service configuration; they are bypassed in the current Demo Mode.

**Server:** Express, MongoDB Node.js driver 7.9.1, Better Auth, jose, Stripe, Google Generative AI SDK, CORS, dotenv and Nodemailer 11.1.0. These provider integrations are not active in the current Demo Mode deployment.

## Run Locally

### Client

```bash
cd caterpro-client
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### Server health service

```bash
cd caterpro-server
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5000/api/health. With `DEMO_MODE=true`, the server does not connect to MongoDB.

## What to Submit

**Admin Email:** `admin@caterpro.com`  
**Admin Password:** `Password@123`  
**Live Site Link:** https://caterpro-as.vercel.app  
**Github Repository (Server):** https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-server  
**Github Repository (Client):** https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-client

**Submission note:** The assignment's “What to Submit” section provides separate fields for the Server and Client repository links. This project currently uses one GitHub monorepo, so the two links above point to source folders rather than two distinct repositories. The GitHub folder-filtered history currently reports **22 client-folder commits** and **22 server-folder commits**, meeting the stated minimums of 20 and 12 respectively. If your evaluator strictly requires two separate repository URLs, note this remaining structural difference.