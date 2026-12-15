import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {ServicesPage as ServicesContent} from '@/components/services/services-page';
import {servicesSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Intercity Parcel Delivery Service | Floodrop',
  description: 'Explore Floodrop Parcel: send a parcel between cities or carry one on a journey you already have planned. See how bookings and handovers work.',
  keywords: ['intercity parcel service', 'parcel delivery service', 'send a parcel', 'carry a parcel', 'Floodrop services'],
  alternates: {canonical: '/services'},
};

export default function ServicesPage() {
  return <main id="top" className="overflow-x-clip"><JsonLd data={servicesSchema} /><SiteHeader /><ServicesContent /><SiteFooter /></main>;
}
