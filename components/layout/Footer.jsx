'use client';

import Link from 'next/link';
import { CrownLogo } from '@/components/ui/CrownLogo';
import { ShieldCheck, Award, Lock, HelpCircle, Mail, Phone, Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-crown-dark border-t border-crown-border text-gray-400 text-xs mt-20 select-none pb-24 md:pb-12">
      {/* Trust & Transparency Banner */}
      <div className="border-b border-crown-border/40 bg-crown-card/50 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="p-2.5 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">100% Real Database</h4>
              <p className="text-[11px] text-crown-muted">No hidden fake counters or manipulated winner logic.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="p-2.5 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Server Ticket Generation</h4>
              <p className="text-[11px] text-crown-muted">Cryptographic tickets allocated upon server confirmation.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="p-2.5 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Audited Results</h4>
              <p className="text-[11px] text-crown-muted">Immutable results locked with official draw certificates.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="p-2.5 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Configurable Compliance</h4>
              <p className="text-[11px] text-crown-muted">Full operational control until legal authorisations are active.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <CrownLogo showTagline={true} />
          <p className="text-xs text-crown-muted leading-relaxed max-w-sm">
            Lucky Crown Lottery is a premier luxury prize platform built on principles of absolute transparency, real database integrity, cryptographic entry allocation, and audited draw results.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-crown-card border border-crown-border hover:border-crown-gold text-gray-300 hover:text-crown-gold transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-crown-card border border-crown-border hover:border-crown-gold text-gray-300 hover:text-crown-gold transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-crown-card border border-crown-border hover:border-crown-gold text-gray-300 hover:text-crown-gold transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 1: Platform Links */}
        <div>
          <h4 className="font-bold text-white text-sm mb-4 text-crown-gold-light">Explore Platform</h4>
          <ul className="space-y-2.5">
            <li><Link href="/" className="hover:text-crown-gold transition-colors">Home</Link></li>
            <li><Link href="/draws" className="hover:text-crown-gold transition-colors">Active Draws</Link></li>
            <li><Link href="/prizes" className="hover:text-crown-gold transition-colors">Prize Showcase</Link></li>
            <li><Link href="/results" className="hover:text-crown-gold transition-colors">Official Results</Link></li>
            <li><Link href="/winners" className="hover:text-crown-gold transition-colors">Verified Winners</Link></li>
            <li><Link href="/verify-ticket" className="hover:text-crown-gold transition-colors">Public Ticket Verification</Link></li>
          </ul>
        </div>

        {/* Column 2: Legal & Transparency */}
        <div>
          <h4 className="font-bold text-white text-sm mb-4 text-crown-gold-light">Legal & Compliance</h4>
          <ul className="space-y-2.5">
            <li><Link href="/how-it-works" className="hover:text-crown-gold transition-colors">How It Works</Link></li>
            <li><Link href="/about" className="hover:text-crown-gold transition-colors">About Us</Link></li>
            <li><Link href="/terms" className="hover:text-crown-gold transition-colors">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-crown-gold transition-colors">Privacy Policy</Link></li>
            <li><Link href="/refund-policy" className="hover:text-crown-gold transition-colors">Refund Policy</Link></li>
            <li><Link href="/responsible-play" className="hover:text-crown-gold transition-colors text-amber-400 font-semibold">Responsible Participation</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div>
          <h4 className="font-bold text-white text-sm mb-4 text-crown-gold-light">Help & Support</h4>
          <ul className="space-y-2.5">
            <li><Link href="/faq" className="hover:text-crown-gold transition-colors">FAQ & Knowledgebase</Link></li>
            <li><Link href="/contact" className="hover:text-crown-gold transition-colors">Contact Support Desk</Link></li>
            <li><Link href="/account/support" className="hover:text-crown-gold transition-colors">Submit Support Ticket</Link></li>
            <li className="pt-2 text-[11px] text-crown-muted flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-crown-gold" /> support@luckycrown.in
            </li>
            <li className="text-[11px] text-crown-muted flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-crown-gold" /> +91 1800 555 CROWN
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Disclaimer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-crown-border/40 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-crown-muted">
        <p>© {new Date().getFullYear()} Lucky Crown Lottery. All rights reserved.</p>
        <p className="max-w-xl text-center md:text-right">
          Disclaimer: Participation is limited to legal age individuals (18+). Ticket allocation and draws remain strictly governed under operator authorizations and documented compliance protocols.
        </p>
      </div>
    </footer>
  );
}
