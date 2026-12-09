import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Floodrop — Send parcels with journeys already happening',
  description: 'A smarter way to send parcels between cities with verified travellers and secure handovers.',
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
