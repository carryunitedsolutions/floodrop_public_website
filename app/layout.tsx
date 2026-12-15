import type {Metadata} from 'next';
import {LanguageProvider} from '@/components/layout/language-provider';
import {SITE_URL} from '@/lib/seo/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Fast Intercity Parcel Delivery with Travellers | Floodrop',
  description: 'Send parcels between cities with travellers already going your way. Explore Floodrop Parcel for faster delivery options and simple handovers.',
  icons: {icon: '/branding/floodrop-favicon-round.png', apple: '/branding/floodrop-icon.png'},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
