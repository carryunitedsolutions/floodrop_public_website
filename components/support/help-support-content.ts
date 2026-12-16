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

export const supportTopicsHi = [
  {
    id: 'parcel-delivery',
    label: 'Parcel और delivery',
    description: 'Pickup, drop-off, देरी और parcel की condition',
    questions: [
      {
        question: 'मेरा parcel देर से पहुँच रहा है। मुझे क्या करना चाहिए?',
        answer: 'App में latest booking stage देखें। मदद चाहिए तो Profile → Help & support → Create ticket खोलें, Delivery चुनें और selector में paid parcel दिखे तो उसे link करें। क्या बदला है और handover कब होना था, यह साफ़-साफ़ लिखें।',
      },
      {
        question: 'क्या support ticket के साथ अपना parcel जोड़ सकता हूँ?',
        answer: 'हाँ। Parcel ticket बनाते समय आप अपने recent paid parcels में से किसी एक को optionally select कर सकते हैं। Unpaid offers नहीं दिखते। Parcel list में न हो तो general ticket बनाएँ और description में BKG reference लिखें।',
      },
      {
        question: 'Pickup और delivery OTP कैसे काम करते हैं?',
        answer: 'Physical pickup के समय sender matched traveller को pickup OTP देता है। Delivery पर receiver अलग drop-off OTP देता है। कोई भी OTP ticket, message या phone call में कभी share न करें।',
      },
      {
        question: 'अगर receiver traveller से न मिल पाए तो क्या होगा?',
        answer: 'Traveller Booking Details से receiver unavailable होने की report कर सकता है। इसके बाद sender app में उपलब्ध resolution चुन सकता है। Handover में फिर भी मदद चाहिए तो उस parcel से linked Delivery ticket बनाएँ।',
      },
      {
        question: 'खोए या damaged parcel की report कैसे करूँ?',
        answer: 'Ticket बनाएँ, उपलब्ध हो तो संबंधित paid parcel चुनें, सबसे सही topic select करें और बताएं कि क्या हुआ। Parcel photos या दूसरे useful evidence संभालकर रखें। In-transit parcel ले जा रहे eligible traveller को app में “Parcel lost” option दिख सकता है; report से investigation शुरू होती है, parcel अपने-आप lost mark नहीं होता।',
      },
      {
        question: 'Live location क्यों नहीं दिख रही?',
        answer: 'Live location sharing optional है। App में booking stage और handover updates देखें। Parcel की progress clear न हो तो booking reference के साथ Delivery ticket बनाएँ।',
      },
    ],
  },
  {
    id: 'journey-earnings',
    label: 'Journey और earnings',
    description: 'Traveller trips, offers, payments और payouts',
    questions: [
      {
        question: 'मेरी journey बदल गई या cancel हो गई। मदद कैसे मिलेगी?',
        answer: 'App में जल्द से जल्द change update या report करें। Booking या Delivery topic में ticket बनाएँ और JRN reference, departure date और linked BKG reference लिखें। Parcel pickup कर चुके हैं तो उसे सुरक्षित रखें और support instructions follow करें।',
      },
      {
        question: 'मुझे parcel offers क्यों नहीं मिल रहे?',
        answer: 'Offers route, schedule, available capacity और sender demand पर depend करते हैं। Published journey की details सही हैं या नहीं, check करें। किसी particular journey में issue हो तो Create ticket में Booking चुनें और JRN reference लिखें।',
      },
      {
        question: 'क्या हर parcel offer accept करना जरूरी है?',
        answer: 'नहीं। पहले parcel details, route, meeting points और earning review करें। वही offer accept करें जिसे आप अपनी planned journey पर safely ले जा सकते हैं।',
      },
      {
        question: 'Accepted parcel कब confirm होता है?',
        answer: 'सिर्फ offer से capacity reserve नहीं होती। पहले traveller accept करता है, फिर sender payment करता है। Payment confirm होने के बाद parcel journey के लिए committed होता है।',
      },
      {
        question: 'मेरी traveller earning कब मिलेगी?',
        answer: 'Accept करने से पहले earning दिखाई जाती है। Successful delivery, confirmed sender payment और जरूरी checks के बाद payout eligible होता है। App में payout status follow करें या support ticket में Payment चुनें।',
      },
      {
        question: 'Journey publish करने के लिए travel proof जरूरी है?',
        answer: 'Travel ticket या proof image अभी optional है। उपलब्ध होने पर app eligible journey में इसे जोड़ने देता है। Upload में मदद चाहिए तो Booking चुनें और JRN reference लिखें।',
      },
    ],
  },
  {
    id: 'identity-account',
    label: 'Identity और account',
    description: 'Traveller KYC, sign-in और account access',
    questions: [
      {
        question: 'Traveller verify कैसे होता है?',
        answer: 'भारत में travellers अपनी सहमति से DigiLocker के जरिए Aadhaar verify करते हैं और live selfie check पूरा करते हैं। Journey publish करने या parcel accept करने से पहले जरूरी verification पूरा होना चाहिए।',
      },
      {
        question: 'DigiLocker या selfie check fail हो गया। क्या select करूँ?',
        answer: 'Create ticket खोलकर KYC and identity चुनें। कौन-सा step fail हुआ और app में क्या error दिखा, यह लिखें। Ticket description में पूरा Aadhaar number, OTP या selfie paste न करें।',
      },
      {
        question: 'क्या senders को travellers जैसा KYC करना पड़ता है?',
        answer: 'Parcel carry करने से पहले traveller identity verification जरूरी है। मौजूदा flow में sender और receiver का government-ID verification optional है।',
      },
      {
        question: 'App में sign in नहीं हो रहा। Support से कैसे संपर्क करूँ?',
        answer: 'Account access help के लिए +91 99557 39557 पर call करें। Sign in होने के बाद Profile → Help & support से Account ticket बना सकते हैं। Login OTP या password किसी से share न करें।',
      },
    ],
  },
  {
    id: 'tickets-contact',
    label: 'Tickets और contact',
    description: 'Support request बनाएँ, follow करें और close करें',
    questions: [
      {
        question: 'Support ticket कैसे बनाऊँ?',
        answer: 'Floodrop mobile app में Profile → Help & support → Create ticket पर जाएँ। Parcel चुनें, topic select करें, चाहें तो paid parcel link करें, फिर छोटा title और clear description लिखें।',
      },
      {
        question: 'कौन-सा topic चुनना चाहिए?',
        answer: 'सबसे नज़दीकी topic चुनें: journey या offer के लिए Booking; pickup या drop-off के लिए Delivery; पैसे के सवालों के लिए Payment या Refund; verification के लिए KYC and identity; sign-in के लिए Account; safety concern के लिए Safety। कोई match न हो तो Other चुनें।',
      },
      {
        question: 'Support को issue समझने के लिए कौन-सी details चाहिए?',
        answer: 'Relevant हो तो BKG या JRN reference, date, आपकी expectation, असल में क्या हुआ और app में दिखा message लिखें। Parcel selector eligible paid parcel को directly link कर सकता है। OTP, password, card PIN या पूरा Aadhaar number कभी न लिखें।',
      },
      {
        question: 'Ticket के replies कहाँ देख सकता हूँ?',
        answer: 'Profile → Help & support खोलें, अपना ticket चुनें और उसकी conversation में reply पढ़ें या भेजें। Team के काम करने के दौरान वहीं status follow कर सकते हैं।',
      },
      {
        question: 'क्या एक parcel के लिए दो tickets खोल सकता हूँ?',
        answer: 'Selected parcel पर active ticket पहले से है तो app वही conversation खोल देता है। अपना update वहीं जोड़ें ताकि support team के पास पूरी history एक जगह रहे।',
      },
      {
        question: 'क्या ticket close कर सकता हूँ?',
        answer: 'हाँ। Active ticket को उसकी conversation से close कर सकते हैं। Closing permanent है, इसलिए बाद में उस ticket पर और reply नहीं जोड़ पाएँगे।',
      },
      {
        question: 'क्या ticket बनाने के बजाय call कर सकता हूँ?',
        answer: 'हाँ। +91 99557 39557 पर call करें। Parcel, journey और KYC questions के लिए ticket से सही topic, optional linked parcel और app में follow करने लायक conversation मिलती है।',
      },
    ],
  },
] as const;
