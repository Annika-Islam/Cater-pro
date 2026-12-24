# CaterPro — Client Application

Next.js frontend for the CaterPro Catering Service Management Platform.

## Live Links

- **Live website:** https://caterpro-as.vercel.app
- **Server health:** https://caterpro-server-lilac.vercel.app/api/health
- **Client source folder:** https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-client

## Demo Mode

The current deployment runs in keyless Demo Mode by default. Public categories, package search/filter/sort/pagination and package details are read from the Express demo catalogue endpoints. Demo sign-in, booking requests, manager event updates, admin dashboard data, wishlist, AI-style recommendations and simulated payment are handled by the browser-local demo adapter in `src/lib/demo-api.js`.

Account-specific demo data is stored in the visitor's localStorage. It is not shared with other browsers or devices. The public Express catalogue uses a static sample dataset. No real payment is processed, no email is sent, Gemini is not called, and Google sign-in is disabled in Demo Mode.

All demo accounts use the password `Password@123`:

| Role | Email |
|---|---|
| Admin | `admin@caterpro.com` |
| Manager 1 | `manager1@caterpro.com` |
| Manager 2 | `manager2@caterpro.com` |
| Customer 1 | `customer@caterpro.com` |
| Customer 2 | `customer2@caterpro.com` |

## Features

- Responsive Home, Packages, Package Details, About and Contact pages.
- Search, category/price filtering, sorting and pagination over demo catalogue data.
- Customer, Catering Manager and Admin dashboards.
- Booking requests, booking status tracking and four-stage event progress.
- Manager package and menu workflows and admin management views.
- Demo payment flow available after event completion.
- Dashboard charts, wishlist, quotation PDF support, toast messages and local CaterPro Assistant recommendations.
- Loading, error, empty and 404 states.

## NPM Packages

- `next@15.5.31`, `react@18`, `react-dom@18`
- `tailwindcss`, `postcss@8.5.35`, `autoprefixer`
- `framer-motion`
- `recharts`
- `lucide-react`
- `sonner`
- `jspdf@4.2.1`
- `better-auth` (dependency for optional real-service mode; bypassed in the current Demo Mode)

## Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Vercel Configuration

- Framework: Next.js
- Root Directory: `caterpro-client`
- `NEXT_PUBLIC_DEMO_MODE=true`

The `NEXT_PUBLIC_API_URL` variable points to the Express server and is used for public sample-catalogue reads in Demo Mode; account-specific requests remain browser-local until a real backend is configured.

## Important Limitation

The live website is a demonstration build, not a multi-user production service. Browser-local data is independent per visitor. Payment, authentication, AI responses and notifications are simulated in this mode.

## Security

Dependencies have been updated to patched versions and the client dependency audit was clean at the time of the latest local check. Run `npm audit` after future dependency updates.