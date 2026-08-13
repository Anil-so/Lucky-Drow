'use client';

import { useAuth } from '@/context/AuthContext';
import { User, Mail, Phone, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
          PROFILE SETTINGS
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
          MY PROFILE & SECURITY
        </h1>
      </div>

      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 space-y-6">
        <div className="flex items-center gap-4 border-b border-crown-border/60 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-crown-gold/20 border border-crown-gold/50 flex items-center justify-center text-crown-gold font-bold text-2xl">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="font-bold text-xl text-white">{user?.full_name}</h2>
            <p className="text-xs text-crown-muted">{user?.email}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded bg-crown-gold/20 text-crown-gold border border-crown-gold/40 text-[10px] font-bold">
              ROLE: {user?.role || 'USER'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <span className="text-[10px] text-crown-muted uppercase font-bold block">FULL NAME</span>
            <span className="font-semibold text-white mt-0.5 block">{user?.full_name}</span>
          </div>
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <span className="text-[10px] text-crown-muted uppercase font-bold block">EMAIL ADDRESS</span>
            <span className="font-semibold text-white mt-0.5 block">{user?.email}</span>
          </div>
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <span className="text-[10px] text-crown-muted uppercase font-bold block">MOBILE NUMBER</span>
            <span className="font-semibold text-white mt-0.5 block">{user?.mobile || '+91 98765 43210'}</span>
          </div>
          <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border">
            <span className="text-[10px] text-crown-muted uppercase font-bold block">ACCOUNT STATUS</span>
            <span className="font-bold text-emerald-400 mt-0.5 block">VERIFIED (18+)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
