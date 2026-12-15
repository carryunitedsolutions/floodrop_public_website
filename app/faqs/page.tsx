import type {Metadata} from 'next';
import {FaqsPageContent} from '@/components/faqs/faqs-page';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {faqSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Parcel Delivery FAQs | Send & Carry with Floodrop',
  description: 'Find answers about sending parcels, carrying on a journey, traveller verification, handovers, payments and support with Floodrop Parcel.',
  keywords: ['Floodrop FAQs', 'parcel delivery questions', 'send parcel FAQ', 'carry parcel FAQ', 'parcel handover help'],
  robots: {index: true, follow: true},
  alternates: {canonical: '/faqs'},
};

export default function FaqsPage() {
  return <><JsonLd data={faqSchema} /><SiteHeader /><FaqsPageContent /><SiteFooter /></>;
}
