'use client';

import { INITIAL_RESULTS } from '@/lib/demo-data';
import { Award, ShieldCheck, FileText, CheckCircle2, Lock } from 'lucide-react';
import Link from 'next/link';

export default function ResultsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Official Audited Draw Certificates
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          VERIFIED DRAW RESULTS
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted">
          All published results are locked and immutable. Independent certified audit logs prevent unauthorized modifications.
        </p>
      </div>

      <div className="space-y-4">
        {INITIAL_RESULTS.map((res) => (
          <div
            key={res.id}
            className="p-6 rounded-2xl bg-crown-card border border-crown-border/80 hover:border-crown-gold/50 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  PUBLISHED & LOCKED
                </span>
                <span className="text-xs text-crown-muted">
                  Draw Date: {new Date(res.published_at).toLocaleDateString('en-IN')}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white">
                {res.scheme_title}
              </h3>

              <p className="text-xs text-crown-muted leading-relaxed">
                {res.audit_notes}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-crown-border/50">
              <div className="p-3 rounded-xl bg-crown-dark border border-crown-gold/40 text-center min-w-[160px]">
                <span className="text-[9px] uppercase tracking-widest text-crown-gold font-bold block">
                  WINNING TICKET
                </span>
                <span className="font-mono text-lg font-black text-yellow-200">
                  {res.winning_ticket_number}
                </span>
              </div>

              <Link
                href={`/verify-ticket?num=${res.winning_ticket_number}`}
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-crown-dark hover:bg-crown-gold/10 border border-crown-border hover:border-crown-gold text-crown-gold-light text-xs font-bold transition-all"
              >
                <FileText className="w-4 h-4 text-crown-gold" />
                <span>Verify Ticket</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
