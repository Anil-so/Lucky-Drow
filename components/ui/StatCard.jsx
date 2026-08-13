'use client';

export function StatCard({ label, value, subtext, icon: Icon, trend }) {
  return (
    <div className="p-5 rounded-2xl bg-crown-card border border-crown-border/80 shadow-md flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-wider text-crown-muted block">
          {label}
        </span>
        <h4 className="font-display font-black text-xl sm:text-2xl text-white">
          {value}
        </h4>
        {subtext && (
          <p className="text-[11px] text-crown-gold-light/80 font-medium">
            {subtext}
          </p>
        )}
      </div>

      {Icon && (
        <div className="p-3 rounded-xl bg-crown-gold/10 border border-crown-gold/30 text-crown-gold">
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
