# Help & Support page content

Date: 2026-12-15

## Page structure

1. Short introduction with the in-app path: Profile → Help & support → Create ticket.
2. Explain the ticket fields that actually exist: Parcel service, optional paid-parcel link, topic, short title and description.
3. Show quick routes for parcel/delivery, journey/earnings, KYC/account and tickets.
4. Group practical FAQs under those four headings. Finish with a Create ticket CTA and the phone support number.

The app download/deep link is not available. The CTA points to the on-page app instructions as a temporary destination, with an explicit “App link coming soon” note. It must not pretend to submit a ticket from the website.

## Source checks

| Source | Page rule |
| --- | --- |
| `portkey/src/features/support/README.md` and `SupportScreen.tsx` | Profile → Help & support → Create ticket; Parcel is the available service; topic/title/description; optional paid parcel selector; ticket conversation and replies |
| `portkey_backend/apps/support-service/README.md` | Authenticated mobile ticket contract; ticket topics and optional booking link; one active ticket per parcel; no public website submission API |
| `operations_backend/apps/operations-service/src/modules/tickets/README.md` and `src/database/seed.ts` | Topic names: Account, KYC and identity, Booking, Delivery, Payment, Refund, Safety, Other |
| `portkey_backend/apps/booking-service/README.md` | Paid parcels in support link options; booking stages and parcel incidents |
| `portkey_backend/apps/delivery-service/README.md` | Separate pickup/drop-off OTPs; location at handover; live tracking is optional |
| `portkey_backend/apps/journey-service/README.md` | Journey scheduling and optional proof of travel |
| `portkey_backend/apps/identity-service/README.md` and KYC architecture | Traveller Aadhaar via DigiLocker with consent and live selfie checks |
| `portkey_backend/apps/payment-service/README.md` | Payment, payout and refund handling; no guaranteed refund or payout timing |
| `portkey_backend/apps/notification-service/README.md` | Customer-visible support updates may notify the customer; ticket conversation remains the source to check |
| `floodrop_public_website/content/legal/sender-terms.txt` | Published support phone number: +91 99557 39557 |

For a journey issue, the user selects a relevant topic and includes the journey reference in the description. Do not claim the mobile form has a separate journey picker. Never request OTPs, passwords, card PINs or full Aadhaar numbers in support text. Avoid response-time promises.
