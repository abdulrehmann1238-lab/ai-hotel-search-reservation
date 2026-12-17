import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Heart, ShieldCheck, User, XCircle, CheckCircle2 } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import { HotelCard } from '../components/HotelCard';

export const AccountPage: React.FC = () => {
  const { pathname } = useLocation();
  const {
    currentUser,
    reservations,
    hotels,
    rooms,
    savedHotelIds,
    cancelReservation,
    updateGuestProfile,
  } = useDemo();

  const activeSection = pathname.includes('/bookings')
    ? 'bookings'
    : pathname.includes('/verification')
    ? 'verification'
    : pathname.includes('/profile')
    ? 'profile'
    : 'overview';

  const [bookingTab, setBookingTab] = useState<'Upcoming' | 'Completed' | 'Cancelled'>('Upcoming');
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('Change of travel plans');
  const [profileSaved, setProfileSaved] = useState(false);

  const [firstName, setFirstName] = useState(currentUser.firstName);
  const [lastName, setLastName] = useState(currentUser.lastName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [country, setCountry] = useState(currentUser.country);

  const userReservations = reservations.filter(
    (r) => r.guestId === currentUser.id || r.guestEmail === currentUser.email
  );
  const savedHotels = hotels.filter((h) => savedHotelIds.includes(h.id));

  const filteredBookings = userReservations.filter((r) => {
    if (bookingTab === 'Upcoming')
      return ['Confirmed', 'Pending', 'Under Review'].includes(r.reservationStatus);
    if (bookingTab === 'Completed') return r.reservationStatus === 'Completed';
    return r.reservationStatus === 'Cancelled';
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateGuestProfile({ firstName, lastName, email, phone, country });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3] py-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
            Guest Account
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#282A27] mt-1">
            Welcome back, {currentUser.firstName}
          </h1>
        </div>

        {/* Sub-navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-[#EAE4D9] pb-4">
          {[
            { key: 'overview', label: 'Overview & Saved', to: '/my-account', icon: Heart },
            { key: 'bookings', label: 'My Bookings', to: '/my-account/bookings', icon: Calendar },
            { key: 'verification', label: 'Verification', to: '/my-account/verification', icon: ShieldCheck },
            { key: 'profile', label: 'Profile', to: '/my-account/profile', icon: User },
          ].map((tab) => (
            <Link
              key={tab.key}
              to={tab.to}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                activeSection === tab.key
                  ? 'bg-[#243C35] text-white'
                  : 'bg-white border border-[#EAE4D9] text-[#282A27] hover:border-[#243C35]'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </Link>
          ))}
        </div>

        {/* OVERVIEW & SAVED */}
        {activeSection === 'overview' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
                <p className="text-xs text-[#85877F]">Upcoming Stays</p>
                <p className="text-2xl font-semibold text-[#282A27] mt-1">
                  {userReservations.filter((r) => ['Confirmed', 'Pending', 'Under Review'].includes(r.reservationStatus)).length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
                <p className="text-xs text-[#85877F]">Saved Properties</p>
                <p className="text-2xl font-semibold text-[#282A27] mt-1">{savedHotels.length}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
                <p className="text-xs text-[#85877F]">Verification Status</p>
                <p className="text-lg font-semibold text-[#243C35] mt-1">
                  {currentUser.verificationStatus}
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#282A27] mb-4">Saved Hotels</h2>
              {savedHotels.length === 0 ? (
                <p className="text-sm text-[#85877F]">No saved hotels yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedHotels.map((h) => (
                    <HotelCard key={h.id} hotel={h} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MY BOOKINGS */}
        {activeSection === 'bookings' && (
          <div className="space-y-6">
            <div className="flex gap-2">
              {(['Upcoming', 'Completed', 'Cancelled'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBookingTab(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium border ${
                    bookingTab === t
                      ? 'bg-[#243C35] text-white border-[#243C35]'
                      : 'bg-white text-[#85877F] border-[#EAE4D9]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAE4D9] p-10 text-center">
                <p className="text-sm text-[#85877F]">No {bookingTab.toLowerCase()} bookings.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((res) => {
                  const hotel = hotels.find((h) => h.id === res.hotelId) || hotels[0];
                  const room = rooms.find((r) => r.id === res.roomId) || rooms[0];
                  return (
                    <div
                      key={res.id}
                      className="bg-white rounded-2xl border border-[#EAE4D9] p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
                    >
                      <div className="flex gap-4 items-center">
                        <img
                          src={hotel.images[0]}
                          alt={hotel.name}
                          className="w-24 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#243C35]">{res.bookingRef}</span>
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#EAE4D9] text-[#243C35]">
                              {res.reservationStatus}
                            </span>
                          </div>
                          <h3 className="font-editorial text-xl text-[#282A27] mt-0.5">{hotel.name}</h3>
                          <p className="text-xs text-[#85877F]">
                            {room.name} · {res.checkIn} → {res.checkOut} ({res.nights} nights)
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                        <div className="text-right">
                          <p className="text-base font-semibold text-[#282A27]">
                            ${res.totalAmount.toLocaleString()}
                          </p>
                          <p className="text-xs text-[#85877F]">{res.paymentStatus}</p>
                        </div>

                        {['Confirmed', 'Pending', 'Under Review'].includes(res.reservationStatus) && (
                          <button
                            type="button"
                            onClick={() => setCancelTargetId(res.id)}
                            className="px-3.5 py-2 rounded-xl border border-[#9E4747]/40 text-[#9E4747] text-xs font-medium hover:bg-[#9E4747]/10"
                          >
                            Request cancellation
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* VERIFICATION */}
        {activeSection === 'verification' && (
          <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sm:p-8 max-w-2xl">
            <h2 className="font-editorial text-2xl text-[#282A27]">Identity Verification</h2>
            <p className="text-sm text-[#85877F] mt-1">
              Your account verification status:{' '}
              <span className="font-semibold text-[#243C35]">{currentUser.verificationStatus}</span>
            </p>
            <div className="mt-5 p-4 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-xs text-[#85877F] space-y-1.5">
              <p>• Risk category: {currentUser.riskCategory} (Score: {currentUser.riskScore}/100)</p>
              <p>• Simulated identity checks are used for demonstration only.</p>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {activeSection === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sm:p-8 max-w-2xl space-y-4"
          >
            <h2 className="font-editorial text-2xl text-[#282A27]">Guest Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">First name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Last name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44]"
              >
                Save changes
              </button>
              {profileSaved && (
                <span className="inline-flex items-center gap-1 text-xs text-[#243C35] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Saved to demo state
                </span>
              )}
            </div>
          </form>
        )}
      </div>

      {/* Cancellation Modal */}
      {cancelTargetId && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 animate-fade-up">
            <div className="flex items-center gap-2 text-[#9E4747]">
              <XCircle className="w-5 h-5" />
              <h3 className="font-editorial text-xl text-[#282A27]">Cancel demo reservation</h3>
            </div>
            <p className="text-xs text-[#85877F] leading-relaxed">
              Under our simulated free-cancellation policy, 100% of your demo payment will be marked as Refunded.
            </p>
            <div>
              <label className="block text-xs font-medium mb-1">Reason</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              >
                <option>Change of travel plans</option>
                <option>Flight schedule change</option>
                <option>Found another stay</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCancelTargetId(null)}
                className="px-4 py-2 rounded-xl border border-[#EAE4D9] text-xs font-medium"
              >
                Keep booking
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelReservation(cancelTargetId, cancelReason);
                  setCancelTargetId(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#9E4747] text-white text-xs font-medium"
              >
                Confirm cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
