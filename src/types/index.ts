export type PropertyType = 'Resort' | 'Boutique Hotel' | 'Villa' | 'Alpine Lodge' | 'Urban Sanctuary';

export type Facility =
  | 'Free cancellation'
  | 'Breakfast included'
  | 'Swimming pool'
  | 'Private pool'
  | 'Beachfront'
  | 'Parking'
  | 'Wi-Fi'
  | 'Pet-friendly'
  | 'Air conditioning'
  | 'Accessibility'
  | 'Spa & Wellness'
  | 'Work-friendly';

export interface Hotel {
  id: string;
  name: string;
  destination: string;
  country: string;
  address: string;
  starRating: number;
  guestRating: number;
  reviewCount: number;
  propertyType: PropertyType;
  startingPrice: number;
  editorialTagline: string;
  description: string;
  highlights: string[];
  facilities: Facility[];
  images: string[];
  mapPosition: { x: number; y: number };
  distanceToAttraction: string;
  checkInTime: string;
  checkOutTime: string;
  policies: string[];
  ratingBreakdown: {
    cleanliness: number;
    location: number;
    comfort: number;
    service: number;
    facilities: number;
    value: number;
  };
  status: 'Active' | 'Archived';
  featured?: boolean;
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  description: string;
  maxGuests: number;
  bedType: string;
  view: string;
  sizeSqm: number;
  nightlyPrice: number;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  availableCount: number;
  amenities: string[];
  image: string;
}

export type ReservationStatus = 'Confirmed' | 'Pending' | 'Under Review' | 'Cancelled' | 'Completed';
export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'Refunded';

export interface Reservation {
  id: string;
  bookingRef: string;
  hotelId: string;
  roomId: string;
  guestId: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestsCount: number;
  roomsCount: number;
  nightlyRate: number;
  taxes: number;
  fees: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  reservationStatus: ReservationStatus;
  specialRequests?: string;
  createdAt: string;
  cancellationReason?: string;
  refundAmount?: number;
}

export type VerificationStatus = 'Verified' | 'Pending' | 'Flagged' | 'Rejected' | 'Additional Info Required';
export type RiskCategory = 'Low' | 'Medium' | 'High';

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  registeredAt: string;
  bookingsCount: number;
  verificationStatus: VerificationStatus;
  riskCategory: RiskCategory;
  riskScore: number;
  accountStatus: 'Active' | 'Under Review' | 'Suspended';
  preferences: string[];
  notes: string;
}

export interface PaymentRecord {
  id: string;
  transactionId: string;
  bookingRef: string;
  reservationId: string;
  guestId: string;
  guestName: string;
  amount: number;
  method: 'Visa •••• 4242' | 'Mastercard •••• 8819' | 'Apple Pay' | 'Google Pay' | 'Amex •••• 1004';
  date: string;
  status: 'Successful' | 'Failed' | 'Pending' | 'Refunded';
  refundEligible: boolean;
}

export interface VerificationCase {
  id: string;
  guestId: string;
  guestName: string;
  guestEmail: string;
  bookingRef: string;
  riskScore: number;
  riskCategory: RiskCategory;
  flagReason: string;
  flaggedRule: string;
  status: 'Pending' | 'Flagged' | 'Approved' | 'Rejected' | 'Additional Info Required';
  submittedAt: string;
  documentType: 'Passport' | 'National ID' | 'Driver License';
  indicators: {
    label: string;
    status: 'Pass' | 'Warning' | 'Flag';
    detail: string;
  }[];
  reviewerNotes: string;
  decisionHistory: {
    date: string;
    action: string;
    reviewer: string;
    note: string;
  }[];
}

export interface Review {
  id: string;
  hotelId: string;
  guestName: string;
  guestLocation: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  tripType: 'Couple' | 'Solo' | 'Family' | 'Business';
}

export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  maxBudget: number;
}

export interface AdminSettings {
  platformName: string;
  supportEmail: string;
  defaultCurrency: string;
  autoApproveLowRisk: boolean;
  requireVerificationAbove: number;
  riskThresholdMedium: number;
  riskThresholdHigh: number;
  freeCancellationHours: number;
  emailBookingConfirmation: boolean;
  emailVerificationAlerts: boolean;
  emailRefundNotices: boolean;
  stripeMode: 'Simulated Test Mode';
  hotelApiProvider: 'Demo Inventory Engine (Maps to Beds24 / Hotelbeds)';
}
