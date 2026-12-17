import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Globe, DollarSign } from 'lucide-react';

export const Footer: React.FC = () => {
  const [currency, setCurrency] = useState('USD ($)');
  const [language, setLanguage] = useState('English');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#243C35] text-[#F8F7F3] pt-16 pb-10 border-t border-[#2F4D44]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/15">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-editorial text-2xl tracking-[0.12em] text-white">
              THE STAY EDIT
            </h2>
            <p className="text-sm text-[#A8B7A5] max-w-xs leading-relaxed">
              Thoughtfully discovered stays. More meaningful journeys.
            </p>
            <p className="text-xs text-white/60 max-w-xs">
              Commercial MVP Demonstration — Simulated inventory, AI discovery, guest verification, and Stripe-inspired checkout.
            </p>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5C4A1] mb-4">
              Discover
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/explore" className="hover:text-white transition-colors">Explore Stays</Link></li>
              <li><Link to="/search" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link to="/#ai-discovery" className="hover:text-white transition-colors">AI Discovery</Link></li>
              <li><Link to="/compare" className="hover:text-white transition-colors">Compare Properties</Link></li>
            </ul>
          </div>

          {/* Your Account */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5C4A1] mb-4">
              Your Account
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/my-account/bookings" className="hover:text-white transition-colors">My Bookings</Link></li>
              <li><Link to="/my-account" className="hover:text-white transition-colors">Saved Properties</Link></li>
              <li><Link to="/my-account/profile" className="hover:text-white transition-colors">Guest Profile</Link></li>
              <li><Link to="/sign-in" className="hover:text-white transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5C4A1] mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/help" className="hover:text-white transition-colors">Help Centre</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Contact Concierge</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Booking Support</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D5C4A1] mb-4">
              Operations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
              <li><Link to="/admin/verification" className="hover:text-white transition-colors">Verification Queue</Link></li>
              <li><Link to="/admin/reports" className="hover:text-white transition-colors">Reports &amp; Analytics</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Privacy &amp; Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} THE STAY EDIT. Interactive Product Demonstration.</p>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
              <DollarSign className="w-3.5 h-3.5 text-[#D5C4A1]" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-white text-xs focus:outline-none cursor-pointer"
                aria-label="Currency selector"
              >
                <option value="USD ($)" className="text-[#282A27]">USD ($)</option>
                <option value="EUR (€)" className="text-[#282A27]">EUR (€)</option>
                <option value="GBP (£)" className="text-[#282A27]">GBP (£)</option>
              </select>
            </label>

            <label className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
              <Globe className="w-3.5 h-3.5 text-[#D5C4A1]" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-white text-xs focus:outline-none cursor-pointer"
                aria-label="Language selector"
              >
                <option value="English" className="text-[#282A27]">English</option>
                <option value="Français" className="text-[#282A27]">Français</option>
                <option value="Deutsch" className="text-[#282A27]">Deutsch</option>
              </select>
            </label>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
