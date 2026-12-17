import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import type { PaymentRecord } from '../../types';

export const AdminPayments: React.FC = () => {
  const { payments, refundPayment } = useDemo();
  const [filter, setFilter] = useState<'All' | 'Successful' | 'Pending' | 'Failed' | 'Refunded'>('All');
  const [selected, setSelected] = useState<PaymentRecord | null>(null);

  const filtered = payments.filter((p) => (filter === 'All' ? true : p.status === filter));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-editorial text-3xl text-[#282A27]">Payments</h1>
        <div className="flex flex-wrap gap-2">
          {(['All', 'Successful', 'Pending', 'Failed', 'Refunded'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border ${
                filter === f
                  ? 'bg-[#243C35] text-white border-[#243C35]'
                  : 'bg-white text-[#85877F] border-[#EAE4D9]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F8F7F3] border-b border-[#EAE4D9] text-xs uppercase text-[#85877F]">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Booking Ref</th>
              <th className="p-4">Guest</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Method</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D9]">
            {filtered.map((p) => (
              <tr
                key={p.id}
                onClick={() => setSelected(p)}
                className="hover:bg-[#F8F7F3]/70 cursor-pointer"
              >
                <td className="p-4 font-mono text-xs text-[#243C35]">{p.transactionId}</td>
                <td className="p-4 font-semibold">{p.bookingRef}</td>
                <td className="p-4">{p.guestName}</td>
                <td className="p-4 font-medium">${p.amount.toLocaleString()}</td>
                <td className="p-4 text-xs text-[#85877F]">{p.method}</td>
                <td className="p-4 text-xs text-[#85877F]">{p.date}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#EAE4D9] text-[#243C35]">
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-4">
              <h2 className="font-editorial text-2xl text-[#282A27]">Transaction Details</h2>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm space-y-2">
              <p><span className="text-[#85877F]">Transaction ID:</span> {selected.transactionId}</p>
              <p><span className="text-[#85877F]">Booking Ref:</span> {selected.bookingRef}</p>
              <p><span className="text-[#85877F]">Guest:</span> {selected.guestName}</p>
              <p><span className="text-[#85877F]">Amount:</span> ${selected.amount.toLocaleString()}</p>
              <p><span className="text-[#85877F]">Method:</span> {selected.method}</p>
              <p><span className="text-[#85877F]">Status:</span> {selected.status}</p>
            </div>
            {selected.refundEligible && selected.status === 'Successful' && (
              <button
                type="button"
                onClick={() => {
                  refundPayment(selected.id);
                  setSelected({ ...selected, status: 'Refunded', refundEligible: false });
                }}
                className="w-full py-2.5 rounded-xl bg-[#9E4747] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Issue Simulated Refund
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
