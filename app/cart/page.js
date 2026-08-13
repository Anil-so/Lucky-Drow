'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, charges, totalAmount, totalEntries } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-crown-card border border-crown-border flex items-center justify-center text-crown-gold mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-white">
          YOUR CART IS EMPTY
        </h1>
        <p className="text-xs text-crown-muted max-w-sm mx-auto">
          Explore our active prize draw tiers and select entries to get started.
        </p>
        <Link
          href="/draws"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
        >
          <span>BROWSE ACTIVE DRAWS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-crown-border/60 pb-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
            SHOPPING CART
          </span>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            SELECTED ENTRIES ({totalEntries})
          </h1>
        </div>

        <Link
          href="/draws"
          className="flex items-center gap-1.5 text-xs font-bold text-crown-gold hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>CONTINUE SHOPPING</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Item List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => (
            <div
              key={item.schemeId}
              className="p-5 rounded-3xl bg-crown-card border border-crown-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-2xl object-cover border border-crown-border shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-crown-gold px-2 py-0.5 rounded bg-crown-gold/10 border border-crown-gold/30 inline-block">
                    {item.tierName}
                  </span>
                  <h3 className="font-bold text-sm text-white">{item.title}</h3>
                  <p className="text-xs text-crown-muted font-mono font-bold text-amber-300">
                    ₹{item.price.toLocaleString()} / entry
                  </p>
                </div>
              </div>

              {/* Quantity Controls & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-crown-border/50">
                <div className="flex items-center gap-2 p-1.5 rounded-xl bg-crown-dark border border-crown-border">
                  <button
                    onClick={() => updateQuantity(item.schemeId, item.quantity - 1)}
                    className="p-1 text-gray-400 hover:text-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-sm font-black text-white px-2">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.schemeId, item.quantity + 1)}
                    disabled={item.quantity >= (item.maxEntries || 10)}
                    className="p-1 text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right">
                  <span className="font-mono font-black text-base text-white block">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.schemeId)}
                  className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-4">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#13131c] to-[#070709] border-2 border-crown-gold/60 shadow-2xl space-y-6">
            <h2 className="font-display font-black text-lg text-white">ORDER SUMMARY</h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-300">
                <span>Total Entries:</span>
                <span className="font-bold text-white">{totalEntries} entries</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span className="font-mono font-bold text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Applicable Charges:</span>
                <span className="font-mono text-emerald-400 font-bold">₹0.00 (Zero Hidden)</span>
              </div>

              <div className="pt-3 border-t border-crown-border/60 flex justify-between text-sm font-bold text-white">
                <span>Total Amount:</span>
                <span className="font-mono text-xl font-black text-amber-300">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-glow hover:brightness-110 transition-all text-center"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
