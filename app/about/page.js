'use client';

import { CrownIcon } from '@/components/ui/CrownLogo';
import { ShieldCheck, Award, Lock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <CrownIcon className="w-16 h-16" />
        </div>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          ABOUT LUCKY CROWN LOTTERY
        </h1>
        <p className="text-sm text-crown-gold-light italic">
          "Your Chance. Your Crown."
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-6 text-xs sm:text-sm text-crown-muted leading-relaxed">
        <h2 className="font-display font-bold text-xl text-white">Our Mission</h2>
        <p>
          Lucky Crown Lottery was engineered to establish an international-quality, highly transparent prize scheme platform in India. Built on modern database architecture, we eliminate misleading marketing practices, fake scarcity counters, and unverified winner announcements.
        </p>

        <h2 className="font-display font-bold text-xl text-white pt-4 border-t border-crown-border/50">Core Pillars of Trust</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-white font-semibold">
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <ShieldCheck className="w-6 h-6 text-crown-gold mb-2" />
            <span>100% Real Database</span>
            <p className="text-[11px] text-crown-muted font-normal mt-1">Every metric is computed directly from live PostgreSQL records.</p>
          </div>
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <Lock className="w-6 h-6 text-emerald-400 mb-2" />
            <span>Cryptographic Tickets</span>
            <p className="text-[11px] text-crown-muted font-normal mt-1">Server-side UNIQUE ticket creation prevents duplicates.</p>
          </div>
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <Award className="w-6 h-6 text-amber-400 mb-2" />
            <span>Audited Results</span>
            <p className="text-[11px] text-crown-muted font-normal mt-1">Published draw certificates locked with immutable audit logs.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
