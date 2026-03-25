import type { Metadata } from "next";
import Link from "next/link";
import SimulateurPAC from "@/components/SimulateurPAC";
import { buildMetadata } from "@/lib/metadata";

// ─── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = buildMetadata({
  title: "Pompe à Chaleur Air-Eau vs Chaudière à Granulés 2026 : Laquelle Choisir ?",
  description:
    "Comparatif complet PAC air-eau vs chaudière à granulés de bois : prix, aides, économies, entretien, confort. Notre verdict pour faire le bon choix en 2026.",
  path: "/pac-air-eau-vs-chaudiere-granules",
  keywords: [
    "pompe à chaleur air eau vs chaudière granulés",
    "PAC ou granulés",
    "chaudière granulés vs PAC",
    "comparatif chauffage 2026",
    "meilleur chauffage écologique 2026",
  ],
});

// ─── Données du comparatif ────────────────────────────────────────────────────

const CRITERES = [
  {
    critere: "Prix installation",
    pac:      { valeur: "10 000 – 18 000 €", avantage: false },
    granules: { valeur: "8 000 – 15 000 €",  avantage: true  },
    note: "La chaudière granulés est légèrement moins chère à l'achat.",
  },
  {
    critere: "Aides de l'État 2026",
    pac:      { valeur: "Jusqu'à 65% (MaPrimeRénov')", avantage: true  },
    granules: { valeur: "Jusqu'à 50%",                  avantage: false },
    note: "La PAC bénéficie des aides les plus élevées du dispositif.",
  },
  {
    critere: "Coût combustible / an",
    pac:      { valeur: "400 – 900 €/an (électricité)", avantage: true  },
    granules: { valeur: "800 – 1 600 €/an (granulés)",  avantage: false },
    note: "Le COP élevé de la PAC rend l'électricité plus compétitive.",
  },
  {
    critere: "Entretien annuel",
    pac:      { valeur: "150 – 250 €/an",  avantage: true  },
    granules: { valeur: "250 – 400 €/an",  avantage: false },
    note: "La chaudière granulés exige un nettoyage plus fréquent.",
  },
  {
    critere: "Autonomie (réserve)",
    pac:      { valeur: "✅ 100% automatique", avantage: true },
    granules: { valeur: "⚠️ Silo à remplir",  avantage: false },
    note: "La PAC fonctionne sans intervention, contrairement au silo.",
  },
  {
    critere: "Climatisation été",
    pac:      { valeur: "✅ Possible (réversible)", avantage: true  },
    granules: { valeur: "❌ Non",                   avantage: false },
    note: "Un avantage majeur de la PAC : refroidir l'été.",
  },
  {
    critere: "Émissions CO₂",
    pac:      { valeur: "Très faibles (élec. verte)", avantage: true },
    granules: { valeur: "Faibles (bois local)",        avantage: false },
    note: "Toutes deux sont écologiques ; la PAC gagne sur mix électrique décarboné.",
  },
  {
    critere: "Durée de vie",
    pac:      { valeur: "15 – 20 ans", avantage: false },
    granules: { valeur: "20 – 25 ans", avantage: true  },
    note: "La chaudière granulés a une durée de vie légèrement supérieure.",
  },
  {
    critere: "Compatibilité logement",
    pac:      { valeur: "Radiateurs, plancher, neuf",      avantage: true  },
    granules: { valeur: "Radiateurs hautes températures",  avantage: false },
    note: "La PAC s'adapte mieux aux logements récents avec plancher chauffant.",
  },
  {
    critere: "Indépendance énergie",
    pac:      { valeur: "❌ Dépend d'EDF",          avantage: false },
    granules: { valeur: "✅ Filière locale, bois FR", avantage: true  },
    note: "Les granulés renforcent la souveraineté énergétique locale.",
  },
];

const VERDICT_PAC = [
  "Votre maison a des radiateurs basse température ou un plancher chauffant",
  "Vous voulez aussi la climatisation en été",
  "Vous remplacez une chaudière fioul ou gaz (bonus sortie fossile : +1 500 €)",
  "Vous souhaitez zéro contrainte d'approvisionnement",
  "Votre logement est BBC ou bien isolé (RT2012, RE2020)",
];

