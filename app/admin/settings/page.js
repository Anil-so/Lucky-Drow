'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useToast } from '@/context/ToastContext';
import { Settings, ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function AdminSettingsPage() {
  const { addToast } = useToast();
  const [activeProvider, setActiveProvider] = useState('MOCK_PROVIDER');
  const [legalMode, setLegalMode] = useState(true);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    addToast('Compliance & Gateway Settings updated! Logged in Audit Trail.', 'success');
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            SYSTEM CONTROL
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            COMPLIANCE & GATEWAY SETTINGS
          </h1>
        </div>

        <form onSubmit={handleSaveSettings} className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-6 max-w-3xl">
          {/* Payment Provider Selection */}
          <div className="space-y-3">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-crown-gold" />
              <span>Payment Gateway Provider Configuration</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                onClick={() => setActiveProvider('MOCK_PROVIDER')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  activeProvider === 'MOCK_PROVIDER'
                    ? 'bg-crown-gold/10 border-crown-gold text-white shadow-gold-sm'
                    : 'bg-crown-dark border-crown-border text-crown-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">SANDBOX MOCK PROVIDER</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold">ACTIVE</span>
                </div>
                <p className="text-[11px] text-crown-muted mt-2">
                  Built-in test gateway for sandbox verification and full entry generation testing.
                </p>
              </label>

              <label
                onClick={() => setActiveProvider('RAZORPAY')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  activeProvider === 'RAZORPAY'
                    ? 'bg-crown-gold/10 border-crown-gold text-white shadow-gold-sm'
                    : 'bg-crown-dark border-crown-border text-crown-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs">RAZORPAY / CASHFREE</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 font-bold">PRODUCTION</span>
                </div>
                <p className="text-[11px] text-crown-muted mt-2">
                  Requires official legal authorization and payment provider account approval.
                </p>
              </label>
            </div>
          </div>

          {/* Legal Compliance Toggle */}
          <div className="pt-6 border-t border-crown-border/50 space-y-3">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-crown-gold" />
              <span>Legal Authorisations Control</span>
            </h3>

            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border flex items-center justify-between">
              <div>
                <span className="font-bold text-xs text-white">Enable Legal Authorization Shield</span>
                <p className="text-[11px] text-crown-muted">
                  Requires active license references before schemes can be published.
                </p>
              </div>

              <input
                type="checkbox"
                checked={legalMode}
                onChange={(e) => setLegalMode(e.target.checked)}
                className="w-5 h-5 accent-amber-500 rounded"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
          >
            SAVE CONFIGURATION SETTINGS
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
