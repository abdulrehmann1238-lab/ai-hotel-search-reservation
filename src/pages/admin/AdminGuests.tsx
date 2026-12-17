import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import type { Guest } from '../../types';

export const AdminGuests: React.FC = () => {
  const { guests, reservations } = useDemo();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Guest | null>(null);

  const filtered = guests.filter(
    (g) =>
      `${g.firstName} ${g.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-editorial text-3xl text-[#282A27]">Guests</h1>
        <div className="relative">
          <Search className="w-4 h-4 text-[#85877F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guests..."
            className="pl-9 pr-3 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F8F7F3] border-b border-[#EAE4D9] text-xs uppercase text-[#85877F]">
            <tr>
              <th className="p-4">Guest</th>
              <th className="p-4">Country</th>
              <th className="p-4">Bookings</th>
              <th className="p-4">Verification</th>
              <th className="p-4">Risk</th>
              <th className="p-4">Account</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D9]">
            {filtered.map((g) => (
              <tr
                key={g.id}
                onClick={() => setSelected(g)}
                className="hover:bg-[#F8F7F3]/70 cursor-pointer"
              >
                <td className="p-4">
                  <p className="font-medium text-[#282A27]">{g.firstName} {g.lastName}</p>
                  <p className="text-xs text-[#85877F]">{g.email}</p>
                </td>
                <td className="p-4 text-[#85877F]">{g.country}</td>
                <td className="p-4">{g.bookingsCount}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#EAE4D9] text-[#243C35]">
                    {g.verificationStatus}
                  </span>
                </td>
                <td className="p-4 text-xs font-semibold">{g.riskCategory} ({g.riskScore})</td>
                <td className="p-4 text-xs">{g.accountStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-4">
              <h2 className="font-editorial text-2xl text-[#282A27]">
                {selected.firstName} {selected.lastName}
              </h2>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm space-y-2">
              <p><span className="text-[#85877F]">Email:</span> {selected.email}</p>
              <p><span className="text-[#85877F]">Phone:</span> {selected.phone}</p>
              <p><span className="text-[#85877F]">Registered:</span> {selected.registeredAt}</p>
              <p><span className="text-[#85877F]">Risk Score:</span> {selected.riskScore}/100 ({selected.riskCategory})</p>
              <p><span className="text-[#85877F]">Notes:</span> {selected.notes || 'None'}</p>
            </div>
            <div className="pt-4 border-t border-[#EAE4D9]">
              <h3 className="text-xs font-semibold uppercase text-[#85877F] mb-2">Booking History</h3>
              <div className="space-y-2">
                {reservations
                  .filter((r) => r.guestId === selected.id)
                  .map((r) => (
                    <div key={r.id} className="p-3 rounded-xl bg-[#F8F7F3] text-xs flex justify-between">
                      <span>{r.bookingRef} · {r.checkIn}</span>
                      <span className="font-semibold">${r.totalAmount}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
