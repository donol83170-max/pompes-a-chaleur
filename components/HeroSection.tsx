import Link from "next/link";

const STATS = [
  { value: "+60%", label: "d'économies sur la facture", icon: "💰" },
  { value: "10 000€", label: "d'aides en moyenne", icon: "🏛️" },
  { value: "3 devis", label: "gratuits en 48h", icon: "📋" },
];

const BADGES = ["✅ MaPrimeRénov' 2026", "✅ CEE inclus", "✅ Installateurs RGE", "✅ Devis sans engagement"];

export default function HeroSection() {
  return (
    <section
      aria-label="Pompe à chaleur – Aides et devis 2026"
      className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 overflow-hidden"
    >
      {/* Décoration background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-eco-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/20 rounded-full blur-3xl" />
      </div>

      <div className="relative container-main py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Badge accroche */}
          <div className="inline-flex items-center gap-2 bg-eco-500/20 border border-eco-500/30 rounded-full px-4 py-1.5 text-eco-300 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-eco-400 animate-pulse-slow" />
            Aides 2026 mises à jour – Jusqu'à 65% de subvention
          </div>

          {/* H1 optimisé SEO */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1]">
            Prix pompe à chaleur{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-eco-400 to-brand-300">
              air-eau
            </span>{" "}
            & aides État 2026
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Simulez vos aides MaPrimeRénov' en 30 secondes, comparez les PAC et
            recevez <strong className="text-white">3 devis d'installateurs RGE</strong> certifiés
            près de chez vous.
          </p>

          {/* Badges de confiance */}
          <div className="flex flex-wrap justify-center gap-2">
            {BADGES.map((b) => (
              <span key={b} className="text-xs md:text-sm text-slate-300 bg-white/10 px-3 py-1 rounded-full">
                {b}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/#simulateur" className="btn-eco text-base px-8 py-4 rounded-2xl shadow-lg shadow-eco-900/50">
              <span>⚡</span> Simuler mes aides gratuitement
            </Link>
            <Link href="/contact" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-base px-8 py-4 rounded-2xl">
              <span>📋</span> Recevoir un devis
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {STATS.map((s) => (
            <div key={s.value} className="text-center bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="text-2xl mb-1">{s.icon}</div>
              <p className="text-2xl md:text-3xl font-black text-white">{s.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
