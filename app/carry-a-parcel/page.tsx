import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {CarryParcelPage} from '@/components/traveller/carry-parcel-page';
import {travellerSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Carry a Parcel & Earn on Your Journey | Floodrop',
  description: 'Already travelling between cities? Carry a parcel on your planned journey and earn extra. Check parcel details and earnings before accepting.',
  keywords: ['carry a parcel', 'earn while travelling', 'traveller parcel delivery', 'intercity parcel journey', 'Floodrop traveller'],
  robots: {index: true, follow: true},
  alternates: {canonical: '/carry-a-parcel'},
};

export default function CarryAParcelPage() {
  return (
    <>
      <JsonLd data={travellerSchema} />
      <SiteHeader />
      <CarryParcelPage />
      <SiteFooter />
    </>
  );
}
