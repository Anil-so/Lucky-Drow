'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { CrownIcon } from '@/components/ui/CrownLogo';
import { Lock, Mail, User, Phone, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(formData.name, formData.email, formData.mobile, formData.password);
      if (res.success) {
        addToast(`Welcome to Lucky Crown, ${formData.name}!`, 'success');
        router.push('/account');
      }
    } catch (err) {
      addToast('Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-crown-card border border-crown-border/80 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <CrownIcon className="w-12 h-12" />
          </div>
          <h1 className="font-display font-black text-2xl text-white">CREATE YOUR ACCOUNT</h1>
          <p className="text-xs text-crown-muted">Join Lucky Crown & claim your digital tickets</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">FULL NAME (AS PER ID) *</label>
            <div className="relative">
              <User className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="Vikram Aditya"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">EMAIL ADDRESS *</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="vikram@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">MOBILE NUMBER *</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">PASSWORD *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all disabled:opacity-50"
          >
            <span>{loading ? 'CREATING ACCOUNT...' : 'REGISTER'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-crown-muted">
          Already registered?{' '}
          <Link href="/login" className="text-crown-gold font-bold hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
