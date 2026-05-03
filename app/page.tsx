export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For B2B SaaS Startups
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict Customer Churn<br />
          <span className="text-[#58a6ff]">Before It Happens</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ChurnGuard connects to Mixpanel, Amplitude, and HubSpot to score every account's churn risk — then alerts your team with exactly what to do next.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $49/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          <div>
            <p className="text-2xl font-bold text-white">87%</p>
            <p className="text-xs text-[#8b949e] mt-1">Churn predicted 30 days early</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3 min</p>
            <p className="text-xs text-[#8b949e] mt-1">Average setup time</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">$10k+</p>
            <p className="text-xs text-[#8b949e] mt-1">MRR saved per customer</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 bg-[#161b22]">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$49</span>
            <span className="text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stop churn at the seed stage.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Mixpanel, Amplitude & HubSpot integrations",
              "Churn risk scoring for all accounts",
              "Email & Slack alerts with action suggestions",
              "At-risk customer dashboard",
              "Up to 1,000 tracked accounts",
              "14-day free trial"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started — $49/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which analytics tools do you support?",
              a: "ChurnGuard integrates with Mixpanel, Amplitude, and HubSpot out of the box. Connect in minutes using your existing API keys — no engineering work required."
            },
            {
              q: "How does the churn scoring work?",
              a: "We analyze behavioral signals like login frequency, feature usage drops, and support ticket volume to assign each account a 0–100 risk score. Accounts above your threshold trigger automatic alerts."
            },
            {
              q: "What if I need to cancel?",
              a: "Cancel anytime from your billing dashboard with one click. You keep access until the end of your billing period — no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-lg p-5 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ChurnGuard. Built for founders who can't afford to lose customers.
      </footer>
    </main>
  );
}
