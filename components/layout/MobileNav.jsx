'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { Home, Layers, Ticket, Award, User, ShoppingBag } from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();
  const { totalEntries } = useCart();

  const mobileNavItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Draws', href: '/draws', icon: Layers },
    { label: 'Tickets', href: '/account/tickets', icon: Ticket },
    { label: 'Results', href: '/results', icon: Award },
    { label: 'Account', href: '/account', icon: User },
  ];

  return (
    <>
      {/* Floating Cart Button on Mobile when items exist */}
      {totalEntries > 0 && (
        <div className="md:hidden fixed bottom-20 right-4 z-40 animate-bounce">
          <Link
            href="/cart"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-glow border border-crown-gold"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>CART ({totalEntries})</span>
          </Link>
        </div>
      )}

      {/* Bottom Sticky Mobile Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-crown-dark/95 backdrop-blur-2xl border-t border-crown-border/80 px-2 py-2 shadow-2xl">
        <div className="flex items-center justify-around">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all duration-200 ${
                  isActive ? 'text-crown-gold' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
                <span className={`text-[10px] font-medium mt-1 ${isActive ? 'font-bold' : ''}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
