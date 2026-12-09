import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {title: 'Parcel Policies | Floodrop', description: 'Floodrop Parcel policies for liability, restricted items, cancellations and community safety.'};

export default function ParcelPoliciesPage() {
  return <LegalPage
    description="The operational policies governing parcel loss or damage, item restrictions, cancellations and refunds, and safe community conduct."
    documents={[
      {file: 'parcel-loss-damage-liability.txt', label: 'Parcel Loss, Damage and Liability Policy'},
      {file: 'prohibited-restricted-items.txt', label: 'Prohibited and Restricted Items Policy'},
      {file: 'cancellation-refund-penalty.txt', label: 'Cancellation, Refund and Penalty Policy'},
      {file: 'safety-community-guidelines.txt', label: 'Safety and Community Guidelines'},
    ]}
    title="Parcel Policies"
  />;
}
