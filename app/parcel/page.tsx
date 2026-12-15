import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {ParcelHero} from '@/components/parcel/parcel-hero';
import {ParcelRoles} from '@/components/parcel/parcel-roles';
import {JsonLd} from '@/components/seo/json-ld';
import {parcelSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Floodrop Parcel | Send or Carry Parcels Between Cities',
  description: 'Floodrop Parcel connects people sending parcels between cities with travellers already going that way. Explore sender and traveller options.',
  keywords: ['Floodrop Parcel', 'intercity parcels', 'send parcel between cities', 'traveller parcel delivery'],
  alternates: {canonical: '/parcel'},
};

export default function ParcelPage() {
  return <main id="top" className="overflow-x-clip"><JsonLd data={parcelSchema} /><SiteHeader/><ParcelHero/><ParcelRoles/><SiteFooter/></main>;
}
