'use client';

import { ShieldCheck, Lock, Award, CheckCircle2, QrCode, FileText } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Transparency & Compliance Protocol
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          HOW IT WORKS
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted max-w-xl mx-auto">
          Understand how Lucky Crown Lottery operates with absolute legal compliance, real-time database auditing, and cryptographic ticket generation.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 font-bold text-xl">
              01
            </div>
            <h2 className="font-display font-bold text-xl text-white">Browse & Select Entry Tiers</h2>
          </div>
          <p className="text-xs sm:text-sm text-crown-muted leading-relaxed pl-14">
            Select from 5 configurable contest tiers (₹199, ₹299, ₹399, ₹599, ₹999). Each scheme has a fixed, transparent inventory (e.g. 10,000 entries max) displayed live from our PostgreSQL database. You can add up to 10 entries per order.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 font-bold text-xl">
              02
            </div>
            <h2 className="font-display font-bold text-xl text-white">Server-Side Payment Verification</h2>
          </div>
          <p className="text-xs sm:text-sm text-crown-muted leading-relaxed pl-14">
            Orders are initialized via our abstracted PaymentProvider interface. Webhooks verify signature and idempotency on our backend before any ticket is assigned. Frontend success claims are never trusted blindly.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 font-bold text-xl">
              03
            </div>
            <h2 className="font-display font-bold text-xl text-white">Unique Ticket & Digital QR Code Generation</h2>
          </div>
          <p className="text-xs sm:text-sm text-crown-muted leading-relaxed pl-14">
            Upon verified payment, unique ticket numbers (`LC-2026-XXXXXX`) and HMAC verification codes are generated on the server and stored with PostgreSQL UNIQUE constraints. You can view or export your ticket as a 300 DPI PDF document.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-crown-card border border-crown-border/80 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 font-bold text-xl">
              04
            </div>
            <h2 className="font-display font-bold text-xl text-white">Audited Draw & Winner Announcement</h2>
          </div>
          <p className="text-xs sm:text-sm text-crown-muted leading-relaxed pl-14">
            Once draw closing date is reached, results are locked following third-party audit authorization. Normal admins cannot alter published results. Winners receive official prize dispatch or direct bank transfer.
          </p>
        </div>
      </div>
    </div>
  );
}
