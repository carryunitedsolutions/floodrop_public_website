import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {ParcelHero} from '@/components/parcel/parcel-hero';
import {ParcelRoles} from '@/components/parcel/parcel-roles';

export const metadata: Metadata = {
  title: 'Floodrop Parcel — Intercity parcel journeys',
  description: 'Explore Floodrop Parcel for sender bookings, traveller journeys and secure parcel handovers.',
};

export default function ParcelPage() {
  return <main id="top" className="overflow-x-clip"><SiteHeader/><ParcelHero/><ParcelRoles/><SiteFooter/></main>;
}
