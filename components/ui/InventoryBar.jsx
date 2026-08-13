'use client';

export function InventoryBar({ total = 10000, sold = 0 }) {
  const remaining = Math.max(0, total - sold);
  const percentage = Math.min(100, Math.max(0, (sold / total) * 100));

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-gray-300">
          <strong className="text-crown-gold">{sold.toLocaleString()}</strong> entries sold
        </span>
        <span className="text-crown-muted">
          <strong className="text-white">{remaining.toLocaleString()}</strong> remaining
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-crown-dark border border-crown-border/60 overflow-hidden relative p-0.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-600 via-crown-gold to-yellow-200 transition-all duration-500 shadow-gold-sm"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
