import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { ToastProvider } from '@/context/ToastContext';
import { Navbar } from '@/views/components/Navbar/Navbar';
import { Footer } from '@/views/components/Footer/Footer';
import { getCachedCmsData, getCachedDepartmentsWithCounts } from '@/lib/home-data';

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

async function FooterWithData() {
  let cmsSettings;
  let deptLinks: { name: string; slug: string }[] = [];
  try {
    const [cms, depts] = await Promise.all([
      getCachedCmsData(),
      getCachedDepartmentsWithCounts(),
    ]);
    cmsSettings = cms.settings;
    deptLinks = depts.map((d) => ({ name: d.title, slug: d.slug }));
  } catch {
    // Fallback if DB is unavailable during static build
  }

  return <Footer settings={cmsSettings} departments={deptLinks} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
<<<<<<< HEAD
          <ToastProvider>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            {children}
            <Suspense fallback={null}>
              <FooterWithData />
            </Suspense>
          </ToastProvider>
=======
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          {children}
          <Suspense fallback={null}>
            <FooterWithData />
          </Suspense>
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        </LanguageProvider>
      </body>
    </html>
  );
}
