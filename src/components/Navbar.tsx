import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, User, Menu, X, ShieldCheck } from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { savedHotelIds, compareHotelIds, isSignedIn, currentUser } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Discover', to: '/' },
    { label: 'Explore Stays', to: '/explore' },
    { label: 'My Bookings', to: '/my-account/bookings' },
    { label: 'Saved Hotels', to: '/my-account', badge: savedHotelIds.length },
  ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F3]/95 backdrop-blur-sm border-b border-[#EAE4D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="font-editorial text-xl sm:text-2xl tracking-[0.1em] text-[#243C35] group-hover:opacity-85 transition-opacity">
            THE STAY EDIT
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors relative py-1 flex items-center gap-1.5 ${
                isActive(link.to)
                  ? 'text-[#243C35]'
                  : 'text-[#85877F] hover:text-[#282A27]'
              }`}
            >
              {link.label}
              {typeof link.badge === 'number' && link.badge > 0 && (
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] rounded-full bg-[#EAE4D9] text-[#243C35] font-semibold">
                  {link.badge}
                </span>
              )}
              {isActive(link.to) && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#243C35] rounded-full" />
              )}
            </Link>
          ))}

          {compareHotelIds.length > 0 && (
            <Link
              to="/compare"
              className={`text-sm font-medium transition-colors flex items-center gap-1.5 py-1 ${
                pathname === '/compare' ? 'text-[#243C35]' : 'text-[#85877F] hover:text-[#282A27]'
              }`}
            >
              <Scale className="w-4 h-4" />
              Compare
              <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] rounded-full bg-[#243C35] text-white">
                {compareHotelIds.length}
              </span>
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[#D5C4A1] text-[#243C35] hover:bg-[#EAE4D9]/60 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Ops
          </Link>

          {isSignedIn ? (
            <Link
              to="/my-account"
              className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full bg-white border border-[#EAE4D9] hover:border-[#D5C4A1] transition-colors text-sm font-medium text-[#282A27]"
            >
              <span className="w-6 h-6 rounded-full bg-[#243C35] text-white text-xs flex items-center justify-center font-semibold">
                {currentUser.firstName[0]}
              </span>
              <span>{currentUser.firstName}</span>
            </Link>
          ) : (
            <Link
              to="/sign-in"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] transition-colors"
            >
              <User className="w-4 h-4" />
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-[#282A27] hover:bg-[#EAE4D9]/60"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F7F3] border-b border-[#EAE4D9] px-4 py-4 space-y-2 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-[#282A27] hover:bg-[#EAE4D9]/50"
            >
              <span>{link.label}</span>
              {typeof link.badge === 'number' && link.badge > 0 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-[#EAE4D9] text-[#243C35]">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
          <Link
            to="/compare"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-[#282A27] hover:bg-[#EAE4D9]/50"
          >
            <span className="flex items-center gap-2">
              <Scale className="w-4 h-4" /> Compare Stays
            </span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-[#243C35] text-white">
              {compareHotelIds.length}
            </span>
          </Link>
          <div className="pt-2 border-t border-[#EAE4D9] flex items-center gap-2">
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl border border-[#D5C4A1] text-xs font-medium text-[#243C35]"
            >
              Admin Ops
            </Link>
            <Link
              to={isSignedIn ? '/my-account' : '/sign-in'}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl bg-[#243C35] text-white text-xs font-medium"
            >
              {isSignedIn ? 'My Account' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
