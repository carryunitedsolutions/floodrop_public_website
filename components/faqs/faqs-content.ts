export const faqGroups = [
  {
    id: 'getting-started',
    title: 'Getting started',
    description: 'The basics of Floodrop Parcel',
    questions: [
      {question: 'What is Floodrop Parcel?', answer: 'Floodrop connects people sending a parcel between cities with travellers already going in that direction. The sender creates a parcel booking, finds a suitable journey and arranges the handovers through the app.'},
      {question: 'How is this different from a regular courier?', answer: 'Your parcel travels with a matched traveller on their planned intercity journey. Pickup and drop-off happen at the meeting points on that journey, with a separate OTP for each handover.'},
      {question: 'Which travel modes are available?', answer: 'Travellers can currently publish train, bus, car and flight journeys. The journeys you can choose depend on your route, date and available capacity.'},
      {question: 'Will my parcel arrive the same day?', answer: 'Choose a journey that fits your timing, but there is no fixed same-day promise. Arrival depends on the selected journey, pickup and drop-off handovers, and changes during travel.'},
      {question: 'Do I need the mobile app?', answer: 'The Floodrop mobile app is where senders create parcel bookings, travellers publish journeys, and both follow their booking activity. This website explains the service; an app download link is not available here yet.'},
    ],
  },
  {
    id: 'sending',
    title: 'Sending a parcel',
    description: 'From parcel details to a matched journey',
    questions: [
      {question: 'How do I send a parcel?', answer: 'Add the pickup and destination areas, parcel details, a clear photo and receiver information in the app. Compare suitable journeys, send an offer and pay after a traveller accepts.'},
      {question: 'Do I have to add a parcel photo?', answer: 'Yes. One clear parcel photo is required when creating a booking. You can add a second photo if it helps show the parcel or packaging.'},
      {question: 'How do I choose a traveller?', answer: 'Compare journeys that fit your route and date. Check the travel mode, available capacity, meeting points and price before sending an offer.'},
      {question: 'Who chooses the pickup and drop-off points?', answer: 'The traveller sets the meeting points when publishing the journey. You and the receiver should check those points and times before committing to a booking.'},
      {question: 'Does sending an offer confirm my parcel?', answer: 'No. The traveller must accept the offer first. Your parcel is committed to the journey after the payment is confirmed.'},
      {question: 'Can I send any item?', answer: 'No. Parcels must follow the platform’s parcel policies and the travel operator’s rules. Check restricted and prohibited items before creating a booking.'},
    ],
  },
  {
    id: 'carrying',
    title: 'Carrying a parcel',
    description: 'For travellers who want to earn on a planned trip',
    questions: [
      {question: 'How do I become a Floodrop traveller?', answer: 'Complete the required identity checks in the app, then publish your planned intercity journey with its route, schedule, transport mode, meeting points and parcel capacity.'},
      {question: 'What verification does a traveller need?', answer: 'In India, the required identity flow uses Aadhaar through DigiLocker with the traveller’s consent, followed by a live selfie liveness and face-match check. It must be completed before publishing a journey or accepting parcels.'},
      {question: 'Do senders need the same verification?', answer: 'A sender or receiver does not currently need the mandatory traveller government-ID verification to use their role. Traveller verification is required before carrying.'},
      {question: 'Must I accept every parcel offer?', answer: 'No. Review the parcel photo, declared details, weight, route fit and earning. Accept only a parcel you can safely carry on your planned trip.'},
      {question: 'Do I need to upload my train or flight ticket?', answer: 'A journey ticket or other travel-proof document is optional. If you have one, you can add it to an eligible published journey in the app.'},
      {question: 'When do I receive my earning?', answer: 'Your earning is shown before acceptance. Payout becomes eligible after successful delivery, confirmed sender payment and applicable checks. Follow its status in the app.'},
    ],
  },
  {
    id: 'handovers-safety',
    title: 'Handovers & safety',
    description: 'What happens at pickup, during travel and at drop-off',
    questions: [
      {question: 'Is pickup and delivery door to door?', answer: 'No. The sender and receiver meet the traveller at the pickup and drop-off points shown on the selected journey.'},
      {question: 'How do the handover OTPs work?', answer: 'The sender shares the pickup OTP at the physical pickup, and the receiver shares a separate drop-off OTP at delivery. The matched traveller verifies each one at the handover. Never share an OTP in a support ticket or before the parcel changes hands.'},
      {question: 'Can I track the parcel live?', answer: 'You can follow booking stages in the app. Live location sharing is optional, so it may not be available throughout the journey.'},
      {question: 'Can a traveller inspect a parcel at pickup?', answer: 'Yes. Travellers should compare the parcel with its declared details and may ask to inspect it. They should refuse unknown, prohibited or unsafe contents.'},
      {question: 'What if the receiver cannot meet at drop-off?', answer: 'The traveller can report receiver unavailability from Booking Details. The sender can choose an available next step in the app. If help is still needed, open a ticket for that parcel.'},
    ],
  },
  {
    id: 'payments-changes',
    title: 'Payments & changes',
    description: 'Price, cancellations and getting help',
    questions: [
      {question: 'When does the sender pay?', answer: 'The sender reviews the price and pays after the traveller accepts the parcel offer. Payment must be confirmed before the parcel is committed to the journey.'},
      {question: 'Can I cancel a parcel booking or journey?', answer: 'Cancellation options depend on the booking or journey stage. Check the applicable cancellation policy and the available action in the app. If a parcel is already with a traveller, contact support promptly.'},
      {question: 'Will I receive a refund if something goes wrong?', answer: 'Refunds depend on the booking state, applicable policy and what the support review finds. Do not assume an automatic or full refund; check the cancellation and parcel policies for details.'},
      {question: 'What if my parcel or journey has a problem?', answer: 'Open Profile → Help & support → Create ticket in the app. Choose the closest topic and link your paid parcel if it appears. For a journey issue, include its JRN reference in the description.'},
    ],
  },
] as const;
