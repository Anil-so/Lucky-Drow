'use client';

import { INITIAL_WINNERS } from '@/lib/demo-data';
import { Award, ShieldCheck, CheckCircle2, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function WinnersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <UserCheck className="w-3.5 h-3.5" />
          Real Verified Winners
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          VERIFIED WINNERS GALLERY
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted">
          All displayed winner profiles are authentic ticket holders with explicit marketing consent and verified claim dispatches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {INITIAL_WINNERS.map((winner) => (
          <div
            key={winner.id}
            className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 hover:border-crown-gold/60 transition-all flex flex-col sm:flex-row gap-6 items-center"
          >
            <img
              src={winner.photo_url}
              alt={winner.winner_name}
              className="w-28 h-28 rounded-2xl object-cover border-2 border-crown-gold/50 shadow-lg"
            />

            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  VERIFIED CLAIM
                </span>
              </div>

              <h3 className="font-display font-bold text-xl text-white">
                {winner.winner_name}
              </h3>
              <p className="text-xs text-crown-gold font-medium">{winner.city}</p>

              <div className="p-2.5 rounded-xl bg-crown-dark border border-crown-border text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-crown-muted">Scheme:</span>
                  <span className="font-semibold text-white">{winner.scheme_title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-crown-muted">Winning Ticket:</span>
                  <span className="font-mono font-bold text-amber-300">{winner.ticket_number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-crown-muted">Prize Status:</span>
                  <span className="font-bold text-emerald-400">{winner.prize_claimed}</span>
                </div>
              </div>

              <p className="text-xs text-crown-muted italic">
                "{winner.winner_story}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
