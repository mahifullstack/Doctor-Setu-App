export interface Doctor {
  id: string;
  slug?: string;
  isVerified?: boolean;
  name: string;
  specialty: string;
  specialtySlug: string;
  qualification: string;
  experienceYears: number;
  hospital: string;
  city: string;
  rating: number;
  reviewsCount: number;
  consultationFee: number;
  avatarIcon: string;
  image?: string;
  availableToday: boolean;
  nextSlotTime: string;
  symptoms: string[];
  videoConsult: {
    available: boolean;
    fee: number;
    nextSlot: string;
  };
  clinicVisit: {
    available: boolean;
    fee: number;
    nextSlot: string;
    clinicName: string;
    address: string;
  };
}

export interface Speciality {
  id: string;
  title: string;
  titleHi: string;
  slug: string;
  icon: string;
  doctorsCount: number;
  onlineCount: number;
  avgWaitTime: string;
  description: string;
  symptoms: string[];
}
