import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Hotel,
  Room,
  Reservation,
  Guest,
  PaymentRecord,
  VerificationCase,
  Review,
  SearchCriteria,
  AdminSettings,
  Facility,
} from '../types';
import {
  INITIAL_HOTELS,
  INITIAL_ROOMS,
  INITIAL_RESERVATIONS,
  INITIAL_GUESTS,
  INITIAL_PAYMENTS,
  INITIAL_VERIFICATION_CASES,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS,
} from '../data/mockData';

const STORAGE_KEY = 'the_stay_edit_demo_v1';

interface DemoState {
  hotels: Hotel[];
  rooms: Room[];
  reservations: Reservation[];
  guests: Guest[];
  payments: PaymentRecord[];
  verificationCases: VerificationCase[];
  reviews: Review[];
  settings: AdminSettings;
  savedHotelIds: string[];
  compareHotelIds: string[];
  currentUser: Guest;
  isSignedIn: boolean;
  searchCriteria: SearchCriteria;
  selectedCheckout: {
    hotelId: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    rooms: number;
  } | null;
  lastConfirmationId: string | null;
}

const DEFAULT_STATE: DemoState = {
  hotels: INITIAL_HOTELS,
  rooms: INITIAL_ROOMS,
  reservations: INITIAL_RESERVATIONS,
  guests: INITIAL_GUESTS,
  payments: INITIAL_PAYMENTS,
  verificationCases: INITIAL_VERIFICATION_CASES,
  reviews: INITIAL_REVIEWS,
  settings: INITIAL_SETTINGS,
  savedHotelIds: ['hotel-azure-palm', 'hotel-maison-santorini'],
  compareHotelIds: ['hotel-azure-palm', 'hotel-maison-santorini', 'hotel-kyoto-garden'],
  currentUser: INITIAL_GUESTS[0],
  isSignedIn: true,
  searchCriteria: {
    destination: '',
    checkIn: '2027-01-12',
    checkOut: '2027-01-17',
    guests: 2,
    rooms: 1,
    maxBudget: 600,
  },
  selectedCheckout: null,
  lastConfirmationId: null,
};

