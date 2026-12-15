import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {SendParcelPage} from '@/components/sender/send-parcel-page';
import {senderSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Send a Parcel Between Cities | Floodrop',
  description: 'Send a parcel with a traveller already going to your destination. Compare journeys, check meeting points and review the price before booking.',
  keywords: ['send a parcel', 'intercity parcel delivery', 'send parcel with traveller', 'fast parcel delivery', 'Floodrop sender'],
  robots: {index: true, follow: true},
  alternates: {canonical: '/send-a-parcel'},
};

export default function SendAParcelPage() {
  return (
    <>
      <JsonLd data={senderSchema} />
      <SiteHeader />
      <SendParcelPage />
      <SiteFooter />
    </>
  );
}
