import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: 'Traveller Terms & Conditions | Floodrop',
  description: 'Read Floodrop Parcel traveller terms covering verification, journey commitments, parcel custody, delivery proof and earnings.',
  keywords: ['Floodrop traveller terms', 'parcel traveller conditions', 'traveller parcel responsibilities'],
  alternates: {canonical: '/traveller-terms'},
};

export default function TravellerTermsPage() {
  return <LegalPage
    description="Role-specific terms covering traveller verification, journey commitments, parcel custody, delivery proof, earnings and accountability."
    documents={[{file: 'traveller-terms.txt', label: 'Traveller Terms and Conditions'}]}
    title="Traveller Terms & Conditions"
  />;
}