interface DemoContextType extends DemoState {
  setSearchCriteria: (criteria: Partial<SearchCriteria>) => void;
  toggleSavedHotel: (hotelId: string) => void;
  toggleCompareHotel: (hotelId: string) => void;
  removeCompareHotel: (hotelId: string) => void;
  setSelectedCheckout: (checkout: DemoState['selectedCheckout']) => void;
  createDemoReservation: (params: {
    hotelId: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    guestsCount: number;
    roomsCount: number;
    guestDetails: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      country: string;
      specialRequests?: string;
    };
    paymentMethod: PaymentRecord['method'];
    verificationStatus: 'Verified' | 'Pending' | 'Flagged';
    riskScore: number;
    riskCategory: 'Low' | 'Medium' | 'High';
  }) => Reservation;
  cancelReservation: (reservationId: string, reason: string) => void;
  updateReservationStatus: (reservationId: string, status: Reservation['reservationStatus']) => void;
  updateVerificationCase: (
    caseId: string,
    status: VerificationCase['status'],
    note: string,
    reviewer?: string
  ) => void;
  refundPayment: (paymentId: string) => void;
  addHotel: (hotel: Hotel) => void;
  updateHotel: (hotel: Hotel) => void;
  archiveHotel: (hotelId: string) => void;
  updateGuestProfile: (updates: Partial<Guest>) => void;
  updateSettings: (updates: Partial<AdminSettings>) => void;
  signInDemo: (email?: string) => void;
  signOutDemo: () => void;
  resetDemoData: () => void;
  interpretAiQuery: (query: string) => {
    explanation: string;
    matchedHotels: { hotel: Hotel; reasons: string[] }[];
    extractedCriteria: {
      destination?: string;
      maxBudget?: number;
      facilities: Facility[];
    };
  };
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DemoState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const setSearchCriteria = (criteria: Partial<SearchCriteria>) => {
    setState((prev) => ({
      ...prev,
      searchCriteria: { ...prev.searchCriteria, ...criteria },
    }));
  };

  const toggleSavedHotel = (hotelId: string) => {
    setState((prev) => {
      const exists = prev.savedHotelIds.includes(hotelId);
      return {
        ...prev,
        savedHotelIds: exists
          ? prev.savedHotelIds.filter((id) => id !== hotelId)
          : [...prev.savedHotelIds, hotelId],
      };
    });
  };

  const toggleCompareHotel = (hotelId: string) => {
    setState((prev) => {
      const exists = prev.compareHotelIds.includes(hotelId);
      if (exists) {
        return {
          ...prev,
          compareHotelIds: prev.compareHotelIds.filter((id) => id !== hotelId),
        };
      }
      if (prev.compareHotelIds.length >= 3) {
        return {
          ...prev,
          compareHotelIds: [...prev.compareHotelIds.slice(1), hotelId],
        };
      }
      return {
        ...prev,
        compareHotelIds: [...prev.compareHotelIds, hotelId],
      };
    });
  };

  const removeCompareHotel = (hotelId: string) => {
    setState((prev) => ({
      ...prev,
      compareHotelIds: prev.compareHotelIds.filter((id) => id !== hotelId),
    }));
  };

  const setSelectedCheckout = (checkout: DemoState['selectedCheckout']) => {
    setState((prev) => ({ ...prev, selectedCheckout: checkout }));
  };

  const createDemoReservation: DemoContextType['createDemoReservation'] = ({
    hotelId,
    roomId,
    checkIn,
    checkOut,
    guestsCount,
    roomsCount,
    guestDetails,
    paymentMethod,
    verificationStatus,
    riskScore,
    riskCategory,
  }) => {
    const room = state.rooms.find((r) => r.id === roomId) || state.rooms[0];
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) || 3);
    const roomSubtotal = room.nightlyPrice * nights * roomsCount;
    const taxes = Math.round(roomSubtotal * 0.12);
    const fees = 40;
    const totalAmount = roomSubtotal + taxes + fees;
    const bookingRef = `TSE-${Math.floor(850000 + Math.random() * 149999)}`;
    const resId = `res-${Date.now()}`;
    const guestId = state.currentUser.id;
    const fullName = `${guestDetails.firstName} ${guestDetails.lastName}`;
    const today = new Date().toISOString().slice(0, 10);

    const reservationStatus: Reservation['reservationStatus'] =
      verificationStatus === 'Flagged'
        ? 'Under Review'
        : verificationStatus === 'Pending'
        ? 'Pending'
        : 'Confirmed';

    const newReservation: Reservation = {
      id: resId,
      bookingRef,
      hotelId,
      roomId,
      guestId,
      guestName: fullName,
      guestEmail: guestDetails.email,
      checkIn,
      checkOut,
      nights,
      guestsCount,
      roomsCount,
      nightlyRate: room.nightlyPrice,
      taxes,
      fees,
      totalAmount,
      paymentStatus: 'Paid',
      reservationStatus,
      specialRequests: guestDetails.specialRequests,
      createdAt: today,
    };

    const newPayment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      transactionId: `ch_demo_${Math.floor(200000 + Math.random() * 799999)}`,
      bookingRef,
      reservationId: resId,
      guestId,
      guestName: fullName,
      amount: totalAmount,
      method: paymentMethod,
      date: today,
      status: 'Successful',
      refundEligible: true,
    };

    const newCase: VerificationCase | null =
      verificationStatus !== 'Verified'
        ? {
            id: `ver-${Date.now()}`,
            guestId,
            guestName: fullName,
            guestEmail: guestDetails.email,
            bookingRef,
            riskScore,
            riskCategory,
            flagReason:
              verificationStatus === 'Flagged'
                ? 'High-risk demo scenario selected during checkout'
                : 'Medium-risk demo scenario requires routine review',
            flaggedRule: verificationStatus === 'Flagged' ? 'RULE_DEMO_HIGH_RISK' : 'RULE_DEMO_MED_RISK',
            status: verificationStatus === 'Flagged' ? 'Flagged' : 'Pending',
            submittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            documentType: 'Passport',
            indicators: [
              { label: 'Profile consistency', status: 'Pass', detail: 'Guest details validated.' },
              {
                label: 'Risk rule evaluation',
                status: verificationStatus === 'Flagged' ? 'Flag' : 'Warning',
                detail: `Deterministic score: ${riskScore}/100`,
              },
            ],
            reviewerNotes: '',
            decisionHistory: [
              {
                date: new Date().toISOString().slice(0, 16).replace('T', ' '),
                action: verificationStatus === 'Flagged' ? 'Auto-Flagged' : 'Queued',
                reviewer: 'Risk Engine v2.4',
                note: 'Created from checkout simulation.',
              },
            ],
          }
        : null;

    setState((prev) => ({
      ...prev,
      reservations: [newReservation, ...prev.reservations],
      payments: [newPayment, ...prev.payments],
      verificationCases: newCase ? [newCase, ...prev.verificationCases] : prev.verificationCases,
      lastConfirmationId: resId,
    }));

    return newReservation;
  };

  const cancelReservation = (reservationId: string, reason: string) => {
    setState((prev) => ({
      ...prev,
      reservations: prev.reservations.map((r) =>
        r.id === reservationId
          ? {
              ...r,
              reservationStatus: 'Cancelled',
              paymentStatus: 'Refunded',
              cancellationReason: reason,
              refundAmount: r.totalAmount,
            }
          : r
      ),
      payments: prev.payments.map((p) =>
        p.reservationId === reservationId
          ? { ...p, status: 'Refunded', refundEligible: false }
          : p
      ),
    }));
  };

  const updateReservationStatus = (reservationId: string, status: Reservation['reservationStatus']) => {
    setState((prev) => ({
      ...prev,
      reservations: prev.reservations.map((r) =>
        r.id === reservationId ? { ...r, reservationStatus: status } : r
      ),
    }));
  };

  const updateVerificationCase = (
    caseId: string,
    status: VerificationCase['status'],
    note: string,
    reviewer = 'Admin Ops'
  ) => {
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setState((prev) => {
      const target = prev.verificationCases.find((c) => c.id === caseId);
      return {
        ...prev,
        verificationCases: prev.verificationCases.map((c) =>
          c.id === caseId
            ? {
                ...c,
                status,
                reviewerNotes: note || c.reviewerNotes,
                decisionHistory: [
                  ...c.decisionHistory,
                  { date: now, action: status, reviewer, note: note || `Updated to ${status}` },
                ],
              }
            : c
        ),
        reservations: target
          ? prev.reservations.map((r) =>
              r.bookingRef === target.bookingRef
                ? {
                    ...r,
                    reservationStatus:
                      status === 'Approved'
                        ? 'Confirmed'
                        : status === 'Rejected'
                        ? 'Cancelled'
                        : 'Under Review',
                  }
                : r
            )
          : prev.reservations,
      };
    });
  };

  const refundPayment = (paymentId: string) => {
    setState((prev) => ({
      ...prev,
      payments: prev.payments.map((p) =>
        p.id === paymentId ? { ...p, status: 'Refunded', refundEligible: false } : p
      ),
    }));
  };

  const addHotel = (hotel: Hotel) => {
    setState((prev) => ({ ...prev, hotels: [hotel, ...prev.hotels] }));
  };

  const updateHotel = (hotel: Hotel) => {
    setState((prev) => ({
      ...prev,
      hotels: prev.hotels.map((h) => (h.id === hotel.id ? hotel : h)),
    }));
  };

  const archiveHotel = (hotelId: string) => {
    setState((prev) => ({
      ...prev,
      hotels: prev.hotels.map((h) =>
        h.id === hotelId ? { ...h, status: h.status === 'Active' ? 'Archived' : 'Active' } : h
      ),
    }));
  };

  const updateGuestProfile = (updates: Partial<Guest>) => {
    setState((prev) => ({
      ...prev,
      currentUser: { ...prev.currentUser, ...updates },
      guests: prev.guests.map((g) => (g.id === prev.currentUser.id ? { ...g, ...updates } : g)),
    }));
  };

  const updateSettings = (updates: Partial<AdminSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...updates } }));
  };

  const signInDemo = (email?: string) => {
    setState((prev) => ({
      ...prev,
      isSignedIn: true,
      currentUser: email ? { ...prev.currentUser, email } : prev.currentUser,
    }));
  };

  const signOutDemo = () => {
    setState((prev) => ({ ...prev, isSignedIn: false }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  const interpretAiQuery: DemoContextType['interpretAiQuery'] = (query: string) => {
    const q = query.toLowerCase();
    const destinations = ['bali', 'santorini', 'dubai', 'kyoto', 'swiss alps', 'maldives'];
    const matchedDest = destinations.find((d) => q.includes(d));

    const budgetMatch = q.match(/\$(\d+)|under\s+(\d+)|below\s+(\d+)/);
    const maxBudget = budgetMatch ? Number(budgetMatch[1] || budgetMatch[2] || budgetMatch[3]) : undefined;

    const facilities: Facility[] = [];
    if (q.includes('private pool')) facilities.push('Private pool');
    else if (q.includes('pool')) facilities.push('Swimming pool');
    if (q.includes('beach') || q.includes('ocean')) facilities.push('Beachfront');
    if (q.includes('work') || q.includes('remote') || q.includes('wifi')) facilities.push('Work-friendly');
    if (q.includes('breakfast')) facilities.push('Breakfast included');
    if (q.includes('pet')) facilities.push('Pet-friendly');
    if (q.includes('spa') || q.includes('wellness')) facilities.push('Spa & Wellness');

    const activeHotels = state.hotels.filter((h) => h.status === 'Active');

    const scored = activeHotels
      .map((hotel) => {
        let score = 0;
        const reasons: string[] = [];

        if (matchedDest) {
          if (hotel.destination.toLowerCase() === matchedDest) {
            score += 5;
            reasons.push(`Located in ${hotel.destination}`);
          } else {
            score -= 4;
          }
        }

        if (maxBudget) {
          if (hotel.startingPrice <= maxBudget) {
            score += 3;
            reasons.push(`Within $${maxBudget}/night budget ($${hotel.startingPrice}/night)`);
          } else {
            score -= 3;
          }
        }

        facilities.forEach((f) => {
          if (hotel.facilities.includes(f)) {
            score += 2;
            reasons.push(`${f} available`);
          }
        });

        if (q.includes('quiet') || q.includes('romantic') || q.includes('escape')) {
          if (hotel.guestRating >= 4.8) {
            score += 1;
            reasons.push(`High guest rating (${hotel.guestRating}/5.0)`);
          }
        }

        if (q.includes('value') || q.includes('luxury without')) {
          if (hotel.startingPrice <= 230 && hotel.guestRating >= 4.7) {
            score += 3;
            reasons.push('Strong value-to-rating ratio');
          }
        }

        if (q.includes('family')) {
          if (hotel.propertyType === 'Resort' || hotel.propertyType === 'Alpine Lodge') {
            score += 2;
            reasons.push('Spacious family-friendly layout');
          }
        }

        if (reasons.length === 0) {
          reasons.push(`Rated ${hotel.guestRating}/5.0 by ${hotel.reviewCount} guests`);
        }

        return { hotel, score, reasons };
      })
      .sort((a, b) => b.score - a.score || b.hotel.guestRating - a.hotel.guestRating)
      .slice(0, 4);

    const destText = matchedDest
      ? `in ${matchedDest.charAt(0).toUpperCase() + matchedDest.slice(1)}`
      : 'across our curated destinations';
    const budgetText = maxBudget ? ` under $${maxBudget}/night` : '';
    const facText = facilities.length > 0 ? ` featuring ${facilities.join(', ').toLowerCase()}` : '';

    return {
      explanation: `I found ${scored.length} stays ${destText}${budgetText}${facText}. Results are filtered deterministically from our verified demo catalog.`,
      matchedHotels: scored.map(({ hotel, reasons }) => ({ hotel, reasons })),
      extractedCriteria: {
        destination: matchedDest ? matchedDest.charAt(0).toUpperCase() + matchedDest.slice(1) : undefined,
        maxBudget,
        facilities,
      },
    };
  };

  return (
    <DemoContext.Provider
      value={{
        ...state,
        setSearchCriteria,
        toggleSavedHotel,
        toggleCompareHotel,
        removeCompareHotel,
        setSelectedCheckout,
        createDemoReservation,
        cancelReservation,
        updateReservationStatus,
        updateVerificationCase,
        refundPayment,
        addHotel,
        updateHotel,
        archiveHotel,
        updateGuestProfile,
        updateSettings,
        signInDemo,
        signOutDemo,
        resetDemoData,
        interpretAiQuery,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
};
