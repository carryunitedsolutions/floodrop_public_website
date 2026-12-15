import type {Metadata} from 'next';
import {HowItWorksPage as HowItWorksContent} from '@/components/how-it-works/how-it-works-page';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {howItWorksSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'How Intercity Parcel Delivery Works | Floodrop',
  description: 'See how Floodrop Parcel works for senders and travellers, from creating a booking or journey to parcel pickup and receiver handover.',
  keywords: ['how Floodrop works', 'parcel booking steps', 'traveller journey', 'parcel pickup', 'parcel handover'],
  alternates: {canonical: '/how-it-works'},
};

export default function HowItWorksPage() {
  return <main id="top" className="overflow-x-clip"><JsonLd data={howItWorksSchema} /><SiteHeader /><HowItWorksContent /><SiteFooter /></main>;
}
