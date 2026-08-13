'use client';

import { Bell, CheckCircle2, Award, Ticket } from 'lucide-react';

export default function NotificationsPage() {
  const notifications = [
    {
      id: 'n-1',
      title: 'Digital Tickets Issued',
      message: '3 entries for Royal Crown Gold Draw (LC-2026-000101 to LC-2026-000103) generated.',
      time: '2 hours ago',
      icon: Ticket,
      isRead: false,
    },
    {
      id: 'n-2',
      title: 'Order Confirmed',
      message: 'Order #ORD-2026-9901 confirmed with payment reference MOCK_TXN_99812.',
      time: '2 hours ago',
      icon: CheckCircle2,
      isRead: true,
    },
    {
      id: 'n-3',
      title: 'Official Result Published',
      message: 'Tier 1 Royal Crown Gold Draw previous draw results locked & published.',
      time: '1 day ago',
      icon: Award,
      isRead: true,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
          ACTIVITY FEED
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
          NOTIFICATIONS
        </h1>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className={`p-5 rounded-2xl border flex items-start gap-4 transition-all ${
                !n.isRead
                  ? 'bg-crown-card border-crown-gold/60 text-white'
                  : 'bg-crown-dark/80 border-crown-border text-gray-300'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">{n.title}</h3>
                  <span className="text-[10px] text-crown-muted">{n.time}</span>
                </div>
                <p className="text-xs text-crown-muted leading-relaxed">{n.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
