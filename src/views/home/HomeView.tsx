'use client';

import React, { useState } from 'react';
import { Doctor, Speciality } from '@/models';
import { HeroSection } from './HeroSection';
import { FeaturesMarquee } from './FeaturesMarquee/FeaturesMarquee';
import { CategoryDoctors } from './CategoryDoctors/CategoryDoctors';
import { HowItWorksSection } from './HowItWorksSection';
import { EmergencyCtaSection } from './EmergencyCtaSection';
import { BookingModal } from '../components/BookingModal/BookingModal';

interface HomeViewProps {
  initialDoctors: Doctor[];
  specialities: Speciality[];
}

export const HomeView: React.FC<HomeViewProps> = ({ initialDoctors, specialities }) => {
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

      {/* 3. Unique Category-wise Department Studio & Doctor Cards */}
      <CategoryDoctors
        specialities={specialities}
        allDoctors={initialDoctors}
        onBookDoctor={(doc) => setSelectedDoctorForBooking(doc)}
      />

      {/* 4. 3-Step Simple Process */}
      <HowItWorksSection />

      {/* 5. 24/7 Helpline & Lab Booking Banner */}
      <div id="lab-booking">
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
