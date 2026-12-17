import React, { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

const EMAIL_TEMPLATES = [
  {
    id: 'booking_confirm',
    label: 'Booking Confirmation',
    subject: 'Your stay at The Azure Palm is confirmed (TSE-849201)',
    status: 'Confirmed',
    body: 'Thank you for booking with THE STAY EDIT. Your Private Pool Garden Villa is reserved for Jan 12 – Jan 17, 2027.',
  },
  {
    id: 'payment_receipt',
    label: 'Payment Receipt',
    subject: 'Payment receipt for TSE-849201 ($1,417.00)',
    status: 'Paid',
    body: 'We have received your simulated payment of $1,417.00 via Visa •••• 4242. No real charge was made.',
  },
  {
    id: 'cancellation',
    label: 'Cancellation Confirmation',
    subject: 'Reservation TSE-849209 cancelled',
    status: 'Cancelled',
    body: 'Your demonstration reservation has been cancelled under our free-cancellation policy.',
  },
  {
    id: 'additional_ver',
    label: 'Additional Verification Required',
    subject: 'Action needed: Verify your identity for TSE-849210',
    status: 'Action Required',
    body: 'To protect our hospitality partners, please upload a clearer copy of your travel document.',
  },
  {
    id: 'manual_review',
    label: 'Manual Review Notification',
    subject: 'Your booking TSE-849203 is under review',
    status: 'Under Review',
    body: 'Our trust & safety team is completing a brief manual check on your reservation.',
  },
  {
    id: 'refund',
    label: 'Refund Initiated',
    subject: 'Refund initiated for TSE-849209 ($904.00)',
    status: 'Refunded',
    body: 'A simulated refund of $904.00 has been issued to your original payment method.',
  },
];

export const AdminReports: React.FC = () => {
  const { reservations, payments, verificationCases } = useDemo();
  const [activeTemplate, setActiveTemplate] = useState(EMAIL_TEMPLATES[0]);

  const exportCsv = () => {
    const header = 'BookingRef,Guest,Amount,PaymentStatus,ReservationStatus\n';
    const rows = reservations
      .map((r) => `${r.bookingRef},"${r.guestName}",${r.totalAmount},${r.paymentStatus},${r.reservationStatus}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-stay-edit-demo-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const successPayments = payments.filter((p) => p.status === 'Successful').length;
  const paymentSuccessRate = payments.length
    ? ((successPayments / payments.length) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl text-[#282A27]">Reports &amp; Communications</h1>
          <p className="text-xs text-[#85877F] mt-1">
            Consistent demo analytics and automated guest notification previews.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44]"
        >
          <Download className="w-4 h-4" /> Export CSV (Demo)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
          <p className="text-xs text-[#85877F]">Payment Success Rate</p>
          <p className="text-2xl font-semibold text-[#282A27] mt-1">{paymentSuccessRate}%</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
          <p className="text-xs text-[#85877F]">Verification Cases</p>
          <p className="text-2xl font-semibold text-[#282A27] mt-1">{verificationCases.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#EAE4D9] p-5">
          <p className="text-xs text-[#85877F]">Avg. Booking Value</p>
          <p className="text-2xl font-semibold text-[#282A27] mt-1">
            $
            {reservations.length
              ? Math.round(
                  reservations.reduce((s, r) => s + r.totalAmount, 0) / reservations.length
                ).toLocaleString()
              : 0}
          </p>
        </div>
      </div>

      {/* Communications Center */}
      <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-[#243C35]" />
          <h2 className="font-editorial text-2xl text-[#282A27]">Communications Center</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-1.5">
            {EMAIL_TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTemplate(t)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  activeTemplate.id === t.id
                    ? 'bg-[#243C35] text-white'
                    : 'bg-[#F8F7F3] text-[#282A27] hover:bg-[#EAE4D9]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 border border-[#EAE4D9] rounded-2xl p-6 bg-[#F8F7F3]/60 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-3">
              <span className="font-editorial text-xl text-[#243C35]">THE STAY EDIT</span>
              <span className="px-2.5 py-1 rounded-full bg-[#EAE4D9] text-[#243C35] text-[11px] font-semibold">
                {activeTemplate.status}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#282A27]">
              Subject: {activeTemplate.subject}
            </p>
            <p className="text-sm text-[#85877F] leading-relaxed">{activeTemplate.body}</p>
            <div className="pt-2">
              <span className="inline-block px-4 py-2 rounded-xl bg-[#243C35] text-white text-xs font-medium">
                View Reservation
              </span>
            </div>
            <p className="text-[11px] text-[#85877F] pt-3 border-t border-[#EAE4D9]">
              Simulated email preview — no emails are sent in this demonstration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
