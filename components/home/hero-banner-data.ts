export type HeroBannerItem = {
  alt: string;
  description: string;
  eyebrow: string;
  heading: [string, string];
  id: 'traveller' | 'sender';
  image: string;
  imageHeight: number;
  imageWidth: number;
  primaryCta: {href: string; label: string};
  secondaryCta: {href: string; label: string};
  theme: 'light' | 'amber';
};

export const heroBanners: readonly HeroBannerItem[] = [
  {
    alt: 'Sender handing a cardboard parcel to a traveller with a backpack and suitcase',
    description: "Connect with travellers heading towards your parcel's destination and discover a smarter way to send parcels.",
    eyebrow: 'For senders',
    heading: ['Send Smart.', 'Deliver Anywhere.'],
    id: 'sender',
    image: '/images/banners/sender-hero.webp',
    imageHeight: 1024,
    imageWidth: 1536,
    primaryCta: {href: '/parcel#send', label: 'Send a Parcel'},
    secondaryCta: {href: '/#how-it-works', label: 'How It Works'},
    theme: 'amber',
  },
  {
    alt: 'Traveller with a backpack and suitcase receiving a parcel for an upcoming journey',
    description: 'Turn your everyday journeys into earning opportunities. Deliver parcels along your existing travel route.',
    eyebrow: 'For travellers',
    heading: ['Travel More.', 'Earn More.'],
    id: 'traveller',
    image: '/images/banners/traveller-with-transport-v2.png',
    imageHeight: 1034,
    imageWidth: 1521,
    primaryCta: {href: '/parcel#carry', label: 'Become a Traveller'},
    secondaryCta: {href: '/#how-it-works', label: 'How It Works'},
    theme: 'light',
  },
] as const;
