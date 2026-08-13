'use client';

import Link from 'next/link';
import { MessageSquare, Plus, CheckCircle2 } from 'lucide-react';

export default function SupportTicketsPage() {
  const tickets = [
    {
      id: 'st-01',
      ticketNumber: 'ST-2026-981',
      subject: 'Digital Ticket QR Scan Verification',
      status: 'RESOLVED',
      date: '2026-08-11',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-crown-border/60 pb-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            HELP DESK
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            MY SUPPORT TICKETS
          </h1>
        </div>

        <Link
          href="/contact"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>NEW SUPPORT INQUIRY</span>
        </Link>
      </div>

      <div className="space-y-4">
        {tickets.map((t) => (
          <div key={t.id} className="p-6 rounded-2xl bg-crown-card border border-crown-border flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-crown-gold">{t.ticketNumber}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold">
                  {t.status}
                </span>
              </div>
              <h3 className="font-bold text-sm text-white mt-1">{t.subject}</h3>
              <span className="text-[10px] text-crown-muted">Created on {t.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
