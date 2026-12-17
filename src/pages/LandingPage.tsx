import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Sparkles,
  ShieldCheck,
  DollarSign,
  CheckCircle2,
  Star,
  ArrowRight,
  Plus,
  Minus,
  Compass,
} from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';
import { useDemo } from '../context/DemoContext';
import { HotelCard } from '../components/HotelCard';

const AI_CHIPS = [
  'Romantic weekend escape',
  'Quiet work-friendly retreat',
  'Family-friendly beachfront stay',
  'Luxury without the luxury price',
  'Boutique hotels with character',
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { hotels, searchCriteria, setSearchCriteria, interpretAiQuery } = useDemo();

  const [destInput, setDestInput] = useState(searchCriteria.destination || '');
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);
  const [checkIn, setCheckIn] = useState(searchCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(searchCriteria.checkOut);
  const [guests, setGuests] = useState(searchCriteria.guests);
  const [rooms] = useState(searchCriteria.rooms);
  const [maxBudget, setMaxBudget] = useState(searchCriteria.maxBudget);

  // AI Discovery Section state
  const [aiQuery, setAiQuery] = useState('');
  const [aiThinking, setAiThinking] = useState(false);
  const [aiResult, setAiResult] = useState<ReturnType<typeof interpretAiQuery> | null>(null);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredHotels = hotels.filter((h) => h.featured && h.status === 'Active').slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchCriteria({
      destination: destInput,
      checkIn,
      checkOut,
      guests,
      rooms,
      maxBudget,
    });
    navigate('/search');
  };

  const handleAiSubmit = (queryOverride?: string) => {
    const q = (queryOverride ?? aiQuery).trim();
    if (!q) return;
    if (queryOverride) setAiQuery(queryOverride);
    setAiThinking(true);
    setTimeout(() => {
      setAiResult(interpretAiQuery(q));
      setAiThinking(false);
    }, 600);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-[#F8F7F3]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=85"
          alt="Luxury coastal resort infinity pool at sunset"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#243C35]/55 via-[#243C35]/40 to-[#243C35]/75" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white pb-24 pt-16 animate-fade-up">
          <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D5C4A1] font-medium mb-4">
            THE ART OF FINDING YOUR PLACE
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[68px] leading-[1.08] tracking-tight text-white max-w-4xl mx-auto">
            Stay somewhere that feels like it was found just for you.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            Discover exceptional places to stay, guided by intelligent recommendations and designed around the way you travel.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] transition-all border border-white/20 shadow-lg"
            >
              Explore stays
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#ai-discovery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/95 text-[#243C35] text-sm font-medium hover:bg-white transition-all shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-[#243C35]" />
              Find my perfect stay
            </a>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING ADVANCED SEARCH PANEL */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mt-16">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(36,60,53,0.12)] border border-[#EAE4D9] p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          {/* Destination */}
          <div className="lg:col-span-3 relative">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#85877F] mb-1.5">
              Destination
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#243C35] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={destInput}
                onFocus={() => setShowDestSuggestions(true)}
                onBlur={() => setTimeout(() => setShowDestSuggestions(false), 180)}
                onChange={(e) => setDestInput(e.target.value)}
                placeholder="Where to? (e.g. Bali)"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
              />
            </div>
            {showDestSuggestions && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#EAE4D9] rounded-xl shadow-xl z-30 py-1.5">
                {DESTINATIONS.filter((d) =>
                  d.name.toLowerCase().includes(destInput.toLowerCase())
                ).map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onMouseDown={() => {
                      setDestInput(d.name);
                      setShowDestSuggestions(false);
                    }}
                    className="w-full text-left px-3.5 py-2 text-sm hover:bg-[#F8F7F3] flex items-center justify-between"
                  >
                    <span className="font-medium text-[#282A27]">{d.name}</span>
                    <span className="text-xs text-[#85877F]">{d.country}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Check-in */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#85877F] mb-1.5">
              Check-in
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#243C35] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full pl-9 pr-2 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#85877F] mb-1.5">
              Check-out
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#243C35] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full pl-9 pr-2 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
              />
            </div>
          </div>

          {/* Guests & Rooms */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#85877F] mb-1.5">
              Guests &amp; Rooms
            </label>
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9]">
              <div className="flex items-center gap-1.5 text-sm">
                <Users className="w-4 h-4 text-[#243C35]" />
                <span>{guests}G</span>
                <span className="text-[#85877F]">·</span>
                <span>{rooms}R</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-6 h-6 rounded-md bg-white border border-[#EAE4D9] flex items-center justify-center hover:border-[#243C35]"
                  aria-label="Decrease guests"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(8, guests + 1))}
                  className="w-6 h-6 rounded-md bg-white border border-[#EAE4D9] flex items-center justify-center hover:border-[#243C35]"
                  aria-label="Increase guests"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Budget */}
          <div className="lg:col-span-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#85877F] mb-1.5">
              Max/nt
            </label>
            <select
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="w-full px-2.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
              aria-label="Maximum nightly budget"
            >
              <option value={200}>$200</option>
              <option value={300}>$300</option>
              <option value={450}>$450</option>
              <option value={600}>Any</option>
            </select>
          </div>

          {/* Search CTA */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] transition-colors shadow-sm"
            >
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </form>
      </section>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
              Curated Regions
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#282A27] mt-2">
              Somewhere worth going.
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#243C35] hover:underline"
          >
            View all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest, idx) => (
            <button
              key={dest.name}
              type="button"
              onClick={() => {
                setSearchCriteria({ destination: dest.name });
                navigate('/search');
              }}
              className={`group relative rounded-2xl overflow-hidden text-left bg-[#243C35] ${
                idx === 0 || idx === 3 ? 'sm:aspect-[4/3]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={dest.image}
                alt={dest.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#243C35]/90 via-[#243C35]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#D5C4A1] font-medium">
                    {dest.country}
                  </span>
                  <span className="text-xs text-white/85 bg-white/15 px-2.5 py-0.5 rounded-full">
                    {dest.staysCount} stays
                  </span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white mt-1">
                  {dest.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1.5 line-clamp-2">
                  {dest.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PROPERTIES */}
      <section className="bg-[#EAE4D9]/45 py-20 border-y border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
                Editorial Selection
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#282A27] mt-2">
                Stays worth remembering.
              </h2>
            </div>
            <Link
              to="/search"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#243C35] hover:underline"
            >
              Browse all {hotels.length} properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI DISCOVERY SECTION */}
      <section id="ai-discovery" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-white rounded-3xl border border-[#D5C4A1]/60 p-6 sm:p-12 shadow-[0_20px_60px_rgba(36,60,53,0.06)]">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A8B7A5]/20 text-[#243C35] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Intelligent Discovery
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#282A27] mt-4">
              Tell us how you want to feel.
            </h2>
            <p className="mt-3 text-base text-[#85877F]">
              Forget endless filters. Describe your ideal stay, and let intelligent discovery do the rest.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAiSubmit();
            }}
            className="mt-8 max-w-3xl mx-auto"
          >
            <div className="relative flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Find me a quiet beachfront hotel in Bali for two people, under $250 per night, with a private pool..."
                className="flex-1 px-5 py-4 rounded-2xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm text-[#282A27] focus:outline-none focus:border-[#243C35]"
              />
              <button
                type="submit"
                disabled={aiThinking}
                className="px-6 py-4 rounded-2xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                <Sparkles className="w-4 h-4 text-[#D5C4A1]" />
                {aiThinking ? 'Matching...' : 'Discover'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {AI_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAiSubmit(chip)}
                  className="text-xs px-3.5 py-1.5 rounded-full bg-[#F8F7F3] border border-[#EAE4D9] text-[#243C35] hover:border-[#243C35] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </form>

          {/* AI Results */}
          {aiThinking && (
            <div className="mt-8 max-w-3xl mx-auto text-center py-8">
              <div className="inline-flex items-center gap-2 text-sm text-[#243C35]">
                <span className="w-2 h-2 rounded-full bg-[#243C35] animate-ping" />
                Interpreting preferences &amp; querying verified catalog...
              </div>
            </div>
          )}

          {!aiThinking && aiResult && (
            <div className="mt-10 pt-8 border-t border-[#EAE4D9] animate-fade-up">
              <div className="bg-[#F8F7F3] border border-[#A8B7A5]/50 rounded-2xl p-4 sm:p-5 mb-6 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#243C35] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#282A27]">{aiResult.explanation}</p>
                  <p className="text-xs text-[#85877F] mt-1">
                    Note: Simulated AI intent extraction mapped to deterministic catalog filtering.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {aiResult.matchedHotels.map(({ hotel, reasons }) => (
                  <div
                    key={hotel.id}
                    className="flex gap-4 p-4 rounded-2xl border border-[#EAE4D9] bg-[#F8F7F3]/50 hover:border-[#243C35] transition-colors"
                  >
                    <img
                      src={hotel.images[0]}
                      alt={hotel.name}
                      className="w-24 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-editorial text-lg text-[#282A27]">{hotel.name}</h3>
                        <span className="text-sm font-semibold text-[#243C35]">
                          ${hotel.startingPrice}/nt
                        </span>
                      </div>
                      <p className="text-xs text-[#85877F]">
                        {hotel.destination} · ★ {hotel.guestRating}
                      </p>
                      <ul className="mt-2 space-y-1">
                        {reasons.slice(0, 2).map((r) => (
                          <li key={r} className="text-xs text-[#243C35] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A8B7A5] shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/hotel/${hotel.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#243C35] mt-2.5 hover:underline"
                      >
                        View stay <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. TRUST & EXPERIENCE */}
      <section className="bg-[#243C35] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified guest experience',
              desc: 'Deterministic identity & risk vetting protects both properties and travelers.',
            },
            {
              icon: DollarSign,
              title: 'Transparent pricing',
              desc: 'Clear nightly rates, taxes, and cancellation terms before you commit.',
            },
            {
              icon: CheckCircle2,
              title: 'Secure booking experience',
              desc: 'Idempotent reservation workflows and Stripe-grade payment handling.',
            },
            {
              icon: Compass,
              title: 'Personalized recommendations',
              desc: 'Natural-language discovery grounded in real property attributes.',
            },
          ].map((item) => (
            <div key={item.title} className="space-y-2.5">
              <item.icon className="w-6 h-6 text-[#D5C4A1]" />
              <h3 className="font-editorial text-xl text-white">{item.title}</h3>
              <p className="text-sm text-[#A8B7A5] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#85877F] font-semibold">
            Sample Guest Perspectives
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#282A27] mt-2">
            Designed for discerning travelers.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Clara Vance',
              location: 'London, UK',
              hotel: 'The Azure Palm',
              quote:
                '“I described a quiet beachfront stay with a private pool under $250, and it surfaced The Azure Palm immediately. The booking flow felt effortless.”',
            },
            {
              name: 'Marcus Thorne',
              location: 'San Francisco, USA',
              hotel: 'Maison Santorini',
              quote:
                '“Comparing three boutique properties side-by-side made our decision simple. Transparent taxes and cancellation terms gave us complete confidence.”',
            },
            {
              name: 'Hannah Chen',
              location: 'Singapore',
              hotel: 'Kyoto Garden Retreat',
              quote:
                '“Every property feels curated rather than algorithmic. It reads like a travel magazine with the reliability of an enterprise booking engine.”',
            },
          ].map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border border-[#EAE4D9] p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D5C4A1] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D5C4A1]" />
                  ))}
                </div>
                <p className="text-sm text-[#282A27] leading-relaxed">{t.quote}</p>
              </div>
              <div className="pt-4 border-t border-[#EAE4D9]">
                <p className="text-sm font-semibold text-[#282A27]">{t.name}</p>
                <p className="text-xs text-[#85877F]">
                  {t.location} · Stayed at {t.hotel} (Demo)
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. NEWSLETTER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#EAE4D9] rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#282A27]">
            Good stays. Better stories.
          </h2>
          <p className="text-sm text-[#85877F] mt-2 max-w-md mx-auto">
            Receive seasonal property dispatches and curated architectural stays.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#243C35] text-white text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#D5C4A1]" />
              Thank you — your demo subscription is confirmed.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-full bg-white border border-[#D5C4A1] text-sm focus:outline-none focus:border-[#243C35]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
