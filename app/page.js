'use client';

import Link from 'next/link';
import { INITIAL_SCHEMES } from '@/lib/demo-data';
import { SchemeCard } from '@/components/ui/SchemeCard';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { InventoryBar } from '@/components/ui/InventoryBar';
import { CrownIcon } from '@/components/ui/CrownLogo';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { ShieldCheck, Award, Lock, ArrowRight, Sparkles, ShoppingBag, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const featuredScheme = INITIAL_SCHEMES[0]; // Tier 1 Gold Draw
  const otherSchemes = INITIAL_SCHEMES;

  const handleHeroBuy = () => {
    addToCart(featuredScheme, 1);
    addToast(`Added 1 entry for ${featuredScheme.tier_name} to cart!`, 'success');
  };

  return (
    <div className="space-y-16 pb-12">
      {/* HERO SECTION */}
      <section className="relative w-full pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-crown-radial pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Text Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crown-dark border border-crown-gold/40 text-crown-gold text-xs font-bold uppercase tracking-wider shadow-gold-sm">
              <Sparkles className="w-4 h-4 text-crown-gold" />
              <span>Official Audited Luxury Prize Schemes</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none">
                LUCKY CROWN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500">
                  LOTTERY
                </span>
              </h1>
              <p className="font-display font-light text-xl sm:text-2xl text-crown-gold-light italic tracking-wide">
                "Your Chance. Your Crown."
              </p>
            </div>

            <p className="text-sm sm:text-base text-crown-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              India’s premier luxury contest platform built on 100% real database integrity, cryptographic digital tickets, and audited draw result certificates. No fake timers, no hidden random logic.
            </p>

            {/* Value Props Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs font-medium text-gray-300">
              <div className="flex items-center gap-1.5 bg-crown-card px-3 py-1.5 rounded-lg border border-crown-border">
                <CheckCircle2 className="w-4 h-4 text-crown-gold" />
                <span>Real Inventory</span>
              </div>
              <div className="flex items-center gap-1.5 bg-crown-card px-3 py-1.5 rounded-lg border border-crown-border">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Public Ticket Verification</span>
              </div>
              <div className="flex items-center gap-1.5 bg-crown-card px-3 py-1.5 rounded-lg border border-crown-border">
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Cryptographic Server Allocation</span>
              </div>
            </div>
          </div>

          {/* Right Hero Featured Scheme Banner */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#161622] to-[#0a0a0e] border-2 border-crown-gold/60 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-crown-gold/20 text-crown-gold text-xs font-black uppercase tracking-wider border border-crown-gold/40">
                  FEATURED UPCOMING SCHEME
                </span>
                <span className="font-mono font-black text-xl text-amber-300">
                  ₹{Number(featuredScheme.entry_price).toLocaleString()}
                </span>
              </div>

              {/* Prize Visual */}
              <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-crown-border">
                <img
                  src={featuredScheme.prize_image_url}
                  alt={featuredScheme.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crown-dark via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-bold text-base text-white line-clamp-1">
                    {featuredScheme.prize_description}
                  </h3>
                </div>
              </div>

              {/* Real Inventory Progress */}
              <InventoryBar total={featuredScheme.total_inventory} sold={featuredScheme.sold_inventory} />

              {/* Real Countdown */}
              <div className="p-3.5 rounded-2xl bg-crown-dark border border-crown-border flex items-center justify-between">
                <CountdownTimer targetDate={featuredScheme.closing_date} label="CLOSING IN" />
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-wider text-crown-muted font-bold block">
                    DRAW DATE
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {new Date(featuredScheme.draw_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  href={`/draws/${featuredScheme.slug}`}
                  className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-crown-card border border-crown-gold/50 text-crown-gold-light hover:bg-crown-gold/10 text-xs font-bold transition-all text-center"
                >
                  VIEW DRAW
                </Link>
                <button
                  onClick={handleHeroBuy}
                  className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark hover:brightness-110 text-xs font-black transition-all shadow-gold-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  BUY ENTRY
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DRAWS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-crown-border/60 pb-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
              AVAILABLE SCHEMES
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
              FEATURED DRAWS
            </h2>
          </div>

          <Link
            href="/draws"
            className="flex items-center gap-1.5 text-xs font-bold text-crown-gold-light hover:text-crown-gold transition-colors"
          >
            <span>View All Schemes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS SUMMARY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-crown-card to-[#070709] border border-crown-border/80 text-center space-y-8">
          <div className="max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-crown-gold">
              TRANSPARENCY PROCESS
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
              HOW LUCKY CROWN WORKS
            </h2>
            <p className="text-xs text-crown-muted">
              Three transparent steps guaranteed by database constraints and audited result certificates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-2xl bg-crown-dark/80 border border-crown-border/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h3 className="font-bold text-white text-base">Select & Add Entries</h3>
              <p className="text-xs text-crown-muted leading-relaxed">
                Choose your desired scheme tier (₹199 to ₹999). Select up to 10 entries per order. Real inventory is dynamically updated.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-crown-dark/80 border border-crown-border/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h3 className="font-bold text-white text-base">Server Ticket Generation</h3>
              <p className="text-xs text-crown-muted leading-relaxed">
                Upon server payment verification, unique entry numbers (`LC-2026-XXXXXX`) and digital QR codes are issued to your account.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-crown-dark/80 border border-crown-border/60 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold flex items-center justify-center font-bold text-lg">
                3
              </div>
              <h3 className="font-bold text-white text-base">Audited Draw & Verification</h3>
              <p className="text-xs text-crown-muted leading-relaxed">
                Draw results are locked and published with official certificates. Verify any ticket authenticity instantly on our public portal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