const VERDICT_GRANULES = [
  "Vous êtes en zone rurale avec accès à du bois local à prix compétitif",
  "Vous avez des radiateurs haute température (ancienne chaudière fioul)",
  "Vous valorisez l'indépendance vis-à-vis du réseau électrique",
  "Votre logement est mal isolé (la chaleur des granulés est plus compatible)",
  "Vous souhaitez une durée de vie maximale",
];

// JSON-LD schemas
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pompe à Chaleur Air-Eau vs Chaudière à Granulés 2026 : Comparatif Complet",
  description: "Comparatif détaillé PAC air-eau vs chaudière à granulés sur 10 critères.",
  author: { "@type": "Organization", name: "PAC France" },
  datePublished: "2026-02-01",
  dateModified: "2026-03-15",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://pompe-a-chaleur-france.fr/pac-air-eau-vs-chaudiere-granules",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "PAC air-eau ou chaudière à granulés : laquelle est la plus rentable ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La PAC air-eau est généralement plus rentable sur 10 ans grâce aux aides plus élevées (jusqu'à 65%) et à un coût de fonctionnement inférieur. La chaudière granulés reste compétitive en zone rurale où le bois est accessible à faible coût.",
      },
    },
    {
      "@type": "Question",
      name: "Peut-on cumuler les aides pour une PAC air-eau ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. La PAC air-eau permet de cumuler MaPrimeRénov' (jusqu'à 65%), les Certificats d'Économies d'Énergie (CEE), la TVA à 5,5% et le bonus sortie fioul/gaz (1 500 €). Le total peut dépasser 12 000 € pour les ménages très modestes.",
      },
    },
    {
      "@type": "Question",
      name: "La chaudière à granulés est-elle éligible à MaPrimeRénov' en 2026 ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, la chaudière à granulés est éligible à MaPrimeRénov' 2026 avec un taux de 30 à 50% selon les revenus. Elle bénéficie également des CEE. Cependant, les taux sont inférieurs à ceux de la PAC air-eau.",
      },
    },
  ],
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ComparatifGranulesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero ── */}
      <header className="bg-gradient-to-br from-slate-900 via-blue-950 to-green-950 text-white py-16 md:py-24">
        <div className="container-main max-w-4xl">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span>Comparatif</span>
            <span>/</span>
            <span className="text-white">PAC vs Granulés</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge bg-orange-500/20 text-orange-300 border border-orange-500/30 font-semibold">
              ⚡ Comparatif 2026
            </span>
            <span className="badge bg-white/10 text-slate-300">Mis à jour mars 2026</span>
            <span className="badge bg-white/10 text-slate-300">⏱ 7 min de lecture</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black leading-[1.1] mb-5">
            Pompe à chaleur air-eau<br />
            <span className="text-blue-400">vs</span>{" "}
            <span className="text-green-400">Chaudière à granulés</span><br />
            <span className="text-slate-300 text-2xl md:text-3xl">Laquelle choisir en 2026 ?</span>
          </h1>

          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed mb-8">
            Vous hésitez entre ces deux solutions écologiques ? Nous avons analysé{" "}
            <strong className="text-white">10 critères clés</strong> pour vous aider à choisir
            selon votre logement, votre budget et vos priorités.
          </p>

          {/* Teaser verdict */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
            <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl p-4">
              <p className="text-blue-300 font-bold text-sm mb-1">💧 PAC Air-Eau</p>
              <p className="text-white font-black text-xl">Aides jusqu'à 65%</p>
              <p className="text-blue-200 text-sm">+ climatisation possible</p>
            </div>
            <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4">
              <p className="text-green-300 font-bold text-sm mb-1">🪵 Chaudière Granulés</p>
              <p className="text-white font-black text-xl">Aides jusqu'à 50%</p>
              <p className="text-green-200 text-sm">+ énergie locale indépendante</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container-main max-w-4xl py-12 md:py-16 space-y-16">

        {/* ── Tableau comparatif ── */}
        <section aria-labelledby="tableau-titre">
          <div className="text-center mb-8">
            <span className="badge bg-blue-100 text-blue-700 mb-3">Analyse objective</span>
            <h2 id="tableau-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Comparatif sur 10 critères essentiels
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th className="text-left p-4 font-bold w-1/3">Critère</th>
                  <th className="text-center p-4 font-bold">
                    <span className="flex items-center justify-center gap-2">💧 PAC Air-Eau</span>
                  </th>
                  <th className="text-center p-4 font-bold">
                    <span className="flex items-center justify-center gap-2">🪵 Chaudière Granulés</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CRITERES.map((row, i) => (
                  <tr key={row.critere} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/40"}>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">{row.critere}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">{row.note}</p>
                    </td>
                    <td className={`p-4 text-center text-sm ${row.pac.avantage ? "bg-blue-50/60 font-bold text-blue-800" : "text-slate-600"}`}>
                      {row.pac.valeur}
                      {row.pac.avantage && (
                        <div className="mt-1">
                          <span className="badge bg-blue-100 text-blue-700 text-[10px]">✓ Avantage</span>
                        </div>
                      )}
                    </td>
                    <td className={`p-4 text-center text-sm ${row.granules.avantage ? "bg-green-50/60 font-bold text-green-800" : "text-slate-600"}`}>
                      {row.granules.valeur}
                      {row.granules.avantage && (
                        <div className="mt-1">
                          <span className="badge bg-green-100 text-green-700 text-[10px]">✓ Avantage</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 border-t-2 border-slate-300">
                  <td className="p-4 font-black text-slate-800">Score avantages</td>
                  <td className="p-4 text-center">
                    <span className="text-2xl font-black text-blue-700">
                      {CRITERES.filter((c) => c.pac.avantage).length}/{CRITERES.length}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-2xl font-black text-green-700">
                      {CRITERES.filter((c) => c.granules.avantage).length}/{CRITERES.length}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* ── Verdict ── */}
        <section aria-labelledby="verdict-titre">
          <div className="text-center mb-8">
            <h2 id="verdict-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Notre verdict : quand choisir chaque solution ?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Verdict PAC */}
            <div className="card border-2 border-blue-300 bg-blue-50/40 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl shadow-md">
                  💧
                </div>
                <div>
                  <span className="badge bg-blue-600 text-white text-xs font-bold mb-0.5">
                    Recommandé dans la plupart des cas
                  </span>
                  <h3 className="font-black text-slate-800 text-lg">Choisissez la PAC Air-Eau si…</h3>
                </div>
              </div>
              <ul className="space-y-2">
                {VERDICT_PAC.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="text-blue-500 font-bold flex-shrink-0 mt-0.5">✓</span>
                    {v}
                  </li>
                ))}
              </ul>
              <div className="bg-blue-100 rounded-xl p-3 text-sm text-blue-800 font-medium">
                💡 Avec les aides 2026, la PAC est souvent moins chère que les granulés à l'installation nette.
              </div>
            </div>

            {/* Verdict Granulés */}
            <div className="card border-2 border-green-300 bg-green-50/40 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-green-600 text-white flex items-center justify-center text-2xl shadow-md">
                  🪵
                </div>
                <div>
                  <span className="badge bg-green-600 text-white text-xs font-bold mb-0.5">
                    Pertinent en zone rurale
                  </span>
                  <h3 className="font-black text-slate-800 text-lg">Choisissez les Granulés si…</h3>
                </div>
              </div>
              <ul className="space-y-2">
                {VERDICT_GRANULES.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="text-green-500 font-bold flex-shrink-0 mt-0.5">✓</span>
                    {v}
                  </li>
                ))}
              </ul>
              <div className="bg-green-100 rounded-xl p-3 text-sm text-green-800 font-medium">
                💡 En zone rurale avec accès à du bois local à moins de 250 €/tonne, le granulé reste très compétitif.
              </div>
            </div>
          </div>
        </section>

        {/* ── Analyse coût sur 15 ans ── */}
        <section aria-labelledby="cout-titre" className="bg-slate-50 rounded-3xl p-6 md:p-10">
          <h2 id="cout-titre" className="text-2xl md:text-3xl font-black text-slate-900 mb-2">
            Coût total sur 15 ans : qui gagne vraiment ?
          </h2>
          <p className="text-slate-500 mb-8">
            Pour une maison de 100 m², ménage modeste (aides 50% PAC / 40% granulés) :
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                nom: "PAC Air-Eau",
                icon: "💧",
                color: "blue",
                installation: "13 000",
                aides: "- 7 500",
                net: "5 500",
                combust: "650 €/an",
                entretien: "200 €/an",
                total15: "~19 250",
                highlight: true,
              },
              {
                nom: "Chaudière Granulés",
                icon: "🪵",
                color: "green",
                installation: "12 000",
                aides: "- 5 500",
                net: "6 500",
                combust: "1 200 €/an",
                entretien: "300 €/an",
                total15: "~28 000",
                highlight: false,
              },
            ].map((s) => (
              <div
                key={s.nom}
                className={`rounded-2xl p-5 space-y-3 ${
                  s.highlight
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-200"
                    : "bg-white border border-slate-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{s.icon}</span>
                  <h3 className={`font-black text-lg ${s.highlight ? "text-white" : "text-slate-800"}`}>
                    {s.nom}
                  </h3>
                  {s.highlight && (
                    <span className="badge bg-white/20 text-white text-xs ml-auto">Plus économique</span>
                  )}
                </div>
                {[
                  ["Installation", s.installation + " €"],
                  ["Aides déduites", s.aides + " €"],
                  ["Reste à charge", s.net + " €"],
                  ["Combustible / an", s.combust],
                  ["Entretien / an", s.entretien],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className={`flex justify-between text-sm py-1.5 border-b ${
                      s.highlight ? "border-white/20 text-blue-100" : "border-slate-100 text-slate-600"
                    }`}
                  >
                    <span>{k}</span>
                    <span className={`font-bold ${s.highlight ? "text-white" : "text-slate-800"}`}>{v}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-1">
                  <span className={`font-black ${s.highlight ? "text-blue-100" : "text-slate-600"}`}>
                    Total 15 ans
                  </span>
                  <span className={`text-2xl font-black ${s.highlight ? "text-white" : "text-slate-800"}`}>
                    {s.total15} €
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">
            * Calcul indicatif. Granulés à 300 €/t, électricité à 0,25 €/kWh. Hors inflation.
          </p>
        </section>

        {/* ── CTA intermédiaire ── */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black mb-1">Encore indécis ?</h3>
            <p className="text-blue-100 text-sm">
              Un installateur RGE évalue gratuitement votre logement et recommande la meilleure solution.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-extrabold px-8 py-4 rounded-2xl shadow-lg shadow-orange-900/30 transition-all whitespace-nowrap"
          >
            📋 Comparer les devis →
          </Link>
        </div>

        {/* ── FAQ ── */}
        <section aria-labelledby="faq-titre">
          <h2 id="faq-titre" className="text-2xl font-black text-slate-900 mb-6">
            Questions fréquentes
          </h2>
          <div className="space-y-3">
            {faqSchema.mainEntity.map(({ name, acceptedAnswer }) => (
              <details key={name} className="card group cursor-pointer">
                <summary className="font-semibold text-slate-800 list-none flex justify-between items-start gap-3 group-open:text-blue-700">
                  {name}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 text-xl leading-none">↓</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Simulateur ── */}
        <section aria-labelledby="sim-titre">
          <div className="text-center mb-8">
            <h2 id="sim-titre" className="text-2xl md:text-3xl font-black text-slate-900">
              Calculez vos aides pour une PAC air-eau
            </h2>
            <p className="text-slate-500 mt-2">Résultats en 30 secondes, gratuit et sans inscription.</p>
          </div>
          <SimulateurPAC affiliateUrl="/contact" />
        </section>
      </div>
    </>
  );
}
