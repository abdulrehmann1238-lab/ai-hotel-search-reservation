import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  Heart,
  Share2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Maximize2,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const HotelDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    hotels,
    rooms,
    reviews,
    savedHotelIds,
    toggleSavedHotel,
    searchCriteria,
    setSelectedCheckout,
  } = useDemo();

  const hotel = hotels.find((h) => h.id === id) || hotels[0];
  const hotelRooms = rooms.filter((r) => r.hotelId === hotel.id);
  const hotelReviews = reviews.filter((r) => r.hotelId === hotel.id);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(hotelRooms[0]?.id || '');
  const [checkIn, setCheckIn] = useState(searchCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(searchCriteria.checkOut);
  const [guests, setGuests] = useState(searchCriteria.guests);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [tripFilter, setTripFilter] = useState<string>('All');

  useEffect(() => {
    if (hotelRooms.length > 0 && !hotelRooms.find((r) => r.id === selectedRoomId)) {
      setSelectedRoomId(hotelRooms[0].id);
    }
  }, [hotel.id, hotelRooms, selectedRoomId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!galleryOpen) return;
      if (e.key === 'Escape') setGalleryOpen(false);
      if (e.key === 'ArrowRight') setGalleryIndex((i) => (i + 1) % hotel.images.length);
      if (e.key === 'ArrowLeft')
        setGalleryIndex((i) => (i - 1 + hotel.images.length) % hotel.images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryOpen, hotel.images.length]);

  const selectedRoom = hotelRooms.find((r) => r.id === selectedRoomId);
  const isSaved = savedHotelIds.includes(hotel.id);

  const nights = useMemo(() => {
    const s = new Date(checkIn);
    const e = new Date(checkOut);
    return Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) || 3);
  }, [checkIn, checkOut]);

  const subtotal = selectedRoom ? selectedRoom.nightlyPrice * nights : 0;
  const taxes = Math.round(subtotal * 0.12);
  const fees = selectedRoom ? 40 : 0;
  const total = subtotal + taxes + fees;

  const handleReserve = () => {
    if (!selectedRoom) return;
    setSelectedCheckout({
      hotelId: hotel.id,
      roomId: selectedRoom.id,
      checkIn,
      checkOut,
      guests,
      rooms: 1,
    });
    navigate('/checkout');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredReviews =
    tripFilter === 'All'
      ? hotelReviews
      : hotelReviews.filter((r) => r.tripType === tripFilter);

  return (
    <div className="min-h-screen bg-[#F8F7F3] pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          to="/search"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#85877F] hover:text-[#243C35] mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to search results
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#85877F] mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#EAE4D9] text-[#243C35] font-medium">
                {hotel.propertyType}
              </span>
              <span>{'★'.repeat(hotel.starRating)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#243C35]" />
                {hotel.address}
              </span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl text-[#282A27]">{hotel.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-[#EAE4D9]">
              <Star className="w-4 h-4 fill-[#D5C4A1] text-[#D5C4A1]" />
              <span className="text-sm font-semibold">{hotel.guestRating}</span>
              <span className="text-xs text-[#85877F]">({hotel.reviewCount} reviews)</span>
            </div>

            <button
              type="button"
              onClick={() => toggleSavedHotel(hotel.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EAE4D9] text-xs font-medium hover:border-[#243C35]"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#9E4747] text-[#9E4747]' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EAE4D9] text-xs font-medium hover:border-[#243C35]"
            >
              <Share2 className="w-4 h-4" />
              {copied ? 'Copied' : 'Share'}
            </button>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 rounded-2xl overflow-hidden mb-10 relative">
          <div className="md:col-span-2 aspect-[16/10] md:aspect-auto md:h-[420px] bg-[#EAE4D9] overflow-hidden">
            <img
              src={hotel.images[0]}
              alt={`${hotel.name} main view`}
              onClick={() => {
                setGalleryIndex(0);
                setGalleryOpen(true);
              }}
              className="w-full h-full object-cover cursor-pointer hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-3 h-[420px]">
            {hotel.images.slice(1, 5).map((img, idx) => (
              <div key={idx} className="overflow-hidden bg-[#EAE4D9]">
                <img
                  src={img}
                  alt={`${hotel.name} view ${idx + 2}`}
                  loading="lazy"
                  onClick={() => {
                    setGalleryIndex(idx + 1);
                    setGalleryOpen(true);
                  }}
                  className="w-full h-full object-cover cursor-pointer hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setGalleryIndex(0);
              setGalleryOpen(true);
            }}
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/95 text-[#282A27] text-xs font-medium shadow-md hover:bg-white"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            View all {hotel.images.length} photos
          </button>
        </div>

        {/* Main Grid: Overview + Rooms + Sticky Booking Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <section className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sm:p-8">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                About {hotel.name}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#282A27]/85 leading-relaxed">
                {hotel.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#EAE4D9]">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#85877F] mb-2.5">
                    Property Highlights
                  </h3>
                  <ul className="space-y-2">
                    {hotel.highlights.map((h) => (
                      <li key={h} className="text-sm text-[#282A27] flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#243C35]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#85877F] mb-2.5">
                    Check-in &amp; Policies
                  </h3>
                  <p className="text-sm text-[#282A27] mb-2">
                    Check-in: <span className="font-medium">{hotel.checkInTime}</span> · Check-out:{' '}
                    <span className="font-medium">{hotel.checkOutTime}</span>
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#85877F]">
                    {hotel.policies.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#EAE4D9]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#85877F] mb-3">
                  Facilities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {hotel.facilities.map((f) => (
                    <span
                      key={f}
                      className="px-3 py-1.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-xs font-medium text-[#243C35]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Room Selection */}
            <section id="rooms" className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                Select your room
              </h2>
              <div className="space-y-4">
                {hotelRooms.map((room) => {
                  const isSelected = room.id === selectedRoomId;
                  return (
                    <div
                      key={room.id}
                      className={`bg-white rounded-2xl border p-5 transition-all flex flex-col sm:flex-row gap-5 ${
                        isSelected
                          ? 'border-[#243C35] ring-2 ring-[#243C35]/15 shadow-md'
                          : 'border-[#EAE4D9] hover:border-[#D5C4A1]'
                      }`}
                    >
                      <img
                        src={room.image}
                        alt={room.name}
                        loading="lazy"
                        className="w-full sm:w-48 h-40 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-editorial text-xl text-[#282A27]">{room.name}</h3>
                            <span className="text-xs text-[#85877F] shrink-0">
                              {room.availableCount} left
                            </span>
                          </div>
                          <p className="text-xs text-[#85877F] mt-1">
                            Up to {room.maxGuests} guests · {room.bedType} · {room.sizeSqm} m² ·{' '}
                            {room.view}
                          </p>
                          <p className="text-sm text-[#282A27]/85 mt-2">{room.description}</p>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {room.breakfastIncluded && (
                              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#A8B7A5]/20 text-[#243C35] font-medium">
                                Breakfast included
                              </span>
                            )}
                            {room.freeCancellation && (
                              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#F8F7F3] border border-[#EAE4D9] text-[#243C35]">
                                Free cancellation
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#EAE4D9] flex items-center justify-between">
                          <div>
                            <span className="text-xl font-semibold text-[#282A27]">
                              ${room.nightlyPrice}
                            </span>
                            <span className="text-xs text-[#85877F]"> / night</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedRoomId(room.id)}
                            className={`px-5 py-2 rounded-xl text-xs font-medium transition-colors ${
                              isSelected
                                ? 'bg-[#243C35] text-white'
                                : 'bg-[#F8F7F3] text-[#243C35] border border-[#243C35] hover:bg-[#243C35] hover:text-white'
                            }`}
                          >
                            {isSelected ? 'Selected' : 'Select room'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Reviews */}
            <section className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                    Guest Reviews
                  </h2>
                  <p className="text-xs text-[#85877F] mt-1">
                    Sample demonstration review data · Overall {hotel.guestRating}/5.0
                  </p>
                </div>

                <div className="flex gap-1.5">
                  {['All', 'Couple', 'Solo', 'Family', 'Business'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTripFilter(t)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        tripFilter === t
                          ? 'bg-[#243C35] text-white border-[#243C35]'
                          : 'bg-[#F8F7F3] text-[#85877F] border-[#EAE4D9]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-[#F8F7F3]">
                {Object.entries(hotel.ratingBreakdown).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between text-xs">
                    <span className="capitalize text-[#85877F]">{key}</span>
                    <span className="font-semibold text-[#243C35]">{val.toFixed(1)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {filteredReviews.map((rev) => (
                  <div key={rev.id} className="pb-4 border-b border-[#EAE4D9] last:border-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#282A27]">{rev.guestName}</p>
                        <p className="text-xs text-[#85877F]">
                          {rev.guestLocation} · {rev.tripType} · {rev.date}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#F8F7F3] text-xs font-semibold text-[#243C35]">
                        ★ {rev.rating.toFixed(1)}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-[#282A27] mt-2">{rev.title}</h4>
                    <p className="text-sm text-[#85877F] mt-1">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Booking Summary */}
          <aside className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#D5C4A1] p-6 sticky top-24 shadow-[0_16px_40px_rgba(36,60,53,0.08)]">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#EAE4D9]">
                <div>
                  <span className="text-2xl font-semibold text-[#282A27]">
                    ${selectedRoom ? selectedRoom.nightlyPrice : hotel.startingPrice}
                  </span>
                  <span className="text-xs text-[#85877F]"> / night</span>
                </div>
                <span className="text-xs font-medium text-[#243C35]">★ {hotel.guestRating}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#85877F] mb-1">
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-[#85877F] mb-1">
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-xs"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-[11px] font-semibold uppercase text-[#85877F] mb-1">
                  Guests
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9]">
                  <Users className="w-4 h-4 text-[#243C35]" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="bg-transparent text-sm w-full focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((g) => (
                      <option key={g} value={g}>{g} Guests</option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedRoom ? (
                <div className="space-y-2.5 py-4 border-t border-[#EAE4D9] text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Selected room</span>
                    <span className="font-medium text-[#282A27] text-right">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">
                      ${selectedRoom.nightlyPrice} × {nights} nights
                    </span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Taxes (12%)</span>
                    <span>${taxes.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Platform &amp; service fee</span>
                    <span>${fees}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#EAE4D9] text-base font-semibold text-[#282A27]">
                    <span>Total (Demo)</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#85877F] py-4">Please select a room to continue.</p>
              )}

              <button
                type="button"
                disabled={!selectedRoom}
                onClick={handleReserve}
                className="w-full py-3.5 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] disabled:opacity-40 transition-colors"
              >
                Reserve stay
              </button>

              <p className="mt-3 text-[11px] text-[#85877F] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#243C35]" />
                Simulated reservation — no real charge
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Fullscreen Gallery Modal */}
      {galleryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setGalleryOpen(false)}
        >
          <button
            type="button"
            onClick={() => setGalleryOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close gallery"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryIndex((i) => (i - 1 + hotel.images.length) % hotel.images.length);
            }}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 mr-4"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <img
            src={hotel.images[galleryIndex]}
            alt={`${hotel.name} gallery ${galleryIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[82vw] rounded-xl object-contain"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setGalleryIndex((i) => (i + 1) % hotel.images.length);
            }}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 ml-4"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
