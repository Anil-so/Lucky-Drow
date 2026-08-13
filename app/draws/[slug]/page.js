'use client';

import { useState, use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import { INITIAL_SCHEMES } from '@/lib/demo-data';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { InventoryBar } from '@/components/ui/InventoryBar';
import { CrownIcon } from '@/components/ui/CrownLogo';
import { ShoppingBag, ArrowRight, ShieldCheck, Award, Info, Plus, Minus, CheckCircle2 } from 'lucide-react';

export default function DrawDetailPage({ params }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const scheme = INITIAL_SCHEMES.find((s) => s.slug === unwrappedParams.slug) || INITIAL_SCHEMES[0];

  const maxAllowed = scheme.max_entries_per_order || 10;

  const handleIncrement = () => {
    if (quantity < maxAllowed) setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const subtotal = Number(scheme.entry_price) * quantity;

  const handleAddToCart = () => {
    addToCart(scheme, quantity);
    addToast(`Added ${quantity} entry(ies) for ${scheme.tier_name} to cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(scheme, quantity);
    router.push('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center gap-2 text-xs text-crown-muted">
        <a href="/" className="hover:text-crown-gold">Home</a>
        <span>/</span>
        <a href="/draws" className="hover:text-crown-gold">Draws</a>
        <span>/</span>
        <span className="text-white font-semibold line-clamp-1">{scheme.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Prize Visual & Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative h-80 sm:h-96 w-full rounded-3xl overflow-hidden border-2 border-crown-gold/60 shadow-2xl bg-crown-dark">
            <img
              src={scheme.prize_image_url}
              alt={scheme.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-crown-dark via-transparent to-transparent" />
            <div className="absolute top-4 left-4 bg-crown-dark/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-crown-gold/40 text-crown-gold text-xs font-black uppercase">
              {scheme.tier_name}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs uppercase font-bold text-crown-gold-light tracking-wider">PRIZE POOL VALUE</span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                ₹{Number(scheme.prize_value_inr).toLocaleString()}
              </h2>
            </div>
          </div>

          {/* Detailed Specifications */}
          <div className="p-6 rounded-2xl bg-crown-card border border-crown-border space-y-4">
            <h3 className="font-display font-bold text-lg text-white">Scheme Overview & Description</h3>
            <p className="text-xs sm:text-sm text-crown-muted leading-relaxed">
              {scheme.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-crown-border/50 text-xs">
              <div className="p-3 rounded-xl bg-crown-dark border border-crown-border">
                <span className="text-[10px] text-crown-muted uppercase font-bold block">ELIGIBILITY</span>
                <span className="font-semibold text-white">Indian Residents Aged 18+</span>
              </div>
              <div className="p-3 rounded-xl bg-crown-dark border border-crown-border">
                <span className="text-[10px] text-crown-muted uppercase font-bold block">WINNER DETERMINATION</span>
                <span className="font-semibold text-white">Audited Certified Draw Mechanism</span>
              </div>
              <div className="p-3 rounded-xl bg-crown-dark border border-crown-border">
                <span className="text-[10px] text-crown-muted uppercase font-bold block">LEGAL AUTHORIZATION</span>
                <span className="font-semibold text-amber-300">{scheme.legal_authorization_ref}</span>
              </div>
              <div className="p-3 rounded-xl bg-crown-dark border border-crown-border">
                <span className="text-[10px] text-crown-muted uppercase font-bold block">MAX ENTRIES PER ORDER</span>
                <span className="font-semibold text-white">10 Entries Maximum</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Order Box & Real Inventory */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#13131c] to-[#070709] border-2 border-crown-gold/60 shadow-2xl space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">OFFICIAL CONTEST ENTRY</span>
              <h1 className="font-display font-black text-2xl text-white mt-1">
                {scheme.title}
              </h1>
              <p className="text-xs text-crown-muted mt-1">{scheme.prize_description}</p>
            </div>

            {/* Entry Price & Real Inventory */}
            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-crown-muted font-medium">Price per Entry:</span>
                <span className="font-mono text-xl font-black text-amber-300">
                  ₹{Number(scheme.entry_price).toLocaleString()}
                </span>
              </div>
              <InventoryBar total={scheme.total_inventory} sold={scheme.sold_inventory} />
            </div>

            {/* Real Countdown */}
            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-border flex items-center justify-between">
              <CountdownTimer targetDate={scheme.closing_date} label="CLOSING IN" />
              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">DRAW DATE</span>
                <span className="text-xs font-semibold text-white">
                  {new Date(scheme.draw_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 flex items-center justify-between">
                <span>SELECT QUANTITY (MAX 10)</span>
                <span className="text-[10px] text-crown-gold font-normal">Max 10 per order</span>
              </label>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-crown-dark border border-crown-border">
                <button
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-xl bg-crown-card border border-crown-border flex items-center justify-center text-white hover:border-crown-gold disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="font-mono text-xl font-black text-white px-4">
                  {quantity}
                </span>

                <button
                  onClick={handleIncrement}
                  disabled={quantity >= maxAllowed}
                  className="w-10 h-10 rounded-xl bg-crown-card border border-crown-border flex items-center justify-center text-white hover:border-crown-gold disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Order Summary */}
            <div className="p-4 rounded-2xl bg-crown-dark/90 border border-crown-gold/40 space-y-2 text-xs">
              <div className="flex justify-between text-gray-300">
                <span>Quantity:</span>
                <span className="font-bold text-white">{quantity} entries</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Price per entry:</span>
                <span>₹{Number(scheme.entry_price).toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-crown-border flex justify-between text-sm font-bold text-white">
                <span>Subtotal:</span>
                <span className="font-mono text-base text-amber-300">₹{subtotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleBuyNow}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-sm shadow-gold-glow hover:brightness-110 transition-all"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-crown-card border border-crown-gold/60 text-crown-gold-light hover:bg-crown-gold/10 font-bold text-xs transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO CART</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
