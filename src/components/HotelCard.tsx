import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, MapPin, Check, Scale } from 'lucide-react';
import type { Hotel } from '../types';
import { useDemo } from '../context/DemoContext';

interface HotelCardProps {
  hotel: Hotel;
  nights?: number;
  showCompare?: boolean;
  highlighted?: boolean;
}

export const HotelCard: React.FC<HotelCardProps> = ({
  hotel,
  nights = 5,
  showCompare = true,
  highlighted = false,
}) => {
  const { savedHotelIds, toggleSavedHotel, compareHotelIds, toggleCompareHotel } = useDemo();
  const isSaved = savedHotelIds.includes(hotel.id);
  const isCompared = compareHotelIds.includes(hotel.id);
  const totalEst = hotel.startingPrice * nights + Math.round(hotel.startingPrice * nights * 0.12) + 40;

  return (
    <article
      className={`group bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col ${
        highlighted
          ? 'border-[#243C35] ring-2 ring-[#243C35]/20 shadow-lg'
          : 'border-[#EAE4D9] hover:border-[#D5C4A1] hover:shadow-[0_12px_32px_rgba(36,60,53,0.08)]'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE4D9]">
        <Link to={`/hotel/${hotel.id}`} className="block w-full h-full">
          <img
            src={hotel.images[0]}
            alt={hotel.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#F8F7F3]/95 text-[#243C35] text-[11px] font-medium tracking-wide">
            {hotel.propertyType}
          </span>
          {hotel.facilities.includes('Free cancellation') && (
            <span className="px-2.5 py-1 rounded-full bg-[#243C35]/90 text-white text-[11px] font-medium">
              Free cancellation
            </span>
          )}
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={() => toggleSavedHotel(hotel.id)}
          aria-label={isSaved ? `Remove ${hotel.name} from saved` : `Save ${hotel.name}`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#9E4747] text-[#9E4747]' : 'text-[#282A27]'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#85877F]">
                <MapPin className="w-3.5 h-3.5 text-[#243C35]" />
                <span>
                  {hotel.destination}, {hotel.country}
                </span>
              </div>
              <Link to={`/hotel/${hotel.id}`}>
                <h3 className="font-editorial text-xl text-[#282A27] group-hover:text-[#243C35] transition-colors mt-1">
                  {hotel.name}
                </h3>
              </Link>
            </div>

            <div className="flex items-center gap-1 bg-[#F8F7F3] px-2 py-1 rounded-lg border border-[#EAE4D9] shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#D5C4A1] text-[#D5C4A1]" />
              <span className="text-xs font-semibold text-[#282A27]">{hotel.guestRating}</span>
              <span className="text-[11px] text-[#85877F]">({hotel.reviewCount})</span>
            </div>
          </div>

          <p className="text-sm text-[#85877F] line-clamp-2 leading-relaxed">
            {hotel.editorialTagline}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {hotel.highlights.slice(0, 3).map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 text-[11px] text-[#243C35] bg-[#F8F7F3] px-2 py-0.5 rounded-md border border-[#EAE4D9]"
              >
                <Check className="w-3 h-3 text-[#A8B7A5]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#EAE4D9] flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-semibold text-[#282A27]">${hotel.startingPrice}</span>
              <span className="text-xs text-[#85877F]">/ night</span>
            </div>
            <p className="text-[11px] text-[#85877F]">
              Est. ${totalEst.toLocaleString()} total ({nights} nights incl. taxes)
            </p>
          </div>

          <div className="flex items-center gap-2">
            {showCompare && (
              <button
                type="button"
                onClick={() => toggleCompareHotel(hotel.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  isCompared
                    ? 'bg-[#243C35] text-white border-[#243C35]'
                    : 'bg-white text-[#85877F] border-[#EAE4D9] hover:border-[#243C35] hover:text-[#243C35]'
                }`}
                title="Compare up to 3 properties"
              >
                <Scale className="w-3.5 h-3.5" />
                {isCompared ? 'Added' : 'Compare'}
              </button>
            )}

            <Link
              to={`/hotel/${hotel.id}`}
              className="px-4 py-2 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44] transition-colors"
            >
              View stay
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
