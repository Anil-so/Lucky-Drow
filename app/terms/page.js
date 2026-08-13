'use client';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="font-display font-black text-3xl sm:text-4xl text-white">
        TERMS & CONDITIONS
      </h1>
      <div className="p-8 rounded-3xl bg-crown-card border border-crown-border space-y-6 text-xs sm:text-sm text-crown-muted leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">1. Legal Eligibility</h2>
          <p>
            Participation in Lucky Crown Lottery schemes is strictly limited to individuals residing in India who are 18 years of age or older. By registering an account, you affirm that you satisfy all age requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">2. Server Entry Generation & Maximum Order Limits</h2>
          <p>
            Digital ticket allocation occurs exclusively on our backend servers following payment authorization. Users may purchase up to a maximum of 10 entries per scheme per transaction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">3. Configurable Scheme Authorization</h2>
          <p>
            All prize schemes, pricing tiers, draw dates, and payment processing functions operate under strict operator compliance controls and may be paused or configured according to legal authorisations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">4. Winner Determination & Auditing</h2>
          <p>
            Winner selection follows documented draw rules or skill-based scoring mechanisms. No hidden or un-audited manual winner selection mechanisms exist within our platform.
          </p>
        </section>
      </div>
    </div>
  );
}
