'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { CrownIcon } from '@/components/ui/CrownLogo';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        addToast(`Welcome back, ${res.user.full_name}!`, 'success');
        if (res.user.role === 'ADMIN') {
          router.push('/admin');
        } else {
          router.push('/account');
        }
      }
    } catch (err) {
      addToast('Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAdmin = async () => {
    const res = await login('admin@luckycrown.in', 'admin123');
    addToast('Logged in as Admin Controller!', 'success');
    router.push('/admin');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-crown-card border border-crown-border/80 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <CrownIcon className="w-12 h-12" />
          </div>
          <h1 className="font-display font-black text-2xl text-white">SIGN IN TO LUCKY CROWN</h1>
          <p className="text-xs text-crown-muted">Access your digital tickets, order history & notifications</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">EMAIL ADDRESS</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-300">PASSWORD</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-crown-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-crown-dark border border-crown-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-crown-muted focus:outline-none focus:border-crown-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-500 text-crown-dark font-black text-xs shadow-gold-sm hover:brightness-110 transition-all disabled:opacity-50"
          >
            <span>{loading ? 'SIGNING IN...' : 'SIGN IN'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Admin Fast Switcher */}
        <div className="pt-4 border-t border-crown-border/50 text-center space-y-2">
          <p className="text-[10px] text-crown-muted">Fast Demo Login Shortcut:</p>
          <button
            onClick={handleDemoAdmin}
            className="w-full py-2 px-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-900/60 transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Sign In as Admin Controller</span>
          </button>
        </div>

        <div className="text-center text-xs text-crown-muted">
          Don't have an account?{' '}
          <Link href="/register" className="text-crown-gold font-bold hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
}
