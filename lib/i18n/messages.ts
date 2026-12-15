export const messages = {
  en: {
    Navigation: {
      home: 'Home',
      howItWorks: 'How it works',
      services: 'Our Services',
      faqs: 'FAQs',
      getStarted: 'Get started',
      language: 'Website language',
    },
    Hero: {
      sender: {
        eyebrow: 'For senders',
        firstLine: 'Send your parcel.',
        secondLine: 'Super fast.',
        description: 'Send parcels to another city with travellers already going there.',
        primaryCta: 'Send a parcel',
        secondaryCta: 'How It Works',
      },
      traveller: {
        eyebrow: 'For travellers',
        firstLine: 'Already travelling?',
        secondLine: 'Carry a parcel. Earn extra.',
        description: 'Help someone send a parcel super fast on your planned journey.',
        primaryCta: 'Carry a parcel',
        secondaryCta: 'How It Works',
      },
    },
    Journey: {
      title: 'Your parcel can travel by train or flight.',
      description: 'Find a traveller going to your parcel’s destination.',
      routeExample: 'Route example',
      withOthers: 'With others',
      withUs: 'With us',
      courier: 'Courier',
      train: 'Train',
      flight: 'Flight',
      note: 'Illustrative route comparison. Train and flight times are journey estimates; actual parcel delivery depends on the selected journey and handovers.',
    },
    Modes: {
      eyebrow: 'Travel modes',
      title: 'Travelling by train, bus, car or flight?',
      description: 'Your parcel can travel with someone already going your way.',
      note: 'Availability depends on published journeys. Delivery timing depends on the selected journey and handovers.',
    },
  },
  hi: {
    Navigation: {
      home: 'होम',
      howItWorks: 'कैसे काम करता है',
      services: 'हमारी Services',
      faqs: 'FAQs',
      getStarted: 'शुरू करें',
      language: 'वेबसाइट की भाषा',
    },
    Hero: {
      sender: {
        eyebrow: 'पार्सल भेजने वालों के लिए',
        firstLine: 'पार्सल भेजें।',
        secondLine: 'Super Fast.',
        description: 'दूसरे शहर पार्सल भेजें, उस तरफ जा रहे travellers के साथ।',
        primaryCta: 'पार्सल भेजें',
        secondaryCta: 'कैसे काम करता है',
      },
      traveller: {
        eyebrow: 'Travellers के लिए',
        firstLine: 'कहीं जा रहे हैं?',
        secondLine: 'पार्सल ले जाएँ। Extra कमाएँ।',
        description: 'अपनी पहले से तय journey पर किसी का पार्सल Super Fast पहुँचाने में मदद करें।',
        primaryCta: 'पार्सल ले जाएँ',
        secondaryCta: 'कैसे काम करता है',
      },
    },
    Journey: {
      title: 'आपका पार्सल train या flight से जा सकता है।',
      description: 'पार्सल की मंज़िल की तरफ जा रहा traveller खोजें।',
      routeExample: 'Route का उदाहरण',
      withOthers: 'दूसरों के साथ',
      withUs: 'हमारे साथ',
      courier: 'Courier',
      train: 'Train',
      flight: 'Flight',
      note: 'यह सिर्फ route का उदाहरण है। Train और flight का समय यात्रा का अनुमान है; असल parcel delivery चुनी गई journey और handover पर निर्भर करेगी।',
    },
    Modes: {
      eyebrow: 'Travel modes',
      title: 'Train, bus, car या flight से जा रहे हैं?',
      description: 'आपका पार्सल उसी तरफ जा रहे traveller के साथ जा सकता है।',
      note: 'Mode की availability published journeys पर निर्भर है। Delivery का समय चुनी गई journey और handovers पर निर्भर है।',
    },
  },
} as const;

export type SiteLocale = keyof typeof messages;
