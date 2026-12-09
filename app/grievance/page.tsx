import type {Metadata} from 'next';
import {LegalPage} from '@/components/legal/legal-page';

export const metadata: Metadata = {title: 'Grievance Redressal Policy | Floodrop', description: 'How to raise and escalate a grievance with Floodrop.'};

export default function GrievancePage() {
  return <LegalPage
    description="How customers can contact support, register a complaint, understand review timelines and escalate unresolved concerns."
    documents={[{file: 'grievance-redressal-policy.txt', label: 'Grievance Redressal Policy'}]}
    title="Grievance Redressal Policy"
  />;
}
