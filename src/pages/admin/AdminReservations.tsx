import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import type { Reservation } from '../../types';

export const AdminReservations: React.FC = () => {
  const { reservations, hotels, rooms, updateReservationStatus, cancelReservation } = useDemo();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Reservation | null>(null);

  const filtered = reservations.filter((r) => {
    if (statusFilter !== 'All' && r.reservationStatus !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.bookingRef.toLowerCase().includes(q) ||
        r.guestName.toLowerCase().includes(q) ||
        r.guestEmail.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-editorial text-3xl text-[#282A27]">Reservations</h1>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#85877F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref or guest..."
              className="pl-9 pr-3 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm"
          >
            <option value="All">All statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-[#F8F7F3] border-b border-[#EAE4D9] text-xs uppercase text-[#85877F]">
            <tr>
              <th className="p-4">Booking ID</th>
              <th className="p-4">Guest</th>
              <th className="p-4">Hotel</th>
              <th className="p-4">Dates</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D9]">
            {filtered.map((res) => {
              const hotel = hotels.find((h) => h.id === res.hotelId);
              return (
                <tr
                  key={res.id}
                  onClick={() => setSelected(res)}
                  className="hover:bg-[#F8F7F3]/70 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-semibold text-[#243C35]">{res.bookingRef}</td>
                  <td className="p-4">
                    <p className="font-medium text-[#282A27]">{res.guestName}</p>
                    <p className="text-xs text-[#85877F]">{res.guestEmail}</p>
                  </td>
                  <td className="p-4">{hotel?.name || res.hotelId}</td>
                  <td className="p-4 text-xs text-[#85877F]">
                    {res.checkIn} → {res.checkOut}
                  </td>
                  <td className="p-4 font-medium">${res.totalAmount.toLocaleString()}</td>
                  <td className="p-4 text-xs">{res.paymentStatus}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#EAE4D9] text-[#243C35]">
                      {res.reservationStatus}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Side Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-4">
              <div>
                <p className="text-xs text-[#85877F]">Reservation Record</p>
                <h2 className="font-editorial text-2xl text-[#282A27]">{selected.bookingRef}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-full hover:bg-[#F8F7F3]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p><span className="text-[#85877F]">Guest:</span> {selected.guestName}</p>
              <p><span className="text-[#85877F]">Hotel:</span> {hotels.find((h) => h.id === selected.hotelId)?.name}</p>
              <p><span className="text-[#85877F]">Room:</span> {rooms.find((r) => r.id === selected.roomId)?.name}</p>
              <p><span className="text-[#85877F]">Stay:</span> {selected.checkIn} to {selected.checkOut} ({selected.nights} nights)</p>
              <p><span className="text-[#85877F]">Total:</span> ${selected.totalAmount.toLocaleString()} ({selected.paymentStatus})</p>
            </div>

            <div className="pt-4 border-t border-[#EAE4D9] space-y-3">
              <label className="block text-xs font-semibold uppercase text-[#85877F]">
                Manual Status Update
              </label>
              <select
                value={selected.reservationStatus}
                onChange={(e) => {
                  const st = e.target.value as Reservation['reservationStatus'];
                  updateReservationStatus(selected.id, st);
                  setSelected({ ...selected, reservationStatus: st });
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {selected.reservationStatus !== 'Cancelled' && (
                <button
                  type="button"
                  onClick={() => {
                    cancelReservation(selected.id, 'Cancelled by Admin Ops');
                    setSelected(null);
                  }}
                  className="w-full py-2.5 rounded-xl border border-[#9E4747] text-[#9E4747] text-xs font-medium hover:bg-[#9E4747]/10"
                >
                  Cancel &amp; Refund (Demo)
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
