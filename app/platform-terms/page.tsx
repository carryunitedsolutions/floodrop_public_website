import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: 'General Platform Terms | Floodrop',
  description: 'Read the terms for using Floodrop, including account responsibilities, acceptable use, payments and dispute assistance.',
  keywords: ['Floodrop platform terms', 'Floodrop terms of use', 'parcel platform conditions'],
  alternates: {canonical: '/platform-terms'},
};

export default function PlatformTermsPage() {
  return <LegalPage
    description="The general agreement governing access to Floodrop, platform responsibilities, acceptable use, payments and dispute assistance."
    documents={[{file: 'general-platform-terms.txt', label: 'General Platform Terms of Use'}]}
    title="General Platform Terms"
  />;
}
