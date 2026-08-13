'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, Search, QrCode, CheckCircle2, AlertCircle, Lock } from 'lucide-react';
import { CrownIcon } from '@/components/ui/CrownLogo';

function VerifyTicketForm() {
  const searchParams = useSearchParams();
  const initialNum = searchParams.get('num') || '';
  const [ticketInput, setTicketInput] = useState(initialNum);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = async (numToVerify) => {
    const target = numToVerify || ticketInput;
    if (!target.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(`/api/tickets/verify?num=${encodeURIComponent(target.trim())}`);
      const json = await res.json();

      if (json.success) {
        setResult(json.data);
      } else {
        setError(json.message || 'Ticket not found in active database');
      }
    } catch (err) {
      setError('Verification service unavailable');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialNum) {
      handleVerify(initialNum);
    }
  }, [initialNum]);

  return (
    <div className="space-y-8">
      {/* Input Box */}
      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 shadow-2xl space-y-4">
        <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
          ENTER TICKET NUMBER OR SCAN QR PAYLOAD
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-crown-gold absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="e.g. LC-2026-000001"
              value={ticketInput}
              onChange={(e) => setTicketInput(e.target.value)}
              className="w-full bg-crown-dark border border-crown-border/80 rounded-2xl pl-12 pr-4 py-3.5 font-mono text-sm sm:text-base text-yellow-200 font-bold tracking-wider placeholder-crown-muted focus:outline-none focus:border-crown-gold"
            />
          </div>

          <button
            onClick={() => handleVerify()}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs tracking-wider shadow-gold-sm hover:brightness-110 transition-all disabled:opacity-50"
          >
            <span>{loading ? 'VERIFYING...' : 'VERIFY TICKET'}</span>
          </button>
        </div>

        <p className="text-[11px] text-crown-muted flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          Public lookup guarantees data privacy. Customer identity, phone, and email are never exposed.
        </p>
      </div>

      {/* Verification Result Card */}
      {result && (
        <div className="p-8 rounded-3xl bg-gradient-to-b from-[#0d0d16] to-[#070709] border-2 border-emerald-500/60 shadow-2xl space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-crown-border/60 pb-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              <div>
                <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest block">
                  AUTHENTICITY CONFIRMED
                </span>
                <h3 className="font-display font-black text-xl text-white">
                  {result.status}
                </h3>
              </div>
            </div>
            <CrownIcon className="w-10 h-10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
              <span className="text-[9px] uppercase tracking-wider text-crown-gold font-bold block">
                ENTRY TICKET NUMBER
              </span>
              <span className="font-mono text-base font-black text-yellow-200 block mt-0.5">
                {result.ticketNumber}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                SCHEME TITLE
              </span>
              <span className="font-bold text-white block mt-0.5">
                {result.schemeTitle}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                PURCHASE TIMESTAMP
              </span>
              <span className="font-semibold text-gray-200 block mt-0.5">
                {new Date(result.purchaseDate).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
              <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                SCHEDULED DRAW DATE
              </span>
              <span className="font-semibold text-gray-200 block mt-0.5">
                {new Date(result.drawDate).toLocaleDateString('en-IN')}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-crown-dark/80 border border-crown-gold/30 text-center">
            <span className="text-[10px] text-crown-gold-light/80 font-medium">
              Cryptographic Verification Code: <strong>{result.verificationCode}</strong> • Operator Ref: <strong>{result.legalRef}</strong>
            </span>
          </div>
        </div>
      )}

      {error && (
        <div className="p-6 rounded-2xl bg-red-950/40 border border-red-800/50 text-red-300 text-xs font-semibold flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

export default function VerifyTicketPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Public Authenticity Desk
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          VERIFY DIGITAL TICKET
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted max-w-xl mx-auto">
          Verify the authenticity of any Lucky Crown entry ticket instantly using the ticket number or QR code.
        </p>
      </div>

      <Suspense fallback={<div className="text-center text-crown-muted text-xs">Loading verification portal...</div>}>
        <VerifyTicketForm />
      </Suspense>
    </div>
  );
}
