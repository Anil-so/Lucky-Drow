'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { ShieldCheck, Lock, CheckCircle2, ArrowRight, CreditCard, ShoppingBag } from 'lucide-react';
import { DigitalTicket } from '@/components/ui/DigitalTicket';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, charges, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [customer, setCustomer] = useState({
    name: user?.full_name || 'Vikram Aditya',
    email: user?.email || 'vikram@example.com',
    mobile: user?.mobile || '+91 98765 43210',
  });

  const [agreedTerms, setAgreedTerms] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  if (items.length === 0 && !completedOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-black text-2xl text-white">NO ITEMS IN CHECKOUT</h1>
        <p className="text-xs text-crown-muted">Please add entries to your cart to proceed with checkout.</p>
        <button
          onClick={() => router.push('/draws')}
          className="px-6 py-3 rounded-xl bg-crown-gold text-crown-dark font-bold text-xs"
        >
          BROWSE DRAWS
        </button>
      </div>
    );
  }

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!agreedTerms) {
      addToast('Please accept the Terms & Conditions to proceed', 'error');
      return;
    }

    setProcessing(true);
    try {
      // 1. Initialize Order
      const initRes = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, customer }),
      });
      const initJson = await initRes.json();

      if (!initJson.success) throw new Error(initJson.message);

      // 2. Server Payment Verification & Webhook Entry Generation
      const webhookRes = await fetch('/api/payment/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: initJson.order.payment.transactionId,
          orderNumber: initJson.order.orderNumber,
          items,
          customer,
          provider: 'MOCK_PROVIDER',
        }),
      });
      const webhookJson = await webhookRes.json();

      if (!webhookJson.success) throw new Error(webhookJson.message);

      // Save generated tickets into localStorage account state
      const existingUserTickets = JSON.parse(localStorage.getItem('lucky_crown_user_tickets') || '[]');
      const updatedTickets = [...webhookJson.entries, ...existingUserTickets];
      localStorage.setItem('lucky_crown_user_tickets', JSON.stringify(updatedTickets));

      setCompletedOrder({
        orderNumber: initJson.order.orderNumber,
        transactionId: initJson.order.payment.transactionId,
        entries: webhookJson.entries,
      });

      clearCart();
      addToast('Payment verified & digital tickets generated!', 'success');
    } catch (err) {
      addToast(err.message || 'Checkout failed', 'error');
    } finally {
      setProcessing(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-in fade-in duration-300">
        <div className="p-8 rounded-3xl bg-crown-card border-2 border-crown-gold/60 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white">
            PAYMENT SUCCESSFUL & ENTRIES GENERATED!
          </h1>
          <p className="text-xs text-crown-muted">
            Order Reference: <strong className="text-crown-gold">{completedOrder.orderNumber}</strong> • Txn ID: <strong className="text-white">{completedOrder.transactionId}</strong>
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-display font-black text-xl text-white text-center">
            YOUR DIGITAL TICKETS ({completedOrder.entries.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {completedOrder.entries.map((entry) => (
              <DigitalTicket key={entry.id} entry={entry} />
            ))}
          </div>
        </div>

        <div className="text-center pt-6">
          <button
            onClick={() => router.push('/account/tickets')}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all"
          >
            VIEW ALL TICKETS IN MY ACCOUNT
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-crown-border/60 pb-4">
        <span className="text-xs uppercase font-bold tracking-widest text-crown-gold">
          SECURE CHECKOUT
        </span>
        <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
          FAST MOBILE CHECKOUT
        </h1>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Customer Details Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-crown-card border border-crown-border space-y-4">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-crown-gold" />
              <span>1. Customer & Ticket Holder Details</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-gray-300">FULL NAME *</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-crown-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-gray-300">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-crown-gold"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-300">MOBILE NUMBER *</label>
                  <input
                    type="tel"
                    required
                    value={customer.mobile}
                    onChange={(e) => setCustomer({ ...customer, mobile: e.target.value })}
                    className="w-full bg-crown-dark border border-crown-border rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-crown-gold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-crown-card border border-crown-border space-y-4">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-crown-gold" />
              <span>2. Payment Integration</span>
            </h2>
            <div className="p-4 rounded-2xl bg-crown-dark border border-crown-gold/40 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">Payment Provider:</span>
                <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                  SANDBOX MOCK GATEWAY
                </span>
              </div>
              <p className="text-crown-muted leading-relaxed">
                Abstracted PaymentProvider bridge enabled. Official production gateways (Razorpay/Cashfree) activate upon legal authorisation.
              </p>
            </div>
          </div>
        </div>

        {/* Order Review Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#13131c] to-[#070709] border-2 border-crown-gold/60 shadow-2xl space-y-6">
            <h2 className="font-display font-black text-lg text-white">ORDER REVIEW</h2>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.schemeId} className="flex justify-between text-xs pb-2 border-b border-crown-border/40">
                  <div>
                    <span className="font-bold text-white">{item.title}</span>
                    <span className="text-crown-muted block">{item.quantity} entries × ₹{item.price}</span>
                  </div>
                  <span className="font-mono font-bold text-amber-300">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span className="font-mono font-bold text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-crown-border">
                <span>Total Amount Payable:</span>
                <span className="font-mono text-xl text-amber-300">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <label className="flex items-start gap-2.5 text-xs text-crown-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 accent-amber-500 rounded"
                />
                <span>
                  I agree to the <a href="/terms" className="text-crown-gold underline">Terms & Conditions</a> and confirm I am 18+ years of age.
                </span>
              </label>

              <button
                type="submit"
                disabled={processing}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-sm shadow-gold-glow hover:brightness-110 transition-all disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>{processing ? 'VERIFYING PAYMENT...' : `PAY ₹${totalAmount.toLocaleString()}`}</span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
