'use client';

import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { Mail, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    ticketNumber: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    addToast('Support inquiry submitted successfully! Ticket ID: ST-2026-981', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-crown-gold/10 border border-crown-gold/30 text-crown-gold text-xs font-bold uppercase tracking-wider">
          <MessageSquare className="w-3.5 h-3.5" />
          Customer Desk
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          CONTACT SUPPORT
        </h1>
        <p className="text-xs sm:text-sm text-crown-muted max-w-xl mx-auto">
          Have questions regarding an order or ticket verification? Reach out to our dedicated support desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-crown-card border border-crown-border space-y-4 text-xs">
            <h3 className="font-bold text-base text-white">Direct Support Channels</h3>
            <div className="flex items-center gap-3 text-gray-300">
              <Mail className="w-5 h-5 text-crown-gold" />
              <div>
                <span className="text-[10px] text-crown-muted uppercase block">EMAIL SUPPORT</span>
                <span className="font-semibold text-white">support@luckycrown.in</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-300 pt-2 border-t border-crown-border/50">
              <Phone className="w-5 h-5 text-crown-gold" />
              <div>
                <span className="text-[10px] text-crown-muted uppercase block">HELPLINE</span>
                <span className="font-semibold text-white">+91 1800 555 CROWN</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-8 rounded-3xl bg-crown-card border border-crown-gold/60 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-crown-gold mx-auto" />
              <h3 className="font-bold text-xl text-white">Support Ticket Created</h3>
              <p className="text-xs text-crown-muted">
                Your ticket has been logged with reference number <strong className="text-crown-gold">ST-2026-981</strong>. Our support team will reply to your registered email within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-300">YOUR FULL NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Aditya"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-300">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    placeholder="vikram@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-300">ORDER NUMBER (OPTIONAL)</label>
                  <input
                    type="text"
                    placeholder="e.g. ORD-2026-9901"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-300">TICKET NUMBER (OPTIONAL)</label>
                  <input
                    type="text"
                    placeholder="e.g. LC-2026-000001"
                    value={formData.ticketNumber}
                    onChange={(e) => setFormData({ ...formData, ticketNumber: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-300">SUBJECT *</label>
                <input
                  type="text"
                  required
                  placeholder="Inquiry subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-300">MESSAGE *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>SUBMIT SUPPORT INQUIRY</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
