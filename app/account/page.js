'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Ticket, ShoppingBag, Bell, MessageSquare, User, Crown, ArrowRight } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';

export default function AccountOverviewPage() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* User Greeting Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-crown-card via-[#12121b] to-crown-card border border-crown-gold/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold text-crown-gold tracking-widest">
              USER DASHBOARD
            </span>
            {isAdmin && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
                ADMIN ACCESS
              </span>
            )}
          </div>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white">
            WELCOME BACK, {user?.full_name?.toUpperCase() || 'VALUED MEMBER'}
          </h1>
          <p className="text-xs text-crown-muted">{user?.email} • Member ID: {user?.id || 'USR-2026-99'}</p>
        </div>

        {isAdmin && (
          <Link
            href="/admin"
            className="px-5 py-3 rounded-2xl bg-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all flex items-center gap-2"
          >
            <Crown className="w-4 h-4" />
            <span>OPEN ADMIN CONTROL PANEL</span>
          </Link>
        )}
      </div>

      {/* Account KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="TOTAL TICKETS" value="3 Entries" icon={Ticket} subtext="Active in 2 Draws" />
        <StatCard label="COMPLETED ORDERS" value="2 Orders" icon={ShoppingBag} subtext="₹1,197 Total Value" />
        <StatCard label="NOTIFICATIONS" value="3 New" icon={Bell} subtext="Draw updates & alerts" />
        <StatCard label="SUPPORT TICKETS" value="0 Open" icon={MessageSquare} subtext="1 Resolved" />
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/account/tickets"
          className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 hover:border-crown-gold transition-all group space-y-4"
        >
          <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 w-fit">
            <Ticket className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white group-hover:text-crown-gold transition-colors">
              My Digital Tickets
            </h3>
            <p className="text-xs text-crown-muted mt-1">
              View entry numbers, QR codes, verification status & export downloadable PDFs.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-crown-gold">
            <span>View Tickets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>

        <Link
          href="/account/orders"
          className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 hover:border-crown-gold transition-all group space-y-4"
        >
          <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 w-fit">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white group-hover:text-crown-gold transition-colors">
              Order History
            </h3>
            <p className="text-xs text-crown-muted mt-1">
              Review transaction reference IDs, itemized breakdowns & payment statuses.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-crown-gold">
            <span>View Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>

        <Link
          href="/account/profile"
          className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 hover:border-crown-gold transition-all group space-y-4"
        >
          <div className="p-3 rounded-2xl bg-crown-gold/10 text-crown-gold border border-crown-gold/30 w-fit">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white group-hover:text-crown-gold transition-colors">
              Profile Settings
            </h3>
            <p className="text-xs text-crown-muted mt-1">
              Manage personal details, contact information, and security preferences.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-crown-gold">
            <span>Manage Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </Link>
      </div>
    </div>
  );
}
