import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const AdminSettings: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useDemo();
  const [savedMsg, setSavedMsg] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      <div>
        <h1 className="font-editorial text-3xl text-[#282A27]">Settings</h1>
        <p className="text-xs text-[#85877F] mt-1">
          Configure demo rules, verification thresholds, and reset local state.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 space-y-5">
        <h2 className="font-editorial text-xl text-[#282A27]">Guest Verification &amp; Risk Rules</h2>
        <label className="flex items-center justify-between text-sm">
          <span>Auto-approve Low Risk guests (Score ≤ 30)</span>
          <input
            type="checkbox"
            checked={settings.autoApproveLowRisk}
            onChange={(e) => updateSettings({ autoApproveLowRisk: e.target.checked })}
            className="w-4 h-4 accent-[#243C35]"
          />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#85877F] mb-1">
              Medium Risk Threshold
            </label>
            <input
              type="number"
              value={settings.riskThresholdMedium}
              onChange={(e) => updateSettings({ riskThresholdMedium: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#85877F] mb-1">
              High Risk Threshold
            </label>
            <input
              type="number"
              value={settings.riskThresholdHigh}
              onChange={(e) => updateSettings({ riskThresholdHigh: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 space-y-3">
        <h2 className="font-editorial text-xl text-[#282A27]">Integration Architecture Preview</h2>
        <p className="text-xs text-[#85877F]">
          <span className="font-semibold text-[#282A27]">Payment Gateway:</span> {settings.stripeMode}
        </p>
        <p className="text-xs text-[#85877F]">
          <span className="font-semibold text-[#282A27]">Hotel Inventory:</span> {settings.hotelApiProvider}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#282A27]">Reset Demonstration Data</h3>
          <p className="text-xs text-[#85877F]">
            Restore all 12 hotels, 20 reservations, and verification cases to defaults.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#9E4747] text-[#9E4747] text-xs font-medium hover:bg-[#9E4747]/10"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset demo data
        </button>
      </div>

      {savedMsg && (
        <div className="inline-flex items-center gap-2 text-xs text-[#243C35] font-medium">
          <CheckCircle2 className="w-4 h-4" /> Demo data reset to initial state.
        </div>
      )}
    </div>
  );
};
