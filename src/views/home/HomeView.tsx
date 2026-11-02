'use client';

import React, { useState } from 'react';
import { Doctor, Speciality, Lab } from '@/models';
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

interface HomeViewProps {
  initialDoctors: Doctor[];
  specialities: Speciality[];
  verifiedLabs?: Lab[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  initialDoctors,
  specialities,
  verifiedLabs = [],
}) => {
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<Doctor | null>(null);

  const handleOpenGeneralBooking = () => {
    // Open booking modal with top doctor pre-selected
    setSelectedDoctorForBooking(initialDoctors[0] || null);
  };

  return (
    <main>
      {/* 1. High-End Editorial Hero Section */}
      <HeroSection onOpenBookingModal={handleOpenGeneralBooking} />

      {/* 2. Continuous Features Infinite Marquee */}
      <FeaturesMarquee />

      {/* 3. Dedicated Verified Doctors Section */}
      <CategoryDoctors
        specialities={specialities}
        allDoctors={initialDoctors}
        onBookDoctor={(doc) => setSelectedDoctorForBooking(doc)}
      />

      {/* 4. Dedicated Verified Diagnostic Labs Section */}
      <CategoryLabs
        allLabs={verifiedLabs}
        onBookLab={() => handleOpenGeneralBooking()}
      />

      {/* 5. Real-Time Graphical Analytics & Health Telemetry Charts */}
      <HealthAnalyticsSection />

      {/* 6. 3D Anatomical Organ Health & Specialist Intelligence */}
      <SymptomVisualizer3D
        onSelectDoctor={(name) => {
          const doc = initialDoctors.find((d) => d.name.toLowerCase().includes(name.toLowerCase())) || initialDoctors[0];
          setSelectedDoctorForBooking(doc);
        }}
      />

      {/* 7. 3D Smart WhatsApp Diagnostics & Digital Health Locker */}
      <SmartReport3DSection />

      {/* 8. 3-Step Simple Process */}
      <HowItWorksSection />

      {/* 7. 24/7 Rapid Medical Helpline & Doorstep Lab Testing Banner */}
      <div id="emergency-support">
        <EmergencyCtaSection onOpenBookingModal={handleOpenGeneralBooking} />
      </div>

      {/* 6. Interactive Appointment Booking Modal */}
      {selectedDoctorForBooking && (
        <BookingModal
          doctor={selectedDoctorForBooking}
          onClose={() => setSelectedDoctorForBooking(null)}
        />
      )}
    </main>
  );
};
