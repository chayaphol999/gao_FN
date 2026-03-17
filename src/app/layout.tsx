import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import './index.css';
import { Providers } from '@/lib/Providers';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KornKanok Bus Booking',
  description: 'Bus booking system with user, trip, ticket, payment and report management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
