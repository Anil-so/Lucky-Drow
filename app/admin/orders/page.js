'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ShoppingBag, Search, CheckCircle2 } from 'lucide-react';

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');

  const orders = [
    {
      id: 'ord-101',
      orderNumber: 'ORD-2026-9901',
      user: 'Vikram Aditya (vikram@example.com)',
      amount: 597,
      status: 'PAID',
      txnId: 'MOCK_TXN_99812',
      entries: 3,
      date: '2026-08-12 14:30',
    },
    {
      id: 'ord-102',
      orderNumber: 'ORD-2026-9902',
      user: 'Rajesh Sharma (rajesh@example.com)',
      amount: 299,
      status: 'PAID',
      txnId: 'MOCK_TXN_99815',
      entries: 1,
      date: '2026-08-12 11:15',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            TRANSACTION MONITORING
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            ORDER & PAYMENT RECORDS
          </h1>
        </div>

        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="p-6 rounded-3xl bg-crown-card border border-crown-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-yellow-200">{o.orderNumber}</span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold">
                    {o.status}
                  </span>
                </div>
                <p className="text-xs font-semibold text-white mt-1">{o.user}</p>
                <p className="text-[11px] text-crown-muted">{o.entries} entries allocated • Txn: {o.txnId} ({o.date})</p>
              </div>

              <div className="font-mono font-black text-lg text-amber-300">
                ₹{o.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
