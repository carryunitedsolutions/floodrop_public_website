import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: 'Grievance Redressal Policy | Floodrop',
  description: 'Learn how to raise a complaint with Floodrop, understand the review process and escalate an unresolved concern.',
  keywords: ['Floodrop grievance policy', 'raise Floodrop complaint', 'parcel complaint escalation'],
  alternates: {canonical: '/grievance'},
};

export default function GrievancePage() {
  return <LegalPage
    description="How customers can contact support, register a complaint, understand review timelines and escalate unresolved concerns."
    documents={[{file: 'grievance-redressal-policy.txt', label: 'Grievance Redressal Policy'}]}
    title="Grievance Redressal Policy"
  />;
}
