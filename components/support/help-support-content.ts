export const supportTopics = [
  {
    id: 'parcel-delivery',
    label: 'Parcel & delivery',
    description: 'Pickup, drop-off, delays and parcel condition',
    questions: [
      {
        question: 'My parcel is delayed. What should I do?',
        answer: 'Check the latest booking stage in the app. If you need help, open Profile → Help & support → Create ticket, choose Delivery and link the paid parcel if it appears in the selector. Describe what has changed and when you expected the handover.',
      },
      {
        question: 'Can I attach my parcel to a support ticket?',
        answer: 'Yes. When creating a Parcel ticket, you can optionally select one of your recent paid parcels. Unpaid offers do not appear. If your parcel is not listed, you can still create a general ticket and include the BKG reference in the description.',
      },
      {
        question: 'How do pickup and delivery OTPs work?',
        answer: 'The sender shares the pickup OTP with the matched traveller at the physical pickup. The receiver shares the separate drop-off OTP at delivery. Never put either OTP in a ticket, message or phone call.',
      },
      {
        question: 'What if the receiver cannot meet the traveller?',
        answer: 'The traveller can report receiver unavailability from Booking Details. The sender can then choose an available resolution in the app. If the handover still needs help, create a Delivery ticket linked to that parcel.',
      },
      {
        question: 'How do I report a lost or damaged parcel?',
        answer: 'Create a ticket, select the related paid parcel if available, choose the closest topic and describe what happened. Keep any parcel photos or other useful evidence. An eligible traveller carrying an in-transit parcel may see a specific “Parcel lost” option in the app; a report starts an investigation, not an automatic lost status.',
      },
      {
        question: 'Why can’t I see live location?',
        answer: 'Live location sharing is optional. Check the booking stage and handover updates in the app. If the parcel’s progress is unclear, create a Delivery ticket with the booking reference.',
      },
    ],
  },
  {
    id: 'journey-earnings',
    label: 'Journey & earnings',
    description: 'Traveller trips, offers, payments and payouts',
    questions: [
      {
        question: 'My journey changed or was cancelled. How do I get help?',
        answer: 'Update or report the change in the app as soon as possible. Create a ticket under Booking or Delivery and include the JRN reference, departure date and any linked BKG reference. If you already picked up a parcel, keep it safe and follow support instructions.',
      },
      {
        question: 'Why am I not receiving parcel offers?',
        answer: 'Offers depend on the route, schedule, available capacity and sender demand. Check that your published journey details are accurate. If a specific journey is not working as expected, choose Booking in Create ticket and include its JRN reference.',
      },
      {
        question: 'Do I have to accept every parcel offer?',
        answer: 'No. Review the parcel details, route, meeting points and earning first. Accept only an offer you can carry on your planned journey.',
      },
      {
        question: 'When does an accepted parcel become confirmed?',
        answer: 'An offer does not reserve capacity by itself. The traveller accepts first; the sender then pays. The parcel becomes committed to the journey after payment is confirmed.',
      },
      {
        question: 'When will my traveller earning be paid?',
        answer: 'Your earning is shown before you accept. Payout becomes eligible after successful delivery, confirmed sender payment and applicable checks. Follow the payout status in the app or choose Payment in a support ticket.',
      },
      {
        question: 'Is proof of travel required to publish a journey?',
        answer: 'A travel ticket or proof image is currently optional. If you have one, the app lets you add it to an eligible journey. Choose Booking and include the JRN reference if you need help with the upload.',
      },
    ],
  },
  {
    id: 'identity-account',
    label: 'Identity & account',
    description: 'Traveller KYC, sign-in and account access',
    questions: [
      {
        question: 'How is a traveller verified?',
        answer: 'In India, travellers verify Aadhaar through DigiLocker with their consent and complete a live selfie check. Required verification must be completed before they can publish a journey or accept a parcel.',
      },
      {
        question: 'My DigiLocker or selfie check failed. What should I select?',
        answer: 'Open Create ticket and choose KYC and identity. Describe the step that failed and the error shown in the app. Do not paste your full Aadhaar number, OTP or selfie into the ticket description.',
      },
      {
        question: 'Do senders need the same KYC as travellers?',
        answer: 'Traveller identity verification is required before carrying. Sender and receiver government-ID verification is optional in the current flow.',
      },
      {
        question: 'I cannot sign in to the app. How can I contact support?',
        answer: 'Call +91 99557 39557 for account access help. Once you can sign in, you can create an Account ticket from Profile → Help & support. Never share a login OTP or password with anyone.',
      },
    ],
  },
  {
    id: 'tickets-contact',
    label: 'Tickets & contact',
    description: 'Create, follow and close a support request',
    questions: [
      {
        question: 'How do I create a support ticket?',
        answer: 'In the Floodrop mobile app, go to Profile → Help & support → Create ticket. Choose Parcel, select a topic, optionally link a paid parcel, then add a short title and a clear description.',
      },
      {
        question: 'Which topic should I choose?',
        answer: 'Choose the closest available topic: Booking for a journey or offer; Delivery for pickup or drop-off; Payment or Refund for money questions; KYC and identity for verification; Account for sign-in; Safety for a safety concern. If none fits, choose Other.',
      },
      {
        question: 'What details help support understand my issue?',
        answer: 'Include the BKG or JRN reference when relevant, the date, what you expected, what happened and any message shown in the app. The parcel selector can link an eligible paid parcel directly. Never include an OTP, password, card PIN or full Aadhaar number.',
      },
      {
        question: 'Where can I see replies to my ticket?',
        answer: 'Open Profile → Help & support, choose your ticket and read or reply in its conversation. You can follow its status there as the team works on it.',
      },
      {
        question: 'Can I open two tickets for the same parcel?',
        answer: 'If the selected parcel already has an active ticket, the app opens that conversation instead. Add your update there so the support team has the full history in one place.',
      },
      {
        question: 'Can I close a ticket?',
        answer: 'Yes. You can close your active ticket from its conversation. Closing is permanent, so you cannot add more replies to that ticket afterwards.',
      },
      {
        question: 'Can I call instead of creating a ticket?',
        answer: 'Yes. Call +91 99557 39557. For parcel, journey and KYC questions, a ticket gives you a topic, an optional linked parcel and a conversation you can follow in the app.',
      },
    ],
  },
] as const;
