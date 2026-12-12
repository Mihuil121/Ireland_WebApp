import type { Metadata } from 'next';
import './globals.css';
import Providers from './Providers';

export const metadata: Metadata = {
  title: 'Ireland — My Dream Destination',
  description:
    'A personal guide to Ireland: geography, history, culture, cities and the best places to visit.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
