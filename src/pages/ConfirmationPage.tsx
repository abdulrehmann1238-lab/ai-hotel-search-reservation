import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Printer, Download, Mail, ArrowRight } from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const ConfirmationPage: React.FC = () => {
  const { reservations, hotels, rooms, lastConfirmationId } = useDemo();
  const reservation =
    reservations.find((r) => r.id === lastConfirmationId) || reservations[0];
  const hotel = hotels.find((h) => h.id === reservation.hotelId) || hotels[0];
  const room = rooms.find((r) => r.id === reservation.roomId) || rooms[0];

  const handleDownloadItinerary = () => {
    const content = `THE STAY EDIT — DEMO ITINERARY\nBooking Reference: ${reservation.bookingRef}\nHotel: ${hotel.name} (${hotel.destination})\nRoom: ${room.name}\nGuest: ${reservation.guestName}\nDates: ${reservation.checkIn} to ${reservation.checkOut}\nTotal: $${reservation.totalAmount} (Simulated Demo)`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reservation.bookingRef}-itinerary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3] py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
        <div className="bg-white rounded-3xl border border-[#D5C4A1] p-8 sm:p-10 text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#A8B7A5]/25 text-[#243C35] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
            Demonstration Booking Confirmed
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#282A27] mt-2">
            Your stay is reserved.
          </h1>
          <p className="text-sm text-[#85877F] mt-2">
            Booking Reference:{' '}
            <span className="font-semibold text-[#243C35]">{reservation.bookingRef}</span> · Status:{' '}
            <span className="font-semibold text-[#243C35]">{reservation.reservationStatus}</span>
          </p>

          <div className="mt-8 bg-[#F8F7F3] rounded-2xl p-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#85877F]">Property</p>
              <p className="font-semibold text-[#282A27]">{hotel.name}</p>
              <p className="text-xs text-[#85877F]">{hotel.destination}, {hotel.country}</p>
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Room</p>
              <p className="font-semibold text-[#282A27]">{room.name}</p>
              <p className="text-xs text-[#85877F]">{reservation.guestsCount} guests</p>
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Check-in / Check-out</p>
              <p className="font-semibold text-[#282A27]">
                {reservation.checkIn} → {reservation.checkOut}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#85877F]">Total Paid (Simulated)</p>
              <p className="font-semibold text-[#243C35]">
                ${reservation.totalAmount.toLocaleString()} ({reservation.paymentStatus})
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/my-account/bookings"
              className="px-5 py-2.5 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44]"
            >
              View in My Bookings
            </Link>
            <button
              type="button"
              onClick={handleDownloadItinerary}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#EAE4D9] text-xs font-medium hover:border-[#243C35]"
            >
              <Download className="w-3.5 h-3.5" /> Download itinerary
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#EAE4D9] text-xs font-medium hover:border-[#243C35]"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl text-xs font-medium text-[#243C35] hover:underline"
            >
              Return to discovery <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Simulated Email Preview */}
        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#85877F] mb-3">
            <Mail className="w-4 h-4 text-[#243C35]" />
            Simulated Confirmation Email Preview
          </div>
          <div className="border border-[#EAE4D9] rounded-xl p-5 bg-[#F8F7F3]/60 text-sm space-y-2">
            <p className="font-editorial text-lg text-[#243C35]">THE STAY EDIT</p>
            <p className="text-xs text-[#85877F]">To: {reservation.guestEmail}</p>
            <p className="font-medium text-[#282A27]">
              Subject: Your demonstration stay at {hotel.name} ({reservation.bookingRef})
            </p>
            <p className="text-xs text-[#85877F] leading-relaxed">
              Dear {reservation.guestName}, thank you for completing this demonstration reservation. Your {room.name} is scheduled for {reservation.checkIn} to {reservation.checkOut}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
