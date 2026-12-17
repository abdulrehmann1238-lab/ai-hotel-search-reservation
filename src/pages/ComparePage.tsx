import React from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight, Star } from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const ComparePage: React.FC = () => {
  const { hotels, rooms, compareHotelIds, removeCompareHotel, toggleCompareHotel } = useDemo();
  const compared = hotels.filter((h) => compareHotelIds.includes(h.id));
  const availableToAdd = hotels.filter((h) => !compareHotelIds.includes(h.id) && h.status === 'Active');

  const lowestPrice = compared.length ? Math.min(...compared.map((h) => h.startingPrice)) : 0;
  const highestRating = compared.length ? Math.max(...compared.map((h) => h.guestRating)) : 0;

  return (
    <div className="min-h-screen bg-[#F8F7F3] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
              Side-by-Side Comparison
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl text-[#282A27] mt-1">
              Compare selected stays
            </h1>
          </div>

          {compared.length < 3 && availableToAdd.length > 0 && (
            <div className="flex items-center gap-2">
              <select
                onChange={(e) => {
                  if (e.target.value) toggleCompareHotel(e.target.value);
                  e.target.value = '';
                }}
                defaultValue=""
                className="px-4 py-2.5 rounded-xl bg-white border border-[#EAE4D9] text-sm text-[#282A27]"
                aria-label="Add another property to compare"
              >
                <option value="" disabled>
                  + Add another property
                </option>
                {availableToAdd.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.destination})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {compared.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EAE4D9] p-12 text-center">
            <h2 className="font-editorial text-2xl text-[#282A27]">No properties selected</h2>
            <p className="text-sm text-[#85877F] mt-2">
              Select up to three properties from search results to compare pricing and facilities.
            </p>
            <Link
              to="/search"
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium"
            >
              Browse stays <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto shadow-xs">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EAE4D9]">
                  <th className="p-5 w-48 text-xs font-semibold uppercase tracking-wider text-[#85877F] align-top">
                    Property
                  </th>
                  {compared.map((hotel) => (
                    <th key={hotel.id} className="p-5 align-top w-64">
                      <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-3">
                        <img
                          src={hotel.images[0]}
                          alt={hotel.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeCompareHotel(hotel.id)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 flex items-center justify-center text-[#282A27] hover:bg-white"
                          aria-label={`Remove ${hotel.name}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h3 className="font-editorial text-xl text-[#282A27]">{hotel.name}</h3>
                      <p className="text-xs text-[#85877F] font-normal mt-0.5">
                        {hotel.destination}, {hotel.country}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4D9] text-sm">
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Guest rating</td>
                  {compared.map((h) => (
                    <td key={h.id} className="p-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          h.guestRating === highestRating
                            ? 'bg-[#A8B7A5]/25 text-[#243C35]'
                            : 'bg-[#F8F7F3] text-[#282A27]'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 fill-[#D5C4A1] text-[#D5C4A1]" />
                        {h.guestRating} ({h.reviewCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Price per night</td>
                  {compared.map((h) => (
                    <td key={h.id} className="p-5">
                      <span
                        className={`text-lg font-semibold ${
                          h.startingPrice === lowestPrice ? 'text-[#243C35]' : 'text-[#282A27]'
                        }`}
                      >
                        ${h.startingPrice}
                      </span>
                      {h.startingPrice === lowestPrice && (
                        <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full bg-[#A8B7A5]/25 text-[#243C35] font-medium">
                          Best value
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Est. 5-night total</td>
                  {compared.map((h) => {
                    const tot = h.startingPrice * 5 + Math.round(h.startingPrice * 5 * 0.12) + 40;
                    return (
                      <td key={h.id} className="p-5 font-medium text-[#282A27]">
                        ${tot.toLocaleString()}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Property type</td>
                  {compared.map((h) => (
                    <td key={h.id} className="p-5">{h.propertyType}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Available rooms</td>
                  {compared.map((h) => {
                    const hRooms = rooms.filter((r) => r.hotelId === h.id);
                    return (
                      <td key={h.id} className="p-5 text-xs text-[#85877F]">
                        {hRooms.map((r) => r.name).join(', ')}
                      </td>
                    );
                  })}
                </tr>
                {(['Breakfast included', 'Free cancellation', 'Swimming pool', 'Wi-Fi', 'Parking'] as const).map(
                  (fac) => (
                    <tr key={fac}>
                      <td className="p-5 font-medium text-[#85877F]">{fac}</td>
                      {compared.map((h) => (
                        <td key={h.id} className="p-5">
                          {h.facilities.includes(fac) ? (
                            <Check className="w-4 h-4 text-[#243C35]" />
                          ) : (
                            <span className="text-xs text-[#85877F]">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  )
                )}
                <tr>
                  <td className="p-5 font-medium text-[#85877F]">Location</td>
                  {compared.map((h) => (
                    <td key={h.id} className="p-5 text-xs text-[#85877F]">
                      {h.distanceToAttraction}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5" />
                  {compared.map((h) => (
                    <td key={h.id} className="p-5">
                      <Link
                        to={`/hotel/${h.id}`}
                        className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44] transition-colors"
                      >
                        View &amp; reserve
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
