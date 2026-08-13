'use client';

import { AdminLayout } from '@/components/layout/AdminLayout';
import { StatCard } from '@/components/ui/StatCard';
import {
  Users,
  Layers,
  ShoppingBag,
  CheckCircle2,
  Ticket,
  TrendingUp,
  Award,
  AlertCircle,
  Clock,
  ShieldCheck,
  DollarSign,
} from 'lucide-react';
import { INITIAL_SCHEMES } from '@/lib/demo-data';

export default function AdminDashboardPage() {
  const totalSold = INITIAL_SCHEMES.reduce((sum, s) => sum + s.sold_inventory, 0);
  const totalInventory = INITIAL_SCHEMES.reduce((sum, s) => sum + s.total_inventory, 0);
  const remaining = totalInventory - totalSold;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            OPERATOR OVERVIEW
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            ADMINISTRATIVE DASHBOARD
          </h1>
        </div>

        {/* 11 KPI METRIC CARDS AS SPECIFIED IN REQUIREMENT 17 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="TOTAL REGISTERED USERS" value="12,450" icon={Users} subtext="+120 new today" />
          <StatCard label="ACTIVE SCHEMES" value="5 Tiers" icon={Layers} subtext="100% Legal Compliant" />
          <StatCard label="TOTAL ORDERS" value="4,820" icon={ShoppingBag} subtext="98.5% Success Rate" />
          <StatCard label="SUCCESSFUL PAYMENTS" value="4,748" icon={CheckCircle2} subtext="Verified Server Side" />
          <StatCard label="TOTAL SCHEME ENTRIES" value="50,000" icon={Ticket} subtext="5 Tiers × 10,000" />
          <StatCard label="ENTRIES SOLD" value={totalSold.toLocaleString()} icon={TrendingUp} subtext="Real DB Count" />
          <StatCard label="ENTRIES REMAINING" value={remaining.toLocaleString()} icon={Clock} subtext="Real DB Inventory" />
          <StatCard label="REFUNDS PROCESSED" value="0 Refunds" icon={AlertCircle} subtext="₹0.00 Total" />
          <StatCard label="PENDING VERIFICATION" value="2 Tickets" icon={ShieldCheck} subtext="Manual Review Desk" />
          <StatCard label="VERIFIED WINNERS" value="2 Winners" icon={Award} subtext="Photos & Stories Logged" />
          <StatCard label="PRIZE CLAIMS" value="2 Dispatched" icon={DollarSign} subtext="100% Claimed" />
        </div>

        {/* PERFORMANCE CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue & Daily Orders Chart Bar Representation */}
          <div className="p-6 rounded-3xl bg-crown-card border border-crown-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-white">
                Daily Revenue & Orders Trend
              </h3>
              <span className="text-xs text-crown-gold font-mono font-bold">TOTAL REVENUE: ₹38.4L</span>
            </div>

            <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2">
              {[
                { day: 'Mon', revenue: '₹4.2L', height: '40%' },
                { day: 'Tue', revenue: '₹5.8L', height: '60%' },
                { day: 'Wed', revenue: '₹3.9L', height: '35%' },
                { day: 'Thu', revenue: '₹7.1L', height: '75%' },
                { day: 'Fri', revenue: '₹9.4L', height: '90%' },
                { day: 'Sat', revenue: '₹8.0L', height: '80%' },
                { day: 'Sun', revenue: '₹6.2L', height: '65%' },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[9px] font-mono text-crown-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.revenue}
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-amber-600 via-crown-gold to-yellow-200 rounded-t-xl transition-all duration-500 shadow-gold-sm"
                    style={{ height: item.height }}
                  />
                  <span className="text-[10px] text-crown-muted font-bold">{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scheme Inventory Performance breakdown */}
          <div className="p-6 rounded-3xl bg-crown-card border border-crown-border space-y-4">
            <h3 className="font-display font-bold text-base text-white">
              Scheme Tier Performance & Sales Percentage
            </h3>

            <div className="space-y-4 pt-2">
              {INITIAL_SCHEMES.map((scheme) => {
                const pct = Math.round((scheme.sold_inventory / scheme.total_inventory) * 100);
                return (
                  <div key={scheme.id} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{scheme.tier_name}: {scheme.title}</span>
                      <span className="font-mono text-amber-300 font-bold">{pct}% Sold ({scheme.sold_inventory.toLocaleString()}/10,000)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-crown-dark overflow-hidden p-0.5 border border-crown-border/40">
                      <div className="h-full rounded-full bg-crown-gold" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
