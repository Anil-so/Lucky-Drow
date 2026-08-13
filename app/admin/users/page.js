'use client';

import { AdminLayout } from '@/components/layout/AdminLayout';
import { Users, ShieldCheck } from 'lucide-react';

export default function AdminUsersPage() {
  const usersList = [
    {
      id: 'usr-01',
      name: 'Vikram Aditya',
      email: 'vikram@example.com',
      mobile: '+91 98765 43210',
      role: 'USER',
      registered: '2026-08-01',
      ordersCount: 2,
    },
    {
      id: 'usr-02',
      name: 'Admin Controller',
      email: 'admin@luckycrown.in',
      mobile: '+91 99999 88888',
      role: 'ADMIN',
      registered: '2026-07-15',
      ordersCount: 0,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            USER DIRECTORY
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            REGISTERED USERS & RBAC
          </h1>
        </div>

        <div className="space-y-4">
          {usersList.map((u) => (
            <div key={u.id} className="p-6 rounded-3xl bg-crown-card border border-crown-border flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-base">{u.name}</h3>
                  <span className="px-2 py-0.5 rounded bg-crown-gold/20 text-crown-gold text-[10px] font-bold">
                    {u.role}
                  </span>
                </div>
                <p className="text-xs text-crown-muted">{u.email} • {u.mobile}</p>
                <p className="text-[10px] text-crown-muted">Joined: {u.registered} • Total Orders: {u.ordersCount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
