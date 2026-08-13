'use client';

import { AdminLayout } from '@/components/layout/AdminLayout';
import { Award, Plus, CheckCircle2 } from 'lucide-react';
import { INITIAL_SCHEMES } from '@/lib/demo-data';

export default function AdminPrizesPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            ASSET GOVERNANCE
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            PRIZE MANAGEMENT
          </h1>
        </div>

        <div className="space-y-4">
          {INITIAL_SCHEMES.map((scheme) => (
            <div key={scheme.id} className="p-6 rounded-3xl bg-crown-card border border-crown-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={scheme.prize_image_url} alt={scheme.title} className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <span className="text-[10px] text-crown-gold font-bold uppercase">{scheme.tier_name} PRIZE</span>
                  <h3 className="font-bold text-white text-base">{scheme.prize_description}</h3>
                  <p className="text-xs text-crown-muted font-mono">Valued at ₹{Number(scheme.prize_value_inr).toLocaleString()}</p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-xs font-bold uppercase">
                ACTIVE & INSURED
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
