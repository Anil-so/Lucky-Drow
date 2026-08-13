'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { CrownLogo } from '@/components/ui/CrownLogo';
import { ShoppingBag, User, ShieldCheck, Ticket, Award, HelpCircle, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const pathname = usePathname();
  const { user, isAdmin, logout, switchRole } = useAuth();
  const { totalEntries } = useCart();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Draws', href: '/draws' },
    { name: 'Prizes', href: '/prizes' },
    { name: 'Results', href: '/results' },
    { name: 'Winners', href: '/winners' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Verify Ticket', href: '/verify-ticket' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-crown-dark/85 border-b border-crown-border/60 transition-all duration-300">
      {/* Top Legal Notice Bar */}
      <div className="w-full bg-gradient-to-r from-amber-950/40 via-crown-dark to-amber-950/40 border-b border-crown-gold/20 py-1 px-4 text-center text-[11px] text-crown-gold-light/90 font-medium">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-crown-gold inline" />
          <span>Verified & Audited Lottery Platform • 100% Real Real-Time Inventory • Compliant Operations</span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <CrownLogo showTagline={false} />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'text-crown-gold bg-crown-gold/10 border border-crown-gold/30 shadow-gold-sm'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons: Cart, User Profile, Admin Gateway */}
        <div className="flex items-center gap-3">
          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative p-2.5 rounded-xl bg-crown-card border border-crown-border hover:border-crown-gold/50 text-gray-200 hover:text-crown-gold transition-all duration-200 flex items-center gap-2 group"
          >
            <ShoppingBag className="w-5 h-5 text-crown-gold group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline text-xs font-semibold">Cart</span>
            {totalEntries > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-crown-gold text-crown-dark font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg border border-crown-dark animate-pulse">
                {totalEntries}
              </span>
            )}
          </Link>

          {/* User Account / Admin Switch Dropdown */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-crown-card to-amber-950/30 border border-crown-gold/40 text-crown-gold-light hover:border-crown-gold transition-all duration-200"
              >
                <div className="w-7 h-7 rounded-lg bg-crown-gold/20 border border-crown-gold/50 flex items-center justify-center text-crown-gold font-bold text-xs">
                  {user.full_name?.charAt(0) || 'U'}
                </div>
                <span className="hidden sm:inline text-xs font-medium max-w-[100px] truncate">
                  {user.full_name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-crown-gold/80" />
              </button>

              {/* Dropdown Menu */}
              {profileDropdownOpen && (
                <div
                  onMouseLeave={() => setProfileDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-crown-dark/95 border border-crown-border rounded-xl shadow-2xl backdrop-blur-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2"
                >
                  <div className="px-4 py-2 border-b border-crown-border/50">
                    <p className="text-xs font-semibold text-white">{user.full_name}</p>
                    <p className="text-[10px] text-crown-muted truncate">{user.email}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[9px] uppercase px-2 py-0.5 rounded bg-crown-gold/20 text-crown-gold border border-crown-gold/40 font-bold">
                        Role: {user.role}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/account"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-200 hover:bg-crown-gold/10 hover:text-crown-gold transition-colors"
                  >
                    <User className="w-4 h-4 text-crown-gold" />
                    Account Overview
                  </Link>

                  <Link
                    href="/account/tickets"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-200 hover:bg-crown-gold/10 hover:text-crown-gold transition-colors"
                  >
                    <Ticket className="w-4 h-4 text-crown-gold" />
                    My Digital Tickets
                  </Link>

                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-amber-300 font-semibold bg-amber-950/40 hover:bg-amber-900/60 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-amber-400" />
                      Admin Control Panel
                    </Link>
                  )}

                  {/* Role Switcher for Demo Exploration */}
                  <div className="px-4 py-2 border-t border-crown-border/50">
                    <span className="text-[10px] text-crown-muted block mb-1">Demo Mode Role Switch:</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => switchRole('USER')}
                        className={`text-[9px] px-2 py-1 rounded ${
                          user.role === 'USER' ? 'bg-crown-gold text-crown-dark font-bold' : 'bg-crown-card text-gray-400'
                        }`}
                      >
                        User
                      </button>
                      <button
                        onClick={() => switchRole('ADMIN')}
                        className={`text-[9px] px-2 py-1 rounded ${
                          user.role === 'ADMIN' ? 'bg-crown-gold text-crown-dark font-bold' : 'bg-crown-card text-gray-400'
                        }`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      logout();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-400 hover:bg-red-950/30 transition-colors border-t border-crown-border/50"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-2 text-xs font-semibold text-gray-200 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-xs font-bold text-crown-dark bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 hover:brightness-110 rounded-xl shadow-gold-sm transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
