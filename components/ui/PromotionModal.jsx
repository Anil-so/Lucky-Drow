'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CrownIcon } from './CrownLogo';
import { X, Tag, Sparkles, ArrowRight } from 'lucide-react';
import { INITIAL_PROMOTIONS } from '@/lib/demo-data';

export function PromotionModal() {
  const [activePromo, setActivePromo] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has dismissed promo during this session
    const dismissed = sessionStorage.getItem('lucky_crown_promo_dismissed');
    if (dismissed) return;

    // Fetch active promotion from real DB / active initial promo store
    const promo = INITIAL_PROMOTIONS.find((p) => p.is_active);
    if (promo) {
      setActivePromo(promo);
      // Small delay before presenting popup gracefully
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('lucky_crown_promo_dismissed', 'true');
  };

  if (!isOpen || !activePromo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#13131c] to-[#070709] border-2 border-crown-gold/60 rounded-3xl p-6 sm:p-8 shadow-2xl text-center overflow-hidden">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-crown-dark/80 text-gray-400 hover:text-white border border-crown-border transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Decorative Crown Glow */}
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-2xl bg-crown-gold/10 border border-crown-gold/40 text-crown-gold shadow-gold-sm">
            <CrownIcon className="w-12 h-12" />
          </div>
        </div>

        {/* Real Promo Title & Offer */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          LUCKY CROWN SPECIAL OFFER
        </span>

        <h3 className="font-display font-black text-xl sm:text-2xl text-white mt-1">
          {activePromo.title}
        </h3>

        <p className="text-xs text-crown-muted mt-2 leading-relaxed px-2">
          {activePromo.banner_text}
        </p>

        {/* Promo Code Box */}
        <div className="my-6 p-4 rounded-2xl bg-crown-dark border border-dashed border-crown-gold/60 flex items-center justify-between">
          <div className="text-left">
            <span className="text-[9px] uppercase tracking-widest text-crown-muted font-bold block">
              COUPON CODE
            </span>
            <span className="font-mono text-lg font-black text-crown-gold tracking-widest">
              {activePromo.code}
            </span>
          </div>

          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-500/40">
            FLAT ₹{activePromo.discount_value} OFF
          </span>
        </div>

        {/* Action Button */}
        <Link
          href="/draws"
          onClick={handleClose}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-sm shadow-gold-glow hover:brightness-110 transition-all"
        >
          <span>CLAIM OFFER & BROWSE DRAWS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
