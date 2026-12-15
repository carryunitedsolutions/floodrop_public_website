# Homepage content simplification

Date: 2026-12-15

## Purpose

Make the homepage a short introduction to Floodrop Parcel. Explain the product,
show the app's route example, summarize the process and link to existing detail
pages. Keep Parcel as the only public product.

## Evidence

Paths below are relative to the workspace root.

| Content | Source | Copy constraint |
| --- | --- | --- |
| Intercity parcels carried on existing journeys | `portkey_backend/PRODUCT_FAMILY.md` | No passenger rides or travel reservations |
| Route example | `portkey/src/features/home/HomeScreen.tsx` | Preserve Delhi–Mumbai example; label times illustrative, not delivery guarantees |
| Parcel creation | `portkey/src/features/send/ReviewBookingScreen.tsx` | Route, parcel and receiver details; no claim that sender sets traveller meeting points |
| Accept, pay, then hand over | `portkey/src/features/activity/BookingDetailsScreen.tsx` | Traveller acceptance precedes sender payment; use separate pickup/drop-off OTPs |
| Delivery and tracking | `portkey_backend/docs/architecture/booking-delivery-contract.md` | Continuous live tracking is optional |
| Traveller earnings | `portkey_backend/docs/architecture/billing-tax-payout.md` | Eligible payout follows delivery and applicable checks; no guaranteed instant earnings |
| Support | `portkey_backend/apps/support-service/README.md` | Booking-linked tickets; no unsupported response-time promise |

## Page decisions

1. Keep the existing hero design and role CTAs. Shorten descriptions and replace
   the unsupported “Deliver Anywhere” headline with intercity wording.
2. Keep JourneySection immediately after the hero, as requested. Preserve the
   route comparison and its timing qualification.
3. Remove the repeated TrustStrip from the homepage, without deleting its component.
4. Reduce HowItWorksSection to three short cards: create, match/pay, hand over.
   Link to `/how-it-works` for the full illustrated seven-step story.
5. Reduce SafetySection to three compact facts and a `/services` link.
6. Keep three concise general FAQs collapsed initially, plus a traveller KYC FAQ
   expanded by default to show Aadhaar via DigiLocker and live selfie/face matching.
   Source: `portkey_backend/apps/identity-service/src/modules/kyc/KYC_ARCHITECTURE.md`
   (India identity requirements and verification flow). Describe identity checks,
   without claiming government endorsement or guaranteed parcel safety.
   `/faqs` now provides the full product FAQ, so visitors can continue there.
7. Use the standard footer without its additional two-card app promotion; the
   hero and process link already provide the primary navigation paths.
8. Reduce oversized section padding and remove repeated introductory paragraphs.

## Approved speed-focused wording

Keep everyday English and give both roles a clear benefit:

- Sender headline: “Send your parcel. Super fast.”
  Description: “Send parcels to another city with travellers already going there.”
  CTA: “Send a parcel”.
- Traveller headline: “Already travelling? Carry a parcel. Earn extra.”
  Description: “Help someone send a parcel super fast on your planned journey.”
  CTA: “Carry a parcel”.
- Route section: “Your parcel can travel by train or flight.”
  Description: “Find a traveller going to your parcel’s destination.”
- Shared footer brand line: “Send parcels super fast. Travellers earn extra.”

This is positioning based on the existing journey model, not a new delivery SLA.
Journey availability and pickup/drop-off handovers determine actual delivery;
keep the illustrative route timing qualification visible. Do not add instant,
same-day or fixed-time guarantees, or guaranteed earnings. Keep JourneySection
second after the hero and retain the short homepage structure.

## Verification

Run TypeScript checks. Confirm section ordering, destination routes and that no
new claim introduces guaranteed delivery, continuous tracking or instant payouts.
