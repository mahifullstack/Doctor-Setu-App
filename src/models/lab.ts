export interface LabTest {
  name: string;
  price: number;
  originalPrice?: number;
}

export interface Lab {
  id: string;
  slug?: string;
  isVerified?: boolean;
  name: string;
  tagline: string;
  taglineHi?: string;
  taglineGu?: string;
  accreditation: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  homePickupTime: string;
  homePickupFee: string;
  reportDelivery: string;
  startingPrice: number;
  popularTests: LabTest[];
  badge: string;
  discountBadge?: string;
  avatarIcon: string;
  image?: string;
  city: string;
  timing: string;
}

