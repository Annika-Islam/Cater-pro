# CaterPro Submission Status

Last checked: 24 December 2026

## Verified application links

- Frontend: https://caterpro-as.vercel.app
- Backend health endpoint: https://caterpro-server-lilac.vercel.app/api/health
- GitHub repository: https://github.com/Annika-Islam/Cater-pro
- Client source folder: https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-client
- Server source folder: https://github.com/Annika-Islam/Cater-pro/tree/main/caterpro-server

## Commit count verification

The current GitHub repository is a **single monorepo**. GitHub's commit history filtered by folder reports:

- Client folder: 22 commits
- Server folder: 22 commits

These are real GitHub commits that changed files under the respective folders. The assignment's minimums are 20 client-side commits and 12 server-side commits, so both folder-level counts are above the stated thresholds.

**Repository structure caveat:** the client and server are folders inside the same repository. They are not separate GitHub repositories. If the instructor strictly requires two distinct repository URLs, that structural submission requirement is still not met. Do not submit the folder URLs as if they were separate repositories.

## Current deployment mode

The Vercel deployment uses keyless Demo Mode:

- Public category and package catalogue reads use the Express demo API.
- Demo login, account-specific dashboards, bookings, wishlist and booking progress use browser-local sample data.
- Payment is simulated; no real card is charged.
- Google sign-in, Gemini responses, and email delivery are not active in Demo Mode.
- The demo data saved in a browser is not shared between visitors.

Demo accounts (password for all: `Password@123`):

| Role | Email |
|---|---|
| Admin | `admin@caterpro.com` |
| Manager | `manager1@caterpro.com` |
| Manager | `manager2@caterpro.com` |
| Customer | `customer@caterpro.com` |
| Customer | `customer2@caterpro.com` |

## Latest checks

The latest code changes added protection against stale catalogue responses, validation for price ranges, accessible catalogue and navbar controls, safer package card image/wishlist semantics, and unit coverage for currency, guest-count, date and dashboard formatting.

The latest successful CI run for the submission documentation commit is:
https://github.com/Annika-Islam/Cater-pro/actions/runs/51575767477

Both latest Vercel production deployments are READY and use the same commit: `5f7a9c2af3dcaa3e6b0b796ebf7950020d95a95f`.

## Submission note

Use the live frontend URL and the GitHub monorepo URL above. Be transparent that the client/server source links are folders in one repository. Real MongoDB, Stripe, Google OAuth, Gemini and SMTP credentials are not configured in the current keyless Demo Mode.
