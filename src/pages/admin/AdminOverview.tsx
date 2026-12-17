import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { TrendingUp, CalendarCheck, ShieldAlert, DollarSign, XCircle } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

const TREND_DATA = [
  { month: 'Jul', bookings: 18, revenue: 21400 },
  { month: 'Aug', bookings: 24, revenue: 29800 },
  { month: 'Sep', bookings: 21, revenue: 26100 },
  { month: 'Oct', bookings: 29, revenue: 35400 },
  { month: 'Nov', bookings: 34, revenue: 42900 },
  { month: 'Dec', bookings: 41, revenue: 51200 },
];

const PIE_COLORS = ['#243C35', '#D5C4A1', '#A8B7A5', '#9E4747'];

export const AdminOverview: React.FC = () => {
  const { reservations, verificationCases, hotels } = useDemo();

  const totalRevenue = reservations
    .filter((r) => r.paymentStatus === 'Paid')
    .reduce((sum, r) => sum + r.totalAmount, 0);
  const confirmedCount = reservations.filter((r) => r.reservationStatus === 'Confirmed').length;
  const pendingVerCount = verificationCases.filter(
    (c) => c.status === 'Flagged' || c.status === 'Pending'
  ).length;
  const cancelledCount = reservations.filter((r) => r.reservationStatus === 'Cancelled').length;
  const cancelRate = reservations.length
    ? ((cancelledCount / reservations.length) * 100).toFixed(1)
    : '0.0';

  const statusDist = [
    { name: 'Confirmed', value: confirmedCount },
    { name: 'Pending', value: reservations.filter((r) => r.reservationStatus === 'Pending').length },
    { name: 'Completed', value: reservations.filter((r) => r.reservationStatus === 'Completed').length },
    { name: 'Cancelled', value: cancelledCount },
  ];

  const destData = ['Bali', 'Santorini', 'Dubai', 'Kyoto', 'Swiss Alps', 'Maldives'].map((dest) => {
    const hotelIds = hotels.filter((h) => h.destination === dest).map((h) => h.id);
    const count = reservations.filter((r) => hotelIds.includes(r.hotelId)).length;
    return { name: dest, bookings: count };
  });

  const kpis = [
    { label: 'Total Reservations', value: reservations.length, delta: '+14.2%', icon: CalendarCheck },
    { label: 'Confirmed Bookings', value: confirmedCount, delta: '+9.8%', icon: TrendingUp },
    { label: 'Pending Verification', value: pendingVerCount, delta: 'Requires review', icon: ShieldAlert },
    { label: 'Total Revenue (Demo)', value: `$${totalRevenue.toLocaleString()}`, delta: '+18.4%', icon: DollarSign },
    { label: 'Cancellation Rate', value: `${cancelRate}%`, delta: '-1.2%', icon: XCircle },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#282A27]">Good morning, Admin</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Here&apos;s what&apos;s happening across your reservations today.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
            <div className="flex items-center justify-between text-[#85877F] mb-2">
              <span className="text-xs font-medium">{k.label}</span>
              <k.icon className="w-4 h-4 text-[#243C35]" />
            </div>
            <p className="text-2xl font-semibold text-[#282A27]">{k.value}</p>
            <p className="text-[11px] text-[#243C35] mt-1 font-medium">{k.delta}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6">
          <h2 className="font-editorial text-xl text-[#282A27] mb-4">Revenue Over Time</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA}>
                <XAxis dataKey="month" stroke="#85877F" fontSize={12} />
                <YAxis stroke="#85877F" fontSize={12} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#243C35"
                  fill="#A8B7A5"
                  fillOpacity={0.35}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6">
          <h2 className="font-editorial text-xl text-[#282A27] mb-4">Popular Destinations</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={destData}>
                <XAxis dataKey="name" stroke="#85877F" fontSize={11} />
                <YAxis stroke="#85877F" fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#243C35" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 lg:col-span-2">
          <h2 className="font-editorial text-xl text-[#282A27] mb-4">
            Booking Status Distribution
          </h2>
          <div className="h-60 flex flex-col sm:flex-row items-center justify-around">
            <div className="w-60 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDist}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={80}
                  >
                    {statusDist.map((_, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {statusDist.map((s, idx) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  />
                  <span className="text-[#85877F]">{s.name}:</span>
                  <span className="font-semibold text-[#282A27]">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
