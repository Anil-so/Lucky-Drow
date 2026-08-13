'use client';

import Link from 'next/link';
import { Award, ShieldCheck, ArrowRight, Gift } from 'lucide-react';
import { INITIAL_SCHEMES } from '@/lib/demo-data';

export default function PrizesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" />
          High-End Luxury Showcase
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          PRIZE POOL SHOWCASE
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted">
          All prizes are 100% backed by bank guarantees and insured assets. Every winner receives physical delivery or direct bank transfers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {INITIAL_SCHEMES.map((scheme) => (
          <div
            key={scheme.id}
            className="rounded-3xl bg-crown-card border border-crown-border overflow-hidden hover:border-crown-gold/60 transition-all flex flex-col sm:flex-row group"
          >
            <div className="sm:w-1/2 h-56 sm:h-auto relative bg-crown-dark">
              <img
                src={scheme.prize_image_url}
                alt={scheme.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-crown-dark/90 text-crown-gold text-xs font-black border border-crown-gold/40">
                {scheme.tier_name}
              </div>
            </div>

            <div className="sm:w-1/2 p-6 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] text-crown-gold uppercase font-bold tracking-widest block">
                  VALUED AT ₹{Number(scheme.prize_value_inr).toLocaleString()}
                </span>
                <h3 className="font-display font-bold text-lg text-white mt-1">
                  {scheme.prize_description}
                </h3>
                <p className="text-xs text-crown-muted mt-2 line-clamp-3 leading-relaxed">
                  {scheme.description}
                </p>
              </div>

              <div className="pt-3 border-t border-crown-border/50 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-300">
                  Entry: ₹{scheme.entry_price}
                </span>
                <Link
                  href={`/draws/${scheme.slug}`}
                  className="flex items-center gap-1 text-xs font-bold text-crown-gold hover:text-white transition-colors"
                >
                  <span>Enter Draw</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
