import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {title: 'Privacy Policy | Floodrop', description: 'Floodrop privacy and cookie policy for Parcel services.'};

export default function PrivacyPage() {
  return <LegalPage
    description="How Floodrop handles personal information, device permissions, service data and website tracking technologies for Parcel services."
    documents={[
      {file: 'privacy-policy.txt', label: 'Floodrop Privacy Policy'},
      {file: 'cookie-policy.txt', label: 'Cookie Policy'},
    ]}
    title="Privacy Policy"
  />;
}
