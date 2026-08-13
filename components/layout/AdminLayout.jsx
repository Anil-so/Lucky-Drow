'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { CrownLogo } from '@/components/ui/CrownLogo';
import {
  LayoutDashboard,
  Layers,
  Award,
  ShoppingBag,
  Users,
  CheckSquare,
  ShieldAlert,
  Settings,
  HelpCircle,
  ArrowLeft,
} from 'lucide-react';

export function AdminLayout({ children }) {
  const pathname = usePathname();
  const { user, isAdmin } = useAuth();

  const adminNav = [
    { label: 'Overview Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Scheme Management', href: '/admin/schemes', icon: Layers },
    { label: 'Prize Management', href: '/admin/prizes', icon: Award },
    { label: 'Orders & Payments', href: '/admin/orders', icon: ShoppingBag },
    { label: 'User Directory', href: '/admin/users', icon: Users },
    { label: 'Audited Results', href: '/admin/results', icon: CheckSquare },
    { label: 'Governance Audit Logs', href: '/admin/audit-logs', icon: ShieldAlert },
    { label: 'Compliance & Settings', href: '/admin/settings', icon: Settings },
  ];

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="p-4 rounded-full bg-red-950/60 border border-red-500/40 text-red-400 w-fit mx-auto">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h1 className="font-display font-black text-2xl text-white">ADMIN ACCESS REQUIRED</h1>
        <p className="text-xs text-crown-muted">
          Your current session role is <strong>{user?.role || 'USER'}</strong>. Please switch to Admin role via the top header profile dropdown to access governance features.
        </p>
        <Link href="/" className="inline-block px-6 py-3 rounded-xl bg-crown-gold text-crown-dark font-bold text-xs">
          RETURN TO HOMEPAGE
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col md:flex-row">
      {/* Admin Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-crown-dark border-r border-crown-border p-6 flex flex-col justify-between space-y-8 shrink-0">
        <div className="space-y-6">
          <CrownLogo showTagline={false} />

          <div className="px-3 py-2 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>OPERATOR CONTROL</span>
          </div>

          <nav className="space-y-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-crown-gold text-crown-dark shadow-gold-sm'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-crown-border/50">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-crown-gold font-bold hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Exit Admin & View Main Site</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Body Content */}
      <main className="flex-1 p-6 sm:p-10 overflow-x-hidden">{children}</main>
    </div>
  );
}
