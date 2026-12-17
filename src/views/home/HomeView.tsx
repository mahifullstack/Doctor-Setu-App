'use client';

<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
=======
import React, { useState } from 'react';
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
  const [isLoggedInPatient, setIsLoggedInPatient] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { success?: boolean; data?: { user?: { role?: string } } } | null) => {
        if (active && json?.success && json.data?.user?.role === 'patient') {
          setIsLoggedInPatient(true);
        }
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  const handleHeroBookAppointment = () => {
    if (isLoggedInPatient) {
      router.push('/patient/book');
      return;
    }
    const section = document.getElementById('doctor-booking');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#doctor-booking');
    }
  };

  const handleOpenGeneralBooking = () => {
    if (initialDoctors[0]) {
      setSelectedDoctorForBooking(initialDoctors[0]);
    } else {
      router.push('/patient/book');
    }
  };
=======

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
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

  const handleOpenGeneralLabBooking = () => {
    if (verifiedLabs.length > 0) {
      setSelectedLabForBooking(verifiedLabs[0]);
    } else {
      router.push('/patient/lab-booking');
    }
  };

  const orderedAdSlots = ([
    { slot: 1 as const, priority: Number(settings?.adSection1Priority || '1') || 1 },
    { slot: 2 as const, priority: Number(settings?.adSection2Priority || '2') || 2 },
    { slot: 3 as const, priority: Number(settings?.adSection3Priority || '3') || 3 },
  ]).sort((a, b) => a.priority - b.priority || a.slot - b.slot);

  return (
    <main id="main-content" tabIndex={-1}>
      {/* 1. Care discovery */}
      <HeroSection onOpenBookingModal={handleHeroBookAppointment} settings={settings} />

      {/* 2. Platform features */}
      <FeaturesMarquee />

      {/* 3. Dedicated Verified Doctors Section */}
      <CategoryDoctors
        specialities={specialities}
        allDoctors={initialDoctors}
        totalApprovedDoctors={totalApprovedDoctors ?? initialDoctors.length}
        onBookDoctor={(doc) => setSelectedDoctorForBooking(doc)}
      />

<<<<<<< HEAD
      {/* Ad Placement 1 (Priority 1) */}
      <AdSection
        sectionSlot={orderedAdSlots[0].slot}
        cards={banners}
=======
      {/* Ad Placement 1: Diagnostic Checkup Spotlight Offer */}
      <AdSection
        placement="spotlight"
        banner={banners[0]}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 4. Dedicated Verified Diagnostic Labs Section */}
      <CategoryLabs
        allLabs={verifiedLabs}
        onBookLab={(lab) => setSelectedLabForBooking(lab)}
      />

<<<<<<< HEAD
      {/* 5. 3-Step Simple Process (Easy to understand right after Doctors & Labs) */}
      <HowItWorksSection />

=======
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

>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      {/* 6. Real-Time Graphical Analytics & Health Telemetry Charts */}
      <HealthAnalyticsSection
        onBookDoctorSlot={handleOpenGeneralBooking}
        onBookLabTest={handleOpenGeneralLabBooking}
      />

<<<<<<< HEAD
      {/* Ad Placement 2 (Priority 2) */}
      <AdSection
        sectionSlot={orderedAdSlots[1].slot}
        cards={banners}
=======
      {/* Ad Placement 3: Specialist Wellness & Heart/Diabetes Drive */}
      <AdSection
        placement="wellness-dark"
        banner={banners[2]}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        onBookDoctor={handleOpenGeneralBooking}
        onBookLab={handleOpenGeneralLabBooking}
      />

      {/* 7. 3D Anatomical Organ Health & Specialist Intelligence */}
      <SymptomVisualizer3D
        featuredDoctor={
          settings?.featuredVisualizerDoctorId
            ? initialDoctors.find((d) => d.id === settings.featuredVisualizerDoctorId) || null
            : null
        }
        onSelectDoctor={(name) => {
<<<<<<< HEAD
          const featuredDoc = settings?.featuredVisualizerDoctorId
            ? initialDoctors.find((d) => d.id === settings.featuredVisualizerDoctorId)
            : undefined;
          const doc =
            featuredDoc ||
            initialDoctors.find((d) =>
              d.name.toLowerCase().includes(name.toLowerCase())
            ) ||
            initialDoctors[0];
=======
          const doc =
            initialDoctors.find((d) =>
              d.name.toLowerCase().includes(name.toLowerCase())
            ) || initialDoctors[0];
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
          setSelectedDoctorForBooking(doc);
        }}
      />

      {/* 8. 3D Smart WhatsApp Diagnostics & Digital Health Locker */}
      <SmartReport3DSection />

<<<<<<< HEAD
      {/* Ad Placement 3 (Priority 3) */}
      <AdSection
        sectionSlot={orderedAdSlots[2].slot}
        cards={banners}
=======
      {/* Ad Placement 4: Family Care Pass & Partner Network Strip */}
      <AdSection
        placement="compact-strip"
        banner={banners[3]}
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
