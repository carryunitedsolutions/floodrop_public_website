import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: 'Privacy & Cookie Policy | Floodrop',
  description: 'Read how Floodrop handles personal information, device permissions, service data and cookies for its Parcel service.',
  keywords: ['Floodrop privacy policy', 'Floodrop cookie policy', 'parcel service privacy'],
  alternates: {canonical: '/privacy'},
};

export default function PrivacyPage() {
  return <LegalPage
    action={{
      label: 'Delete your account & data',
      description: 'Want to request deletion? See the steps and contact Floodrop Support.',
      href: '/delete-account',
    }}
    description="How Floodrop handles personal information, device permissions, service data and website tracking technologies for Parcel services."
    documents={[
      {file: 'privacy-policy.txt', label: 'Floodrop Privacy Policy'},
      {file: 'cookie-policy.txt', label: 'Cookie Policy'},
    ]}
    title="Privacy Policy"
  />;
}
