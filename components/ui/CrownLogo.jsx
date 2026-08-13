'use client';

import Link from 'next/link';

export function CrownIcon({ className = 'w-8 h-8', light = false }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="crownGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="90%" stopColor="#9A7B1C" />
        </linearGradient>
        <radialGradient id="crownGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Background soft radial glow */}
      <circle cx="50" cy="50" r="45" fill="url(#crownGlow)" />

      {/* Royal Crown Silhouette with Lucky Fortune 4-Point Star Motif */}
      <path
        d="M15 72 L22 36 L40 52 L50 20 L60 52 L78 36 L85 72 Z"
        fill="url(#crownGoldGrad)"
        stroke="#9A7B1C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Crown Base Rim with Jewels */}
      <rect x="18" y="72" width="64" height="10" rx="3" fill="#D4AF37" stroke="#7A6010" strokeWidth="1.5" />
      <circle cx="28" cy="77" r="2.5" fill="#FFFFFF" />
      <circle cx="50" cy="77" r="3.5" fill="#EF4444" />
      <circle cx="72" cy="77" r="2.5" fill="#FFFFFF" />

      {/* Top Lucky Star Jewels on Crown Peaks */}
      <circle cx="22" cy="36" r="3.5" fill="#FFFFFF" />
      <path d="M50 12 L52 18 L58 20 L52 22 L50 28 L48 22 L42 20 L48 18 Z" fill="#FFFFFF" />
      <circle cx="78" cy="36" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

export function CrownLogo({ light = false, showTagline = false }) {
  return (
    <Link href="/" className="group flex items-center gap-3 select-none">
      <div className="relative transition-transform duration-300 group-hover:scale-105">
        <CrownIcon className="w-10 h-10 drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]" light={light} />
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="font-display font-black text-lg sm:text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-amber-600 drop-shadow-sm">
            LUCKY CROWN
          </span>
        </div>
        <span className="text-[10px] tracking-[0.25em] font-semibold text-crown-gold-light/80 uppercase -mt-0.5">
          LOTTERY
        </span>
        {showTagline && (
          <span className="text-[9px] italic text-crown-muted mt-0.5 font-light">
            Your Chance. Your Crown.
          </span>
        )}
      </div>
    </Link>
  );
}
