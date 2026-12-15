import type {Metadata} from 'next';
import {SiteFooter} from '@/components/layout/site-footer';
import {SiteHeader} from '@/components/layout/site-header';
import {JsonLd} from '@/components/seo/json-ld';
import {HelpSupportPage as HelpSupportContent} from '@/components/support/help-support-page';
import {helpSupportSchema} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Parcel Help & Support | Floodrop',
  description: 'Get help with a Floodrop parcel, traveller journey, KYC or payment. Find answers and learn how to create a support ticket in the app.',
  keywords: ['Floodrop support', 'parcel support', 'traveller journey help', 'KYC help', 'create support ticket'],
  robots: {index: true, follow: true},
  alternates: {canonical: '/help-support'},
};

export default function HelpSupportPage() {
  return <><JsonLd data={helpSupportSchema} /><SiteHeader /><HelpSupportContent /><SiteFooter /></>;
}
