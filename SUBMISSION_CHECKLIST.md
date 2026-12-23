# CaterPro — Demo Mode Submission Checklist

## Demo accounts

All sample accounts use `Password@123`.

| Role | Email |
| --- | --- |
| Admin | admin@caterpro.com |
| Manager 1 | manager1@caterpro.com |
| Manager 2 | manager2@caterpro.com |
| Customer | customer@caterpro.com |
| Customer 2 | customer2@caterpro.com |

## Demo workflow checks

- [ ] Home page displays featured sample packages, categories and reviews.
- [ ] Package Explorer supports search, category and price filters, sorting and pagination.
- [ ] Customer can open package details and submit a booking request.
- [ ] Manager can accept or reject pending requests.
- [ ] Manager can advance an event through Confirmed → Preparation → In Progress → Completed.
- [ ] Customer can open an approved quotation PDF for eligible bookings.
- [ ] Customer can complete the simulated Pay Now flow after an event is Completed.
- [ ] The demo payment receipt is shown and booking status changes to Paid.
- [ ] Customer can add/remove packages in the wishlist.
- [ ] Admin can manage categories and packages, inspect bookings, change roles, suspend managers and review transactions.
- [ ] Dashboard AI assistant responds using the local demo package catalogue.
- [ ] Email notifications are displayed as demo log entries; no email is sent.
- [ ] No MongoDB, Stripe, Gemini, Google OAuth or SMTP key is required.
- [ ] UI identifies that it is Demo Mode and clearly states that no real payment is processed.

## Demo limitations

- Sample data is saved in each visitor's browser localStorage and is not shared across browsers or devices.
- Simulated payments do not charge cards or move money.
- Demo login accounts and roles are for demonstration only; do not use this mode for production customer data.
