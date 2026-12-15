import type {Metadata} from 'next';
import {AppStoreRedirect} from '@/components/layout/app-store-redirect';

export const metadata: Metadata = {
  title: 'Get the Floodrop App | Floodrop',
  description: 'Open the Floodrop app listing for your device when it becomes available.',
  robots: {index: false, follow: true},
  alternates: {canonical: '/get-started'},
};

export default function GetStartedPage() {
  return <AppStoreRedirect />;
}
