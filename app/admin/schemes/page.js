'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { INITIAL_SCHEMES } from '@/lib/demo-data';
import { useToast } from '@/context/ToastContext';
import { Layers, Plus, Edit, Pause, Play, Archive, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function AdminSchemesPage() {
  const { addToast } = useToast();
  const [schemes, setSchemes] = useState(INITIAL_SCHEMES);
  const [isCreating, setIsCreating] = useState(false);
  const [newScheme, setNewScheme] = useState({
    title: '',
    tier_name: 'Tier 6',
    entry_price: 1499,
    total_inventory: 10000,
    prize_description: '',
    prize_value_inr: 20000000,
    legal_authorization_ref: 'LIC-IND-2026-T6',
  });

  const handleCreateScheme = (e) => {
    e.preventDefault();
    const created = {
      id: `sch-${Date.now()}`,
      title: newScheme.title,
      slug: newScheme.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tier_name: newScheme.tier_name,
      description: newScheme.prize_description,
      entry_price: Number(newScheme.entry_price),
      total_inventory: Number(newScheme.total_inventory),
      sold_inventory: 0,
      prize_description: newScheme.prize_description,
      prize_image_url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
      prize_value_inr: Number(newScheme.prize_value_inr),
      start_date: new Date().toISOString(),
      closing_date: new Date(Date.now() + 30 * 86400000).toISOString(),
      draw_date: new Date(Date.now() + 31 * 86400000).toISOString(),
      max_entries_per_order: 10,
      status: 'draft',
      legal_authorization_ref: newScheme.legal_authorization_ref,
      payment_acceptance_active: false, // Disabled by default in compliance mode
    };

    setSchemes([...schemes, created]);
    setIsCreating(false);
    addToast(`New Scheme created in DRAFT mode! Action logged in Audit Trail.`, 'success');
  };

  const toggleStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === 'published' ? 'paused' : 'published';
    setSchemes(
      schemes.map((s) => (s.id === id ? { ...s, status: nextStatus } : s))
    );
    addToast(`Scheme status updated to ${nextStatus.toUpperCase()}. Action logged in Audit Trail.`, 'info');
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-crown-border/60 pb-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
              CONTEST GOVERNANCE
            </span>
            <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
              SCHEME MANAGEMENT
            </h1>
          </div>

          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>CREATE NEW SCHEME</span>
          </button>
        </div>

        {/* Create Scheme Modal / Form */}
        {isCreating && (
          <form onSubmit={handleCreateScheme} className="p-6 rounded-3xl bg-crown-card border-2 border-crown-gold/60 space-y-4">
            <h3 className="font-display font-bold text-lg text-white">Create New Contest Scheme</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-gray-300">SCHEME TITLE *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tier 6 Royal Sovereign Jackpot"
                  value={newScheme.title}
                  onChange={(e) => setNewScheme({ ...newScheme, title: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-crown-gold"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300">ENTRY PRICE (₹) *</label>
                <input
                  type="number"
                  required
                  value={newScheme.entry_price}
                  onChange={(e) => setNewScheme({ ...newScheme, entry_price: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-crown-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-gray-300">TOTAL INVENTORY *</label>
                <input
                  type="number"
                  required
                  value={newScheme.total_inventory}
                  onChange={(e) => setNewScheme({ ...newScheme, total_inventory: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-crown-gold"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-300">LEGAL AUTHORIZATION REF *</label>
                <input
                  type="text"
                  required
                  value={newScheme.legal_authorization_ref}
                  onChange={(e) => setNewScheme({ ...newScheme, legal_authorization_ref: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-crown-gold"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-300">PRIZE DESCRIPTION *</label>
              <input
                type="text"
                required
                placeholder="e.g. ₹2,00,00,000 Pure Cash Prize"
                value={newScheme.prize_description}
                onChange={(e) => setNewScheme({ ...newScheme, prize_description: e.target.value })}
                className="w-full bg-crown-dark border border-crown-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-crown-gold"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 rounded-xl bg-crown-dark text-gray-400 text-xs font-bold"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-crown-gold text-crown-dark text-xs font-black shadow-gold-sm"
              >
                SAVE AS DRAFT SCHEME
              </button>
            </div>
          </form>
        )}

        {/* Schemes List */}
        <div className="space-y-4">
          {schemes.map((scheme) => (
            <div
              key={scheme.id}
              className="p-6 rounded-3xl bg-crown-card border border-crown-border/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-crown-gold/20 text-crown-gold border border-crown-gold/40 text-[10px] font-bold">
                    {scheme.tier_name}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      scheme.status === 'published'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40'
                        : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    {scheme.status}
                  </span>
                  <span className="text-[10px] text-crown-muted font-mono">
                    Legal Ref: {scheme.legal_authorization_ref}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white">{scheme.title}</h3>
                <p className="text-xs text-crown-muted">
                  Entry Price: ₹{scheme.entry_price} • Inventory: {scheme.sold_inventory.toLocaleString()} / {scheme.total_inventory.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleStatus(scheme.id, scheme.status)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-crown-dark border border-crown-border text-gray-200 hover:text-crown-gold text-xs font-bold transition-all"
                >
                  {scheme.status === 'published' ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                  <span>{scheme.status === 'published' ? 'Pause Scheme' : 'Publish Scheme'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
