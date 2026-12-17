import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  Map as MapIcon,
  List,
  X,
  Star,
  Scale,
  ArrowRight,
  Search,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import type { Facility, PropertyType } from '../types';
import { HotelCard } from '../components/HotelCard';

const ALL_FACILITIES: Facility[] = [
  'Free cancellation',
  'Breakfast included',
  'Swimming pool',
  'Private pool',
  'Beachfront',
  'Parking',
  'Wi-Fi',
  'Pet-friendly',
  'Air conditioning',
  'Accessibility',
];

const PROPERTY_TYPES: PropertyType[] = [
  'Resort',
  'Boutique Hotel',
  'Villa',
  'Alpine Lodge',
  'Urban Sanctuary',
];

export const SearchPage: React.FC<{ isExplore?: boolean }> = ({ isExplore = false }) => {
  const { hotels, searchCriteria, setSearchCriteria, compareHotelIds } = useDemo();

  const [maxPrice, setMaxPrice] = useState<number>(searchCriteria.maxBudget || 600);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedTypes, setSelectedTypes] = useState<PropertyType[]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<Facility[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'price_asc' | 'rating_desc' | 'reviews_desc'>('recommended');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [highlightedHotelId, setHighlightedHotelId] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [modifyOpen, setModifyOpen] = useState(false);

  const nights = useMemo(() => {
    const s = new Date(searchCriteria.checkIn);
    const e = new Date(searchCriteria.checkOut);
    return Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) || 5);
  }, [searchCriteria.checkIn, searchCriteria.checkOut]);

  const activeFilterCount =
    (maxPrice < 600 ? 1 : 0) +
    selectedStars.length +
    (minRating > 0 ? 1 : 0) +
    selectedTypes.length +
    selectedFacilities.length +
    (searchCriteria.destination ? 1 : 0);

  const clearAllFilters = () => {
    setMaxPrice(600);
    setSelectedStars([]);
    setMinRating(0);
    setSelectedTypes([]);
    setSelectedFacilities([]);
    setSearchCriteria({ destination: '' });
  };

  const filteredHotels = useMemo(() => {
    return hotels
      .filter((h) => h.status === 'Active')
      .filter((h) => {
        if (searchCriteria.destination.trim()) {
          const q = searchCriteria.destination.toLowerCase();
          if (
            !h.destination.toLowerCase().includes(q) &&
            !h.country.toLowerCase().includes(q) &&
            !h.name.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        if (h.startingPrice > maxPrice) return false;
        if (selectedStars.length > 0 && !selectedStars.includes(h.starRating)) return false;
        if (h.guestRating < minRating) return false;
        if (selectedTypes.length > 0 && !selectedTypes.includes(h.propertyType)) return false;
        if (
          selectedFacilities.length > 0 &&
          !selectedFacilities.every((f) => h.facilities.includes(f))
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.startingPrice - b.startingPrice;
        if (sortBy === 'rating_desc') return b.guestRating - a.guestRating;
        if (sortBy === 'reviews_desc') return b.reviewCount - a.reviewCount;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.guestRating - a.guestRating;
      });
  }, [
    hotels,
    searchCriteria.destination,
    maxPrice,
    selectedStars,
    minRating,
    selectedTypes,
    selectedFacilities,
    sortBy,
  ]);

  const toggleItem = <T,>(arr: T[], item: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-editorial text-xl text-[#282A27]">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-medium text-[#243C35] hover:underline"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-[#EAE4D9]">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-[#282A27]">Max nightly price</span>
          <span className="font-semibold text-[#243C35]">
            {maxPrice >= 600 ? 'Any' : `$${maxPrice}`}
          </span>
        </div>
        <input
          type="range"
          min={150}
          max={600}
          step={15}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#243C35]"
          aria-label="Maximum nightly price"
        />
        <div className="flex justify-between text-[11px] text-[#85877F] mt-1">
          <span>$150</span>
          <span>$600+</span>
        </div>
      </div>

      {/* Star Classification */}
      <div className="pt-4 border-t border-[#EAE4D9]">
        <h3 className="text-sm font-medium text-[#282A27] mb-3">Star classification</h3>
        <div className="flex gap-2">
          {[4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => toggleItem(selectedStars, star, setSelectedStars)}
              className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors flex items-center justify-center gap-1 ${
                selectedStars.includes(star)
                  ? 'bg-[#243C35] text-white border-[#243C35]'
                  : 'bg-white text-[#282A27] border-[#EAE4D9] hover:border-[#243C35]'
              }`}
            >
              {star} <Star className="w-3 h-3 fill-current" />
            </button>
          ))}
        </div>
      </div>

      {/* Guest Rating */}
      <div className="pt-4 border-t border-[#EAE4D9]">
        <h3 className="text-sm font-medium text-[#282A27] mb-3">Guest rating</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Any', val: 0 },
            { label: '4.5+', val: 4.5 },
            { label: '4.8+', val: 4.8 },
          ].map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setMinRating(r.val)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                minRating === r.val
                  ? 'bg-[#243C35] text-white border-[#243C35]'
                  : 'bg-white text-[#282A27] border-[#EAE4D9]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="pt-4 border-t border-[#EAE4D9]">
        <h3 className="text-sm font-medium text-[#282A27] mb-3">Property type</h3>
        <div className="space-y-2">
          {PROPERTY_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2.5 text-sm text-[#282A27] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => toggleItem(selectedTypes, type, setSelectedTypes)}
                className="rounded accent-[#243C35] w-4 h-4"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Facilities */}
      <div className="pt-4 border-t border-[#EAE4D9]">
        <h3 className="text-sm font-medium text-[#282A27] mb-3">Facilities</h3>
        <div className="space-y-2">
          {ALL_FACILITIES.map((fac) => (
            <label key={fac} className="flex items-center gap-2.5 text-sm text-[#282A27] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFacilities.includes(fac)}
                onChange={() => toggleItem(selectedFacilities, fac, setSelectedFacilities)}
                className="rounded accent-[#243C35] w-4 h-4"
              />
              <span>{fac}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F7F3] pb-20">
      {/* Search Header */}
      <div className="bg-white border-b border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-editorial text-3xl sm:text-4xl text-[#282A27]">
                {isExplore && !searchCriteria.destination
                  ? 'Explore all curated stays'
                  : searchCriteria.destination
                  ? `Stays in ${searchCriteria.destination}`
                  : 'All curated stays'}
              </h1>
              <p className="text-sm text-[#85877F] mt-1">
                {searchCriteria.checkIn} to {searchCriteria.checkOut} · {searchCriteria.guests} guests ·{' '}
                {searchCriteria.rooms} room ·{' '}
                <span className="font-medium text-[#243C35]">
                  {filteredHotels.length} {filteredHotels.length === 1 ? 'property' : 'properties'} found
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setModifyOpen(!modifyOpen)}
                className="px-4 py-2 rounded-xl border border-[#EAE4D9] bg-[#F8F7F3] text-xs font-medium text-[#282A27] hover:border-[#243C35] transition-colors"
              >
                Modify search
              </button>

              {compareHotelIds.length > 0 && (
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44]"
                >
                  <Scale className="w-3.5 h-3.5" />
                  Compare ({compareHotelIds.length})
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {modifyOpen && (
            <div className="mt-4 pt-4 border-t border-[#EAE4D9] grid grid-cols-1 sm:grid-cols-4 gap-3 animate-fade-in">
              <div className="relative">
                <Search className="w-4 h-4 text-[#85877F] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchCriteria.destination}
                  onChange={(e) => setSearchCriteria({ destination: e.target.value })}
                  placeholder="Destination (e.g. Bali, Kyoto)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                />
              </div>
              <input
                type="date"
                value={searchCriteria.checkIn}
                onChange={(e) => setSearchCriteria({ checkIn: e.target.value })}
                className="px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
              <input
                type="date"
                value={searchCriteria.checkOut}
                onChange={(e) => setSearchCriteria({ checkOut: e.target.value })}
                className="px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
              <select
                value={searchCriteria.guests}
                onChange={(e) => setSearchCriteria({ guests: Number(e.target.value) })}
                className="px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              >
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <option key={g} value={g}>{g} Guests</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm font-medium text-[#282A27]"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              <div className="flex items-center gap-3 ml-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
                  aria-label="Sort results"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="price_asc">Lowest price</option>
                  <option value="rating_desc">Highest rating</option>
                  <option value="reviews_desc">Most reviewed</option>
                </select>

                <div className="inline-flex rounded-xl bg-white border border-[#EAE4D9] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      viewMode === 'list' ? 'bg-[#243C35] text-white' : 'text-[#85877F]'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" /> List
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('map')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      viewMode === 'map' ? 'bg-[#243C35] text-white' : 'text-[#85877F]'
                    }`}
                  >
                    <MapIcon className="w-3.5 h-3.5" /> Map
                  </button>
                </div>
              </div>
            </div>

            {/* Illustrative Map View */}
            {viewMode === 'map' && (
              <div className="mb-8 bg-white rounded-2xl border border-[#EAE4D9] p-4 animate-fade-in">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium text-[#85877F]">
                    Illustrative Demo Map — Click any price pin to highlight the property below
                  </p>
                </div>
                <div className="relative h-72 sm:h-80 rounded-xl bg-[#EAE4D9]/60 overflow-hidden border border-[#D5C4A1]/50">
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'radial-gradient(#243C35 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  />
                  {filteredHotels.map((hotel) => (
                    <button
                      key={hotel.id}
                      type="button"
                      onClick={() => setHighlightedHotelId(hotel.id)}
                      style={{
                        left: `${hotel.mapPosition.x}%`,
                        top: `${hotel.mapPosition.y}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md transition-all ${
                        highlightedHotelId === hotel.id
                          ? 'bg-[#243C35] text-white scale-110 z-20 ring-4 ring-[#D5C4A1]/50'
                          : 'bg-white text-[#282A27] hover:bg-[#243C35] hover:text-white z-10'
                      }`}
                    >
                      ${hotel.startingPrice} · {hotel.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Results Grid */}
            {filteredHotels.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EAE4D9] p-12 text-center">
                <h3 className="font-editorial text-2xl text-[#282A27]">No matching stays found</h3>
                <p className="text-sm text-[#85877F] mt-2">
                  Try widening your budget or clearing a few facility filters.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-[#243C35] text-white text-sm font-medium"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    nights={nights}
                    highlighted={highlightedHotelId === hotel.id}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end bg-black/40">
          <div className="bg-[#F8F7F3] w-full max-h-[85vh] rounded-t-3xl p-6 overflow-y-auto animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-wider text-[#85877F] font-semibold">
                Filter Results
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full bg-white border border-[#EAE4D9]"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterPanel />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium"
            >
              Show {filteredHotels.length} stays
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
