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
    description: 'Send parcels to another city with travellers already going there.',
    eyebrow: 'For senders',
    heading: ['Send your parcel.', 'Super fast.'],
    id: 'sender',
    image: '/images/banners/sender-hero.webp',
    imageHeight: 1024,
    imageWidth: 1536,
    primaryCta: {href: '/send-a-parcel', label: 'Send a parcel'},
    secondaryCta: {href: '/how-it-works', label: 'How It Works'},
    theme: 'amber',
  },
  {
    alt: 'Traveller with a backpack and suitcase receiving a parcel for an upcoming journey',
    description: 'Help someone send a parcel super fast on your planned journey.',
    eyebrow: 'For travellers',
    heading: ['Already travelling?', 'Carry a parcel. Earn extra.'],
    id: 'traveller',
    image: '/images/banners/traveller-with-transport-v2.png',
    imageHeight: 1034,
    imageWidth: 1521,
    primaryCta: {href: '/carry-a-parcel', label: 'Carry a parcel'},
    secondaryCta: {href: '/how-it-works', label: 'How It Works'},
    theme: 'light',
  },
] as const;
