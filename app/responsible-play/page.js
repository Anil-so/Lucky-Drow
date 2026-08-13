'use client';

import { ShieldCheck, HeartHandshake, AlertTriangle } from 'lucide-react';

export default function ResponsiblePlayPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <HeartHandshake className="w-3.5 h-3.5" />
          Player Welfare & Protection
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          RESPONSIBLE PARTICIPATION
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted max-w-xl mx-auto">
          Lucky Crown Lottery is committed to providing a safe, entertainment-focused platform with built-in spending protections.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-6 text-xs sm:text-sm text-crown-muted leading-relaxed">
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-amber-200">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <p>
            Entry into prize draws should strictly be viewed as entertainment. Never spend money allocated for essential household needs, rent, or utilities.
          </p>
        </div>

        <h2 className="font-bold text-white text-base">Built-in Safeguards</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Maximum Order Limits:</strong> Strict limit of 10 entries per order per user.</li>
          <li><strong>Age Gate Protection:</strong> Strict 18+ verification upon account registration.</li>
          <li><strong>Self-Exclusion Options:</strong> Users can request account cooling-off or permanent self-exclusion by contacting support.</li>
        </ul>
      </div>
    </div>
  );
}
