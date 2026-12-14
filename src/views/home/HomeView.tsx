'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Doctor, Speciality, Lab } from '@/models';
import type {
  CmsBannerItem,
  CmsFaqItem,
  CmsTestimonialItem,
  SiteSettingsMap,
} from '@/lib/home-data';
import { HeroSection } from './HeroSection';
import { FeaturesMarquee } from './FeaturesMarquee/FeaturesMarquee';
import { CategoryDoctors } from './CategoryDoctors/CategoryDoctors';
import { CategoryLabs } from './CategoryLabs/CategoryLabs';
import { HealthAnalyticsSection } from './HealthAnalyticsSection';
import { SymptomVisualizer3D } from './SymptomVisualizer3D';
import { SmartReport3DSection } from './SmartReport3DSection';
import { HowItWorksSection } from './HowItWorksSection';
import { EmergencyCtaSection } from './EmergencyCtaSection';
import { BookingModal } from '../components/BookingModal/BookingModal';
import { LabBookingModal } from '../components/LabBookingModal/LabBookingModal';
import { AdSection } from './AdSection';

interface HomeViewProps {
  initialDoctors: Doctor[];
  totalApprovedDoctors?: number;
  specialities: Speciality[];
  verifiedLabs?: Lab[];
  banners?: CmsBannerItem[];
  faqs?: CmsFaqItem[];
  testimonials?: CmsTestimonialItem[];
  settings?: SiteSettingsMap;
}

export const HomeView: React.FC<HomeViewProps> = ({
  initialDoctors,
  totalApprovedDoctors,
  specialities,
  verifiedLabs = [],
  banners = [],
  faqs = [],
  testimonials = [],
  settings,
}) => {
  const router = useRouter();
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<Doctor | null>(null);
  const [selectedLabForBooking, setSelectedLabForBooking] = useState<Lab | null>(null);

  const handleOpenGeneralBooking = () => {
    if (initialDoctors[0]) {
      setSelectedDoctorForBooking(initialDoctors[0]);
    } else {
      router.push('/patient/book');
    }
  };

  const handleOpenGeneralLabBooking = () => {
    if (verifiedLabs.length > 0) {
      setSelectedLabForBooking(verifiedLabs[0]);
    } else {
      router.push('/patient/lab-booking');
    }
  };

  return (
    <main>
      {/* 1. High-End Editorial Hero Section */}
      <HeroSection onOpenBookingModal={handleOpenGeneralBooking} settings={settings} />

      {/* 2. Continuous Features Infinite Marquee */}
      <FeaturesMarquee />

      {/* 3. Dedicated Verified Doctors Section */}
      <CategoryDoctors
        specialities={specialities}
        allDoctors={initialDoctors}
        totalApprovedDoctors={totalApprovedDoctors ?? initialDoctors.length}
        onBookDoctor={(doc) => setSelectedDoctorForBooking(doc)}
      />

      {/* Ad Placement 1: Diagnostic Checkup Spotlight Offer */}
      <AdSection
        placement="spotlight"
        banner={banners[0]}
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 4. Dedicated Verified Diagnostic Labs Section */}
      <CategoryLabs
        allLabs={verifiedLabs}
        onBookLab={(lab) => setSelectedLabForBooking(lab)}
      />

      {/* Ad Placement 2: Dual Healthcare Partner Showcase (Insurance + Pharmacy) */}
      <AdSection
        placement="dual-partners"
        banner={banners[1]}
        secondaryBanner={banners[4]}
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 5. 3-Step Simple Process (Easy to understand right after Doctors & Labs) */}
      <HowItWorksSection />

      {/* 6. Real-Time Graphical Analytics & Health Telemetry Charts */}
      <HealthAnalyticsSection
        onBookDoctorSlot={handleOpenGeneralBooking}
        onBookLabTest={handleOpenGeneralLabBooking}
      />

      {/* Ad Placement 3: Specialist Wellness & Heart/Diabetes Drive */}
      <AdSection
        placement="wellness-dark"
        banner={banners[2]}
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 7. 3D Anatomical Organ Health & Specialist Intelligence */}
      <SymptomVisualizer3D
        onSelectDoctor={(name) => {
          const doc =
            initialDoctors.find((d) =>
              d.name.toLowerCase().includes(name.toLowerCase())
            ) || initialDoctors[0];
          setSelectedDoctorForBooking(doc);
        }}
      />

      {/* 8. 3D Smart WhatsApp Diagnostics & Digital Health Locker */}
      <SmartReport3DSection />

      {/* Ad Placement 4: Family Care Pass & Partner Network Strip */}
      <AdSection
        placement="compact-strip"
        banner={banners[3]}
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 9. CMS Patient Testimonials & FAQs (if present in DB) */}
      {(testimonials.length > 0 || faqs.length > 0) && (
        <section style={{ padding: '4rem 0', background: 'var(--bg-cream)' }}>
          <div className="container">
            {testimonials.length > 0 && (
              <div style={{ marginBottom: faqs.length > 0 ? '3rem' : 0 }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    marginBottom: '1.25rem',
                    textAlign: 'center',
                  }}
                >
                  Trusted by Patients
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '1.25rem',
                  }}
                >
                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-card)',
                        padding: '1.35rem',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    >
                      <div style={{ color: 'var(--accent-amber)', marginBottom: '0.5rem' }}>
                        {'★'.repeat(item.rating)}
                      </div>
                      <p style={{ color: 'var(--text-main)', fontSize: '0.94rem', marginBottom: '0.75rem' }}>
                        “{item.quote}”
                      </p>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {faqs.length > 0 && (
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    marginBottom: '1.25rem',
                    textAlign: 'center',
                  }}
                >
                  Frequently Asked Questions
                </h2>
                <div
                  style={{
                    maxWidth: '820px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  {faqs.map((faq) => (
                    <details
                      key={faq.id}
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1rem 1.25rem',
                      }}
                    >
                      <summary style={{ fontWeight: 700, cursor: 'pointer', color: 'var(--text-main)' }}>
                        {faq.question}
                      </summary>
                      <p style={{ marginTop: '0.6rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 10. 24/7 Rapid Medical Helpline & Doorstep Lab Testing Banner */}
      <div id="emergency-support">
        <EmergencyCtaSection
          onOpenBookingModal={() => {
            if (verifiedLabs.length > 0) {
              setSelectedLabForBooking(verifiedLabs[0]);
            } else {
              handleOpenGeneralBooking();
            }
          }}
        />
      </div>

      {/* 11. Interactive Appointment Booking Modal */}
      {selectedDoctorForBooking && (
        <BookingModal
          doctor={selectedDoctorForBooking}
          onClose={() => setSelectedDoctorForBooking(null)}
        />
      )}
      {selectedLabForBooking && (
        <LabBookingModal
          lab={selectedLabForBooking}
          onClose={() => setSelectedLabForBooking(null)}
        />
      )}
    </main>
  );
};
