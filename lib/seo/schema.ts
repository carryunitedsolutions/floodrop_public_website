import {faqGroups} from '@/components/faqs/faqs-content';
import {absoluteUrl, SITE_URL} from './site';

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;
const parcelServiceId = `${SITE_URL}/services#parcel-service`;

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: 'Floodrop',
  url: absoluteUrl('/'),
  logo: absoluteUrl('/branding/floodrop-icon.png'),
  sameAs: [
    'https://www.instagram.com/floodrop/',
    'https://www.facebook.com/profile.php?id=61597519594469',
    'https://x.com/floodropx',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: '+91-99557-39557',
    url: absoluteUrl('/help-support'),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: 'Floodrop',
  url: absoluteUrl('/'),
  publisher: {'@id': organizationId},
  inLanguage: 'en-IN',
};

const parcelService = {
  '@type': 'Service',
  '@id': parcelServiceId,
  name: 'Floodrop Parcel',
  serviceType: 'Intercity parcel matching and delivery coordination',
  description: 'Send a parcel between cities or carry one on a journey you already plan. Floodrop keeps the match, payment and handovers connected in one booking.',
  url: absoluteUrl('/services'),
  provider: {'@id': organizationId},
};

function webPage(path: string, name: string, description: string, type = 'WebPage') {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: {'@id': websiteId},
    about: {'@id': parcelServiceId},
    inLanguage: 'en-IN',
  };
}

function graph(nodes: readonly object[]) {
  return {'@context': 'https://schema.org', '@graph': nodes};
}

export const homeSchema = graph([
  organization,
  website,
  webPage('/', 'Floodrop — Send parcels with journeys already happening', 'Send parcels between cities with travellers already going there.'),
]);

export const servicesSchema = graph([
  webPage('/services', 'Our Services | Floodrop Parcel', 'Send a parcel between cities or carry one on a journey you already plan.'),
  parcelService,
]);

export const parcelSchema = graph([
  webPage('/parcel', 'Floodrop Parcel', 'Intercity parcel bookings, traveller journeys and secure handovers.'),
]);

export const senderSchema = graph([
  webPage('/send-a-parcel', 'Send Your Parcel. Super Fast. | Floodrop', 'Send parcels to another city with travellers already going there.'),
]);

export const travellerSchema = graph([
  webPage('/carry-a-parcel', 'Carry a Parcel. Earn Extra. | Floodrop', 'Carry a parcel on a planned intercity journey and review your earning before accepting.'),
]);

export const howItWorksSchema = graph([
  webPage('/how-it-works', 'How Floodrop Parcel Works', 'See how a sender booking and traveller journey move through matching, payment, pickup and receiver handover.'),
]);

export const helpSupportSchema = graph([
  webPage('/help-support', 'Parcel Help & Support | Floodrop', 'Find answers and create a ticket in the app for a parcel, journey, KYC or payment question.', 'ContactPage'),
]);

export const faqSchema = graph([
  {
    ...webPage('/faqs', 'Floodrop Parcel FAQs', 'Answers about sending parcels, carrying on a journey, handovers and payments.', 'FAQPage'),
    mainEntity: faqGroups.flatMap(group => group.questions.map(({question, answer}) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {'@type': 'Answer', text: answer},
    }))),
  },
]);
