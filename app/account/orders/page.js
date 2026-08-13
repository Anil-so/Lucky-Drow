'use client';

import { ShoppingBag, CheckCircle2, FileText } from 'lucide-react';

export default function MyOrdersPage() {
  const orders = [
    {
      id: 'ord-01',
      orderNumber: 'ORD-2026-9901',
      date: '2026-08-12',
      items: 'Royal Crown Gold Draw (Tier 1) × 3 entries',
      amount: 597,
      status: 'PAID',
      paymentProvider: 'MOCK_PROVIDER',
      txnId: 'MOCK_TXN_99812',
    },
    {
      id: 'ord-02',
      orderNumber: 'ORD-2026-9902',
      date: '2026-08-10',
      items: 'Sovereign EV SUV Crown Scheme (Tier 2) × 2 entries',
      amount: 598,
      status: 'PAID',
      paymentProvider: 'MOCK_PROVIDER',
      txnId: 'MOCK_TXN_99815',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
          TRANSACTION HISTORY
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
          MY ORDERS ({orders.length})
        </h1>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-yellow-200">{order.orderNumber}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold">
                  {order.status}
                </span>
              </div>
              <p className="text-xs font-semibold text-white">{order.items}</p>
              <p className="text-[11px] text-crown-muted">
                Purchased on {order.date} • Txn ID: {order.txnId} ({order.paymentProvider})
              </p>
            </div>

            <div className="text-right font-mono font-black text-lg text-amber-300">
              ₹{order.amount.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
