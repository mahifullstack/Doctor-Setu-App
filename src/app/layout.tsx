import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/views/components/Navbar/Navbar';
import { Footer } from '@/views/components/Footer/Footer';

export const metadata: Metadata = {
  title: 'Doctor Setu — Top Doctors. Zero Guesswork.',
  description:
    'Doctor Setu - Instant doctor booking, verified specialists, 24/7 telemedicine consultations, and doorstep lab tests.',
  keywords: [
    'Doctor Setu',
    'Doctor Booking',
    'Telemedicine',
    'Lab Test Booking',
    'Healthcare Portal',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
