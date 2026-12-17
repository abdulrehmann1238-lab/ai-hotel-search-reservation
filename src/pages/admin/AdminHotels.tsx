import React, { useState } from 'react';
import { Plus, Search, Archive, RotateCcw } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import type { Hotel } from '../../types';

export const AdminHotels: React.FC = () => {
  const { hotels, rooms, addHotel, archiveHotel } = useDemo();
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('Bali');
  const [price, setPrice] = useState(210);

  const filtered = hotels.filter(
    (h) =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.destination.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newHotel: Hotel = {
      ...hotels[0],
      id: `hotel-${Date.now()}`,
      name,
      destination,
      startingPrice: price,
      status: 'Active',
      featured: false,
    };
    addHotel(newHotel);
    setName('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-editorial text-3xl text-[#282A27]">Hotel Inventory</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#85877F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hotels..."
              className="pl-9 pr-3 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#243C35] text-white text-xs font-medium"
          >
            <Plus className="w-4 h-4" /> Add hotel
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#F8F7F3] border-b border-[#EAE4D9] text-xs uppercase text-[#85877F]">
            <tr>
              <th className="p-4">Property</th>
              <th className="p-4">Destination</th>
              <th className="p-4">Type</th>
              <th className="p-4">Rooms</th>
              <th className="p-4">Starting Rate</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D9]">
            {filtered.map((h) => (
              <tr key={h.id}>
                <td className="p-4 font-medium text-[#282A27]">{h.name}</td>
                <td className="p-4 text-[#85877F]">{h.destination}, {h.country}</td>
                <td className="p-4">{h.propertyType}</td>
                <td className="p-4">{rooms.filter((r) => r.hotelId === h.id).length}</td>
                <td className="p-4 font-semibold">${h.startingPrice}/nt</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      h.status === 'Active'
                        ? 'bg-[#A8B7A5]/25 text-[#243C35]'
                        : 'bg-[#EAE4D9] text-[#85877F]'
                    }`}
                  >
                    {h.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    type="button"
                    onClick={() => archiveHotel(h.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#243C35] hover:underline"
                  >
                    {h.status === 'Active' ? (
                      <>
                        <Archive className="w-3.5 h-3.5" /> Archive
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" /> Restore
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[#282A27]">Add Demo Property</h2>
            <div>
              <label className="block text-xs font-medium mb-1">Property name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Starting nightly rate ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-4 py-2 rounded-xl border border-[#EAE4D9] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#243C35] text-white text-xs font-medium"
              >
                Create property
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
