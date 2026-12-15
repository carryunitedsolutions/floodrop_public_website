import type {Metadata} from 'next';
import {FaqSection} from '@/components/home/faq-section';
import {HeroSection} from '@/components/home/hero-section';
import {HowItWorksSection} from '@/components/home/how-it-works-section';
import {JourneySection} from '@/components/home/journey-section';
import {SafetySection} from '@/components/home/safety-section';
import {TransportModesSection} from '@/components/home/transport-modes-section';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {homeSchema} from '@/lib/seo/schema';
import {absoluteUrl} from '@/lib/seo/site';

export const metadata: Metadata = {
  title: 'Fast Intercity Parcel Delivery with Travellers | Floodrop',
  description: 'Need to send a parcel to another city? Find a traveller going your way. Already travelling? Carry a parcel and earn extra with Floodrop.',
  keywords: ['intercity parcel delivery', 'send parcel with traveller', 'fast parcel delivery', 'carry a parcel', 'Floodrop Parcel'],
  alternates: {canonical: absoluteUrl('/')},
};

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip">
      <JsonLd data={homeSchema} />
      <SiteHeader />
      <HeroSection />
      <JourneySection />
      <TransportModesSection />
      <HowItWorksSection />
      <SafetySection />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
