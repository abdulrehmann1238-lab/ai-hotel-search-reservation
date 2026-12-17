import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  Building2,
  Users,
  ShieldAlert,
  CreditCard,
  BarChart3,
  Settings,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard },
  { label: 'Reservations', to: '/admin/reservations', icon: CalendarCheck },
  { label: 'Hotels', to: '/admin/hotels', icon: Building2 },
  { label: 'Guests', to: '/admin/guests', icon: Users },
  { label: 'Verification Queue', to: '/admin/verification', icon: ShieldAlert },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard },
  { label: 'Reports & Comms', to: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { verificationCases } = useDemo();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingQueueCount = verificationCases.filter(
    (c) => c.status === 'Flagged' || c.status === 'Pending'
  ).length;

  const isActive = (to: string) =>
    to === '/admin' ? pathname === '/admin' : pathname.startsWith(to);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#243C35] text-white">
      <div className="px-6 py-5 border-b border-white/10">
        <Link to="/" className="font-editorial text-xl tracking-[0.1em] text-white block">
          THE STAY EDIT
        </Link>
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#D5C4A1]">
          Operations Console
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
        {ADMIN_NAV.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-white/15 text-white'
                  : 'text-[#A8B7A5] hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <item.icon className="w-4 h-4" />
                {item.label}
              </span>
              {item.to === '/admin/verification' && pendingQueueCount > 0 && (
                <span className="px-2 py-0.5 text-[11px] rounded-full bg-[#D5C4A1] text-[#243C35] font-semibold">
                  {pendingQueueCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          to="/"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Customer Site
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F7F3] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setSidebarOpen(false)}>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="m-4 p-2 rounded-full bg-white text-[#282A27]"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-[#EAE4D9] px-4 sm:px-8 h-16 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#EAE4D9]"
              aria-label="Open admin menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-[#85877F]">
              Demo Operations Environment · Local State
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#A8B7A5]" />
            <span className="text-xs font-medium text-[#243C35]">Admin Ops</span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
