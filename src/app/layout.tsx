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
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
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
