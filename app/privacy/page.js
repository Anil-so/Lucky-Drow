'use client';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="font-display font-black text-3xl sm:text-4xl text-white">
        PRIVACY POLICY
      </h1>
      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-6 text-xs sm:text-sm text-crown-muted leading-relaxed">
        <p>
          Lucky Crown Lottery values your privacy. We store user profile data securely in Supabase PostgreSQL guarded by Row Level Security (RLS) policies.
        </p>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">Public Ticket Verification Data Protection</h2>
          <p>
            When an entry ticket is looked up via our public verification portal (`/verify-ticket`), our API strictly redacts all personal identifiable information (PII) including mobile numbers, email addresses, and full names. Only ticket status, scheme title, and draw date are displayed.
          </p>
        </section>
      </div>
    </div>
  );
}
