'use client';

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export function CountdownTimer({ targetDate, label = 'CLOSING IN' }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        expired: false,
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-950/40 border border-red-800/50 text-red-300 text-xs font-semibold">
        <Clock className="w-3.5 h-3.5" />
        <span>DRAW CLOSED</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {label && <span className="text-[10px] uppercase font-bold tracking-widest text-crown-gold-light/70">{label}</span>}
      <div className="flex items-center gap-1.5 font-mono text-white text-xs sm:text-sm font-bold">
        <div className="flex flex-col items-center bg-crown-dark/90 border border-crown-border/80 rounded-lg px-2 py-1 min-w-[36px]">
          <span>{String(timeLeft.days).padStart(2, '0')}</span>
          <span className="text-[8px] text-crown-muted font-sans font-normal">DAYS</span>
        </div>
        <span className="text-crown-gold font-sans font-bold">:</span>
        <div className="flex flex-col items-center bg-crown-dark/90 border border-crown-border/80 rounded-lg px-2 py-1 min-w-[36px]">
          <span>{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-[8px] text-crown-muted font-sans font-normal">HRS</span>
        </div>
        <span className="text-crown-gold font-sans font-bold">:</span>
        <div className="flex flex-col items-center bg-crown-dark/90 border border-crown-border/80 rounded-lg px-2 py-1 min-w-[36px]">
          <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-[8px] text-crown-muted font-sans font-normal">MIN</span>
        </div>
        <span className="text-crown-gold font-sans font-bold">:</span>
        <div className="flex flex-col items-center bg-crown-dark/90 border border-crown-border/80 rounded-lg px-2 py-1 min-w-[36px]">
          <span className="text-crown-gold-light">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-[8px] text-crown-muted font-sans font-normal">SEC</span>
        </div>
      </div>
    </div>
  );
}
