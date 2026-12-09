import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {title: 'Sender Terms & Conditions | Floodrop', description: 'Terms applicable to Parcel senders using Floodrop.'};

export default function SenderTermsPage() {
  return <LegalPage
    description="Role-specific terms covering sender eligibility, parcel declarations, packaging, handover, payment and delivery responsibilities."
    documents={[{file: 'sender-terms.txt', label: 'Sender Terms and Conditions'}]}
    title="Sender Terms & Conditions"
  />;
}
