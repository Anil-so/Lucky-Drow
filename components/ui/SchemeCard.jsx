'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { CountdownTimer } from './CountdownTimer';
import { InventoryBar } from './InventoryBar';
import { ShoppingBag, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';

export function SchemeCard({ scheme }) {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(scheme, 1);
    addToast(`Added 1 entry for ${scheme.tier_name} to cart!`, 'success');
  };

  return (
    <div className="group relative rounded-2xl bg-crown-card border border-crown-border/80 hover:border-crown-gold/60 transition-all duration-300 hover:shadow-card-dark flex flex-col overflow-hidden">
      {/* Prize Image Visual Header */}
      <div className="relative h-56 w-full overflow-hidden bg-crown-dark">
        <img
          src={scheme.prize_image_url || 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80'}
          alt={scheme.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-crown-card via-crown-card/30 to-transparent" />

        {/* Tier Badge & Price Tag */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-crown-dark/90 backdrop-blur-md border border-crown-gold/40 text-crown-gold text-xs font-black uppercase tracking-wider shadow-lg">
            {scheme.tier_name || 'Tier'}
          </span>
          {scheme.is_demo && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
              DEMO
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black px-3.5 py-1.5 rounded-xl shadow-gold-sm text-sm">
          ₹{Number(scheme.entry_price).toLocaleString()}
          <span className="text-[10px] font-bold text-crown-dark/80 ml-1">/ entry</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-display font-bold text-lg text-white group-hover:text-crown-gold-light transition-colors line-clamp-1">
            {scheme.title}
          </h3>
          <p className="text-xs text-crown-muted mt-1 line-clamp-2 leading-relaxed">
            {scheme.prize_description}
          </p>
        </div>

        {/* Real Inventory Status */}
        <InventoryBar total={scheme.total_inventory} sold={scheme.sold_inventory} />

        {/* Real Countdown & Closing Date */}
        <div className="pt-2 border-t border-crown-border/50 flex items-center justify-between">
          <CountdownTimer targetDate={scheme.closing_date} label="CLOSING IN" />
          <div className="text-right">
            <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">DRAW DATE</span>
            <span className="text-xs font-semibold text-gray-200">
              {new Date(scheme.draw_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-crown-dark border border-crown-gold/40 text-crown-gold-light hover:bg-crown-gold/10 hover:border-crown-gold text-xs font-bold transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add To Cart</span>
          </button>

          <Link
            href={`/draws/${scheme.slug}`}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark hover:brightness-110 text-xs font-black transition-all shadow-gold-sm"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
