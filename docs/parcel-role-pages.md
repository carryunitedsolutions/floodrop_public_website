# Sender and traveller pages

## Content and UI plan

Use the approved sender speed and traveller earning messages. Replace repeated
feature strips and long explanations with a compact introduction, four numbered
steps, a preparation checklist and four expandable FAQs. Share layout so both
roles have consistent spacing, accessible links and mobile stacking. Keep the
existing illustrations; do not add invented app download destinations or prices.

## Evidence and constraints

Sources relative to the workspace root:

- `portkey_backend/apps/identity-service/src/modules/kyc/KYC_ARCHITECTURE.md`:
  Aadhaar via DigiLocker with consent and live selfie checks; traveller verification
  before publishing or accepting. No government endorsement or safety guarantee.
- `portkey_backend/docs/architecture/booking-delivery-contract.md`: traveller owns
  meeting points; sender pickup OTP and receiver drop-off OTP; tracking optional.
- `portkey_backend/docs/architecture/billing-tax-payout.md`: payout follows
  delivery, payment and applicable checks, not instant guaranteed earnings.
- Existing role-page flows: create parcel / publish journey, offer, acceptance,
  payment, pickup and delivery. Preserve this order in the shortened explanation.

Speed is positioning, not an SLA. Show delivery dependence on selected journey
and both handovers. Keep safety, payout and policy links available without making
the introduction read like terms and conditions. Only Parcel is public.

## Checks

TypeScript and whitespace checks; render both routes at desktop and mobile sizes.
Check four visible steps, FAQ toggles, anchor navigation and horizontal overflow.
