'use client';

import { useState, useEffect } from 'react';
import { DigitalTicket } from '@/components/ui/DigitalTicket';
import { Search, Filter, Ticket } from 'lucide-react';
import { generateTicketNumber, generateVerificationCode, generateQRPayload } from '@/lib/ticket-generator';
import { INITIAL_SCHEMES } from '@/lib/demo-data';

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Load generated user tickets from localStorage or populate initial sample digital tickets
    const cached = localStorage.getItem('lucky_crown_user_tickets');
    if (cached) {
      try {
        setTickets(JSON.parse(cached));
        return;
      } catch (e) {}
    }

    // Default sample user digital tickets
    const sampleScheme = INITIAL_SCHEMES[0];
    const initialTickets = [
      {
        id: 't-101',
        ticket_number: 'LC-2026-000101',
        customer_name: 'Vikram Aditya',
        scheme_title: sampleScheme.title,
        tier_name: sampleScheme.tier_name,
        purchase_amount: 199,
        status: 'VALID',
        draw_date: sampleScheme.draw_date,
        verification_code: 'LC-VER-9901',
        qr_payload: generateQRPayload({
          ticketNumber: 'LC-2026-000101',
          verificationCode: 'LC-VER-9901',
          schemeId: sampleScheme.id,
          drawDate: sampleScheme.draw_date,
        }),
      },
      {
        id: 't-102',
        ticket_number: 'LC-2026-000102',
        customer_name: 'Vikram Aditya',
        scheme_title: sampleScheme.title,
        tier_name: sampleScheme.tier_name,
        purchase_amount: 199,
        status: 'VALID',
        draw_date: sampleScheme.draw_date,
        verification_code: 'LC-VER-9902',
        qr_payload: generateQRPayload({
          ticketNumber: 'LC-2026-000102',
          verificationCode: 'LC-VER-9902',
          schemeId: sampleScheme.id,
          drawDate: sampleScheme.draw_date,
        }),
      },
    ];

    setTickets(initialTickets);
    localStorage.setItem('lucky_crown_user_tickets', JSON.stringify(initialTickets));
  }, []);

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch = t.ticket_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.scheme_title.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === 'UPCOMING') return matchesSearch && (t.status === 'VALID' || t.status === 'valid');
    if (activeFilter === 'WON') return matchesSearch && t.status === 'WON';
    if (activeFilter === 'LOST') return matchesSearch && t.status === 'LOST';
    if (activeFilter === 'PENDING') return matchesSearch && t.status === 'PENDING';
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
          DIGITAL ENTRY PASSES
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
          MY DIGITAL TICKETS ({tickets.length})
        </h1>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-crown-card border border-crown-border">
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'UPCOMING', 'COMPLETED', 'WON', 'LOST', 'PENDING'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-crown-gold text-crown-dark shadow-gold-sm'
                  : 'bg-crown-dark text-gray-400 hover:text-white border border-crown-border'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ticket number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
          />
        </div>
      </div>

      {/* Digital Tickets Grid */}
      {filteredTickets.length === 0 ? (
        <div className="p-12 text-center text-crown-muted text-xs bg-crown-card rounded-3xl border border-crown-border">
          No digital tickets found matching your filter criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTickets.map((t) => (
            <DigitalTicket key={t.id || t.ticket_number} entry={t} />
          ))}
        </div>
      )}
    </div>
  );
}
