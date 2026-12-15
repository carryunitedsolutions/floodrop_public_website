# Floodrop Parcel FAQs page

Date: 2026-12-15

## Page decisions

Build a general product FAQ at `/faqs`. Keep the opening brief, give visitors
topic shortcuts, then use accessible expandable answers in five groups:
getting started, sending, carrying, handovers and safety, and payment/changes.
Finish with sender, traveller and Help & Support routes. Only Parcel is public.

This page explains how the service works. `/help-support` handles individual
problems, ticket creation and phone contact. Avoid filling the FAQ with ticket
troubleshooting already covered there.

## Source of truth

- `portkey_backend/PRODUCT_FAMILY.md`: Parcel is the currently public service.
- `portkey/src/features/home/HomeScreen.tsx`, `portkey/src/features/send/ReviewBookingScreen.tsx`, and existing website sender/traveller page content: real app flow and role language.
- `portkey_backend/apps/booking-service/README.md`: parcel details, one required photo, receiver, offer/payment sequence and booking lifecycle.
- `portkey_backend/docs/architecture/booking-delivery-contract.md` and `portkey_backend/apps/delivery-service/README.md`: traveller-owned meeting points, separate pickup and drop-off OTPs, optional live tracking.
- `portkey_backend/apps/identity-service/src/modules/kyc/KYC_ARCHITECTURE.md`: current mandatory traveller Aadhaar/DigiLocker and selfie flow. Older docs calling traveller KYC optional are outdated.
- `portkey_backend/apps/journey-service/README.md`: supported train, bus, car and flight journeys; optional travel proof.
- `portkey_backend/docs/architecture/billing-tax-payout.md`: sender payment before confirmed booking, payout eligibility after delivery and checks.
- `floodrop_public_website/components/support/help-support-content.ts`: support route for individual issues.

## Copy constraints

No instant or fixed-time delivery guarantee. No guaranteed number of offers,
instant payouts, blanket refund promise, automatic live tracking, door-to-door
pickup or government endorsement. Keep answers short and useful for Indian
senders and travellers. Link detailed policy questions to existing policy pages.
