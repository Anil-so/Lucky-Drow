'use client';

import { useState } from 'react';
import { INITIAL_SCHEMES } from '@/lib/demo-data';
import { SchemeCard } from '@/components/ui/SchemeCard';
import { Filter, Search, Crown } from 'lucide-react';

export default function DrawsPage() {
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchemes = INITIAL_SCHEMES.filter((scheme) => {
    const matchesSearch = scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          scheme.tier_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          scheme.prize_description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedStatus === 'ACTIVE') return matchesSearch && scheme.status === 'published';
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <Crown className="w-3.5 h-3.5" />
          Configurable Contest Tiers
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          ACTIVE PRIZE DRAWS
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted">
          Browse all current transparent schemes. Real inventory counters update dynamically with every verified order.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-crown-card border border-crown-border/80">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setSelectedStatus('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedStatus === 'ALL'
                ? 'bg-crown-gold text-crown-dark shadow-gold-sm'
                : 'bg-crown-dark text-gray-300 hover:text-white border border-crown-border'
            }`}
          >
            All Tiers (5)
          </button>
          <button
            onClick={() => setSelectedStatus('ACTIVE')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedStatus === 'ACTIVE'
                ? 'bg-crown-gold text-crown-dark shadow-gold-sm'
                : 'bg-crown-dark text-gray-300 hover:text-white border border-crown-border'
            }`}
          >
            Active Draws
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search schemes or prizes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold/80"
          />
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => (
          <SchemeCard key={scheme.id} scheme={scheme} />
        ))}
      </div>
    </div>
  );
}
