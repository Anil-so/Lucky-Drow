'use client';

import { useState } from 'react';
import { HelpCircle, ChevronDown, ShieldCheck } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How do I know the ticket inventory and draw timers are real?',
      a: 'All inventory numbers, entries sold, remaining inventory, and countdown timers are computed directly from active database records in PostgreSQL. We strictly prohibit fake counters, fake sold indicators, or false countdowns.',
    },
    {
      q: 'What is the maximum number of entries I can purchase?',
      a: 'To promote fair participation and responsible play, users are limited to a maximum of 10 entries per scheme per order.',
    },
    {
      q: 'How are ticket numbers generated?',
      a: 'Ticket numbers (e.g. LC-2026-000001) are generated strictly on the server after verified payment confirmation. Database UNIQUE constraints ensure zero duplicate tickets.',
    },
    {
      q: 'How can anyone verify if a digital ticket is authentic?',
      a: 'Anyone can visit /verify-ticket and scan the ticket QR code or type the entry number. The public system displays ticket status, scheme name, purchase date, and draw date without revealing sensitive customer personal data.',
    },
    {
      q: 'How are draw results published and locked?',
      a: 'Draw results go through a multi-stage audited workflow: Draft -> Review -> Authorised -> Published -> Locked. Once published, normal admins cannot edit results. Any modification requires a registered audit log entry.',
    },
    {
      q: 'What payment options are supported?',
      a: 'Payments are handled through an abstracted PaymentProvider interface. For sandbox testing, built-in Mock Provider is active. Production gateways (Razorpay, Cashfree, UPI) activate upon legal authorisation.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          Knowledgebase
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          FREQUENTLY ASKED QUESTIONS
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted">
          Find transparent answers regarding operations, ticket generation, payment verification, and draw auditing.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-crown-card border border-crown-border/80 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-crown-gold transition-colors text-sm sm:text-base"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-crown-gold transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-crown-muted leading-relaxed border-t border-crown-border/40 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
