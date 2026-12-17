import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle, X } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import type { VerificationCase } from '../../types';

export const AdminVerification: React.FC = () => {
  const { verificationCases, updateVerificationCase } = useDemo();
  const [tab, setTab] = useState<'All' | 'Pending' | 'Flagged' | 'Approved' | 'Rejected'>('All');
  const [selected, setSelected] = useState<VerificationCase | null>(null);
  const [note, setNote] = useState('');

  const filtered = verificationCases.filter((c) => {
    if (tab === 'All') return true;
    return c.status === tab;
  });

  const handleAction = (status: VerificationCase['status']) => {
    if (!selected) return;
    updateVerificationCase(selected.id, status, note);
    setSelected({ ...selected, status, reviewerNotes: note || selected.reviewerNotes });
    setNote('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-editorial text-3xl text-[#282A27]">Guest Verification Queue</h1>
        <p className="text-xs text-[#85877F] mt-1">
          Deterministic risk rules flag exceptions; final approval remains with human reviewers.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', 'Flagged', 'Pending', 'Approved', 'Rejected'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-medium border ${
              tab === t
                ? 'bg-[#243C35] text-white border-[#243C35]'
                : 'bg-white text-[#85877F] border-[#EAE4D9]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F8F7F3] border-b border-[#EAE4D9] text-xs uppercase text-[#85877F]">
            <tr>
              <th className="p-4">Guest</th>
              <th className="p-4">Booking Ref</th>
              <th className="p-4">Risk Score</th>
              <th className="p-4">Flag Reason</th>
              <th className="p-4">Status</th>
              <th className="p-4">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE4D9]">
            {filtered.map((c) => (
              <tr
                key={c.id}
                onClick={() => {
                  setSelected(c);
                  setNote(c.reviewerNotes);
                }}
                className="hover:bg-[#F8F7F3]/70 cursor-pointer"
              >
                <td className="p-4">
                  <p className="font-medium text-[#282A27]">{c.guestName}</p>
                  <p className="text-xs text-[#85877F]">{c.guestEmail}</p>
                </td>
                <td className="p-4 font-semibold text-[#243C35]">{c.bookingRef}</td>
                <td className="p-4">
                  <span
                    className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
                      c.riskCategory === 'High'
                        ? 'bg-[#9E4747]/15 text-[#9E4747]'
                        : c.riskCategory === 'Medium'
                        ? 'bg-[#D5C4A1]/40 text-[#282A27]'
                        : 'bg-[#A8B7A5]/25 text-[#243C35]'
                    }`}
                  >
                    {c.riskScore} ({c.riskCategory})
                  </span>
                </td>
                <td className="p-4 text-xs text-[#85877F] max-w-xs truncate">{c.flagReason}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#EAE4D9] text-[#243C35]">
                    {c.status}
                  </span>
                </td>
                <td className="p-4 text-xs text-[#85877F]">{c.submittedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="bg-white w-full max-w-lg h-full p-6 overflow-y-auto space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#EAE4D9] pb-4">
              <div>
                <span className="text-xs text-[#85877F]">Verification Case · {selected.bookingRef}</span>
                <h2 className="font-editorial text-2xl text-[#282A27]">{selected.guestName}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] space-y-1 text-xs">
              <p><span className="font-semibold">Flagged Rule:</span> {selected.flaggedRule}</p>
              <p><span className="font-semibold">Document:</span> {selected.documentType} (Simulated)</p>
              <p><span className="font-semibold">Current Status:</span> {selected.status}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase text-[#85877F] mb-2.5">
                Risk Indicators
              </h3>
              <div className="space-y-2">
                {selected.indicators.map((ind) => (
                  <div
                    key={ind.label}
                    className="p-3 rounded-xl border border-[#EAE4D9] flex items-start gap-2.5 text-xs"
                  >
                    {ind.status === 'Pass' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#243C35] shrink-0" />
                    ) : ind.status === 'Warning' ? (
                      <AlertTriangle className="w-4 h-4 text-[#B58938] shrink-0" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-[#9E4747] shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold text-[#282A27]">{ind.label}</p>
                      <p className="text-[#85877F]">{ind.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#85877F] mb-1.5">
                Reviewer Notes
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add compliance or verification notes..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleAction('Approved')}
                className="py-2.5 rounded-xl bg-[#243C35] text-white text-xs font-medium hover:bg-[#2F4D44]"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => handleAction('Additional Info Required')}
                className="py-2.5 rounded-xl bg-[#EAE4D9] text-[#243C35] text-xs font-medium"
              >
                Request Info
              </button>
              <button
                type="button"
                onClick={() => handleAction('Rejected')}
                className="py-2.5 rounded-xl bg-[#9E4747] text-white text-xs font-medium inline-flex items-center justify-center gap-1"
              >
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
